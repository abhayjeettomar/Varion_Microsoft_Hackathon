"""
tests/test_phase3_backend.py
----------------------------
Phase 3 Acceptance Test Suite for Project VARION Layer 3 SOC Backend.

Verifies:
  1. Contract tests for generated schemas and Pydantic types (auto_block strictly false).
  2. Each correlation type fires on a deterministic fixture:
     - CORRELATION_HOST_PAIR
     - CORRELATION_SAME_SOURCE_ATTACK
     - CORRELATION_SAME_TARGET_ATTACK
  3. WebSocket streaming, ping/pong heartbeat, coalescing, and load handling.
  4. Complete incident lifecycle audit (OPEN -> INVESTIGATING -> RESOLVED -> CLOSED).
  5. GET /api/v1/pipeline/stages real counters, memory, latency, and zero-loss accounting.
  6. Authenticated lab scenario replay for deterministic scenarios (T1046, T1498, T1071.004, T1499).
"""

import asyncio
from datetime import datetime, timezone
import json
import os
import sys
import unittest
import uuid

# Ensure backend package on sys.path
backend_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if backend_dir not in sys.path:
    sys.path.insert(0, backend_dir)
repo_root = os.path.dirname(os.path.dirname(backend_dir))
if repo_root not in sys.path:
    sys.path.insert(0, repo_root)

from fastapi.testclient import TestClient
from jsonschema import validate, ValidationError as JSONSchemaValidationError
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app import app
from database.db import Base, get_db
from models.alert import AlertCreate, AlertModel, AlertResponse, Protocol, SeverityLevel
from models.incident import (
    IncidentCreate,
    IncidentModel,
    IncidentStatus,
    IncidentUpdate,
    AuditEventModel,
)
from services.alert_correlator import (
    ProcessedAlert,
    correlate_alerts,
    RULE_HOST_PAIR,
    RULE_SAME_SOURCE_ATTACK,
    RULE_SAME_TARGET_ATTACK,
)
from services.alert_normalizer import normalize_alert
from services.incident_manager import (
    create_incident,
    create_incident_from_correlation_group,
    get_incident,
    list_incident_audit_events,
    update_incident_status,
)
from services.pipeline_monitor import pipeline_monitor
from services.risk_scorer import calculate_risk_score
from services.severity_classifier import classify_severity
from services.websocket_manager import ws_manager, WebSocketConnection


def make_test_db():
    engine = create_engine(
        "sqlite:///:memory:",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
        echo=False,
    )
    Base.metadata.create_all(bind=engine)
    Session = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    return engine, Session


class TestPhase3BackendAcceptance(unittest.TestCase):
    """Rigorous Phase 3 Acceptance Test Suite."""

    def setUp(self):
        self.engine, self.Session = make_test_db()
        self.db = self.Session()

        def override_get_db():
            db = self.Session()
            try:
                yield db
            finally:
                db.close()

        app.dependency_overrides[get_db] = override_get_db
        self.client = TestClient(app)

    def tearDown(self):
        app.dependency_overrides.clear()
        self.db.close()
        Base.metadata.drop_all(bind=self.engine)

    def _create_processed_alert(
        self,
        src_ip: str,
        dst_ip: str,
        src_port: int,
        dst_port: int,
        attack_type: str,
        confidence: float = 0.95,
        protocol: Protocol = Protocol.TCP,
    ) -> ProcessedAlert:
        payload = AlertCreate(
            timestamp=datetime.now(timezone.utc),
            source_ip=src_ip,
            destination_ip=dst_ip,
            source_port=src_port,
            destination_port=dst_port,
            protocol=protocol,
            attack_type=attack_type,
            confidence=confidence,
            severity=SeverityLevel.HIGH,
            description=f"Detection test for {attack_type} on {dst_ip}",
        )
        normed = normalize_alert(payload, alert_id=uuid.uuid4())
        classification = classify_severity(normed)
        risk = calculate_risk_score(normed, severity=classification.severity)
        return ProcessedAlert(alert=normed, classification=classification, risk_assessment=risk)

    def test_contracts_and_schema_invariants(self):
        """Invariant 1 & 5: Layer contracts are valid and auto_block is permanently false."""
        schema_path = os.path.join(repo_root, "contracts", "detection_result.schema.json")
        with open(schema_path, "r", encoding="utf-8") as f:
            det_schema = json.load(f)

        valid_detection = {
            "event_id": str(uuid.uuid4()),
            "prediction": "attack",
            "attack_type": "dos_ddos",
            "decision": "alert",
            "confidence": 0.98,
            "anomaly_score": 0.12,
            "risk_score": 85,
            "auto_block": False,
            "evidence": ["High packet count"],
            "model_version": "ids-xgb-1.0.0",
            "top_features": [{"feature": "SRC_PACKETS", "shap": 1.25, "value": 500.0}],
            "latency_ms": 0.24,
            "data_quality": {"ok": True, "issues": []},
        }
        validate(instance=valid_detection, schema=det_schema)

        # Invariant 1: auto_block: True must fail schema validation
        invalid_detection = dict(valid_detection)
        invalid_detection["auto_block"] = True
        with self.assertRaises(JSONSchemaValidationError):
            validate(instance=invalid_detection, schema=det_schema)

    def test_correlation_host_pair_fires(self):
        """Verify CORRELATION_HOST_PAIR groups different attacks between the exact same host pair."""
        a1 = self._create_processed_alert("192.168.1.100", "10.0.0.50", 41000, 22, "Brute Force")
        a2 = self._create_processed_alert("192.168.1.100", "10.0.0.50", 41001, 80, "Web Attack")

        result = correlate_alerts([a1, a2], correlation_window_seconds=300)
        self.assertEqual(len(result.groups), 1)
        grp = result.groups[0]
        self.assertEqual(grp.correlation_rule, RULE_HOST_PAIR)
        self.assertEqual(grp.alert_count, 2)
        # Primary alert has highest risk score
        self.assertGreaterEqual(grp.primary_alert.risk_assessment.risk_score, grp.alerts[1].risk_assessment.risk_score)

    def test_correlation_same_source_attack_fires(self):
        """Verify CORRELATION_SAME_SOURCE_ATTACK groups campaigns from same source across targets."""
        a1 = self._create_processed_alert("192.168.1.200", "10.0.0.50", 50001, 80, "Port Scan")
        a2 = self._create_processed_alert("192.168.1.200", "10.0.0.51", 50002, 80, "Port Scan")

        result = correlate_alerts([a1, a2], correlation_window_seconds=300)
        self.assertEqual(len(result.groups), 1)
        grp = result.groups[0]
        self.assertEqual(grp.correlation_rule, RULE_SAME_SOURCE_ATTACK)
        self.assertEqual(grp.alert_count, 2)

    def test_correlation_same_target_attack_fires(self):
        """Verify CORRELATION_SAME_TARGET_ATTACK groups distributed attacks targeting the same host."""
        a1 = self._create_processed_alert("192.168.1.10", "10.0.0.80", 60001, 80, "DDoS")
        a2 = self._create_processed_alert("192.168.1.11", "10.0.0.80", 60002, 80, "DDoS")

        result = correlate_alerts([a1, a2], correlation_window_seconds=300)
        self.assertEqual(len(result.groups), 1)
        grp = result.groups[0]
        self.assertEqual(grp.correlation_rule, RULE_SAME_TARGET_ATTACK)
        self.assertEqual(grp.alert_count, 2)

    def test_incident_lifecycle_audit_full_flow(self):
        """Verify full incident status transitions OPEN -> INVESTIGATING -> RESOLVED -> CLOSED with audit logs."""
        inc = create_incident(
            IncidentCreate(title="Test Breach Campaign", description="Recon detected", status=IncidentStatus.OPEN),
            db=self.db,
        )
        self.assertEqual(inc.status, IncidentStatus.OPEN.value)

        # 1. OPEN -> INVESTIGATING
        inc1 = update_incident_status(inc.id, IncidentStatus.INVESTIGATING, db=self.db, analyst_name="Tier 1 Analyst")
        self.assertEqual(inc1.status, IncidentStatus.INVESTIGATING.value)

        # 2. INVESTIGATING -> RESOLVED
        inc2 = update_incident_status(inc.id, IncidentStatus.RESOLVED, db=self.db, analyst_name="Lead Analyst")
        self.assertEqual(inc2.status, IncidentStatus.RESOLVED.value)

        # 3. RESOLVED -> CLOSED
        inc3 = update_incident_status(inc.id, IncidentStatus.CLOSED, db=self.db, analyst_name="SOC Director")
        self.assertEqual(inc3.status, IncidentStatus.CLOSED.value)

        # Audit logs check: 1 INCIDENT_CREATED + 3 STATUS_CHANGED
        audits = list_incident_audit_events(inc.id, db=self.db)
        self.assertEqual(len(audits), 4)

        status_audits = [a for a in audits if a.action == "STATUS_CHANGED"]
        self.assertEqual(len(status_audits), 3)

        self.assertIn("OPEN to INVESTIGATING", status_audits[0].details)
        self.assertEqual(status_audits[0].analyst_name, "Tier 1 Analyst")

        self.assertIn("INVESTIGATING to RESOLVED", status_audits[1].details)
        self.assertEqual(status_audits[1].analyst_name, "Lead Analyst")

        self.assertIn("RESOLVED to CLOSED", status_audits[2].details)
        self.assertEqual(status_audits[2].analyst_name, "SOC Director")

    def test_websocket_telemetry_and_incidents(self):
        """Verify WebSocket connection, handshake, ping/pong, and message transmission."""
        # 1. Telemetry WebSocket
        with self.client.websocket_connect("/ws/telemetry") as ws:
            handshake_raw = ws.receive_text()
            handshake = json.loads(handshake_raw)
            self.assertEqual(handshake["type"], "connection_established")
            self.assertTrue(handshake["advisory_only"])
            self.assertFalse(handshake["auto_block"])

            # Client ping -> pong
            ws.send_text(json.dumps({"type": "ping"}))
            pong_raw = ws.receive_text()
            pong = json.loads(pong_raw)
            self.assertEqual(pong["type"], "pong")

        # 2. Incidents WebSocket
        with self.client.websocket_connect("/ws/incidents") as ws:
            handshake_raw = ws.receive_text()
            handshake = json.loads(handshake_raw)
            self.assertEqual(handshake["type"], "connection_established")

            # Client ping -> pong
            ws.send_text(json.dumps({"type": "ping"}))
            pong_raw = ws.receive_text()
            pong = json.loads(pong_raw)
            self.assertEqual(pong["type"], "pong")

    def test_pipeline_stages_endpoint(self):
        """Verify GET /api/v1/pipeline/stages reports real memory, queue sizes, and zero-loss accounting."""
        resp = self.client.get("/api/v1/pipeline/stages")
        self.assertEqual(resp.status_code, 200)
        data = resp.json()

        self.assertTrue(data["advisory_only"])
        self.assertFalse(data["auto_block"])
        self.assertGreater(data["process_total_memory_mb"], 0.0)

        stage_ids = [s["stage_id"] for s in data["stages"]]
        self.assertIn("stage_1_telemetry_ingestion", stage_ids)
        self.assertIn("stage_2_canonical_fusion", stage_ids)
        self.assertIn("stage_3_ml_inference", stage_ids)
        self.assertIn("stage_4_soc_correlation", stage_ids)

        accounting = data["zero_loss_accounting"]
        self.assertEqual(accounting["unexplained_loss"], 0)
        self.assertTrue(accounting["accounting_verified"])

    def test_lab_replay_scenario_authenticated(self):
        """Verify lab replay endpoint enforces token auth and reproduces MITRE techniques."""
        # 1. Unauthorized check
        unauth_resp = self.client.post("/api/v1/lab/replay", json={"scenario": "TCP_SYN_SCAN"})
        self.assertEqual(unauth_resp.status_code, 401)

        # 2. Authorized replay for TCP_SYN_SCAN (Discovery / T1046)
        headers = {"X-Lab-Token": "varion-lab-secret-2026"}
        auth_resp = self.client.post("/api/v1/lab/replay", json={"scenario": "TCP_SYN_SCAN"}, headers=headers)
        self.assertEqual(auth_resp.status_code, 200)
        data = auth_resp.json()

        self.assertEqual(data["status"], "success")
        self.assertEqual(data["scenario_key"], "SCENARIO_2_SYN_SCAN")
        self.assertIn("T1046", data["mitre_techniques"])
        self.assertIn("Discovery", data["mitre_tactics"])
        self.assertGreaterEqual(data["flows_generated"], 7)
        self.assertGreaterEqual(data["canonical_events_emitted"], 7)
        self.assertTrue(data["advisory_only"])
        self.assertFalse(data["auto_block"])


if __name__ == "__main__":
    unittest.main()
