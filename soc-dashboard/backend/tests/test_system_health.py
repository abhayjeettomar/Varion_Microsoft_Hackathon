"""
tests/test_system_health.py
---------------------------
Milestone 12 — System Health & Layer 2 Integration Readiness Tests

Dedicated test suite verifying:
1. GET /health endpoint still works and preserves backwards compatibility.
2. Real non-destructive database connectivity check succeeds with test database.
3. Database failure is handled safely and reports DEGRADED rather than unhandled 500 error.
4. GET /api/v1/system/health returns actual component states (API, DB, Alert Pipeline, Incident Service, Layer 2).
5. Overall health status is calculated correctly from actual component states.
6. Layer 2 status is truthfully reported as PENDING_INTEGRATION / NOT_CONFIGURED when Layer 2 is unavailable.
7. No fictional Layer 2 endpoints (/predict, /inference, /ml, /layer2/predict) exist.
8. Core SOC functionality operates normally without requiring Layer 2 upstream.
9. Existing Person 3 alert ingestion contract continues working unchanged.
10. Existing incident management functionality continues working unchanged.
"""

from datetime import datetime, timezone
import os
import sys
import unittest
from unittest.mock import MagicMock

# Ensure backend package can be imported from any working directory
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool
from fastapi.testclient import TestClient

from app import app
from database.db import Base, get_db
from models.alert import AlertModel
from models.incident import IncidentModel, IncidentStatus
from services.system_health_service import check_database_connectivity, evaluate_system_health
from services.layer2_client import (
    Layer2ClientBoundary,
    Layer2IntegrationStatus,
    layer2_boundary,
)


def make_test_db():
    """Create a temporary in-memory SQLite database using StaticPool for multi-thread testing."""
    engine = create_engine(
        "sqlite:///:memory:",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
        echo=False,
    )
    Base.metadata.create_all(bind=engine)
    Session = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    return engine, Session


class TestMilestone12SystemHealth(unittest.TestCase):
    """Milestone 12 System Health and Integration Readiness Verification."""

    def setUp(self):
        self.engine, self.SessionLocal = make_test_db()
        self.db = self.SessionLocal()

        def override_get_db():
            db = self.SessionLocal()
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

    def test_01_health_endpoint_still_works(self):
        """1. /health still works, returns milestone and database connectivity."""
        resp = self.client.get("/health")
        self.assertEqual(resp.status_code, 200)
        data = resp.json()
        self.assertIn("status", data)
        self.assertIn("database", data)
        self.assertIn("milestone", data)
        self.assertEqual(data["status"], "healthy")
        self.assertEqual(data["database"], "connected")
        self.assertIn("M12", data["milestone"])

    def test_02_database_health_check_succeeds(self):
        """2. Database health check succeeds using the real test database connection."""
        is_conn, status_str, engine_name, error_msg = check_database_connectivity(self.db)
        self.assertTrue(is_conn)
        self.assertEqual(status_str, "CONNECTED")
        self.assertEqual(engine_name, "sqlite")
        self.assertIsNone(error_msg)

    def test_03_database_failure_handled_safely(self):
        """3. Database failure is handled safely without raising unhandled exceptions."""
        broken_session = MagicMock()
        broken_session.execute.side_effect = Exception("Simulated DB connection timeout")

        is_conn, status_str, engine_name, error_msg = check_database_connectivity(broken_session)
        self.assertFalse(is_conn)
        self.assertEqual(status_str, "DISCONNECTED")
        self.assertIn("Simulated DB connection timeout", str(error_msg))

        # evaluate_system_health returns DEGRADED gracefully
        health_resp = evaluate_system_health(broken_session)
        self.assertEqual(health_resp.status, "DEGRADED")
        self.assertEqual(health_resp.database.status, "DISCONNECTED")
        self.assertFalse(health_resp.database.connected)
        self.assertIn("Simulated DB connection timeout", health_resp.database.error)

    def test_04_system_health_endpoint_returns_actual_components(self):
        """4. System health endpoint returns actual component states."""
        resp = self.client.get("/api/v1/system/health")
        self.assertEqual(resp.status_code, 200)
        data = resp.json()

        # Top-level keys
        self.assertIn("status", data)
        self.assertIn("generated_at", data)
        self.assertIn("api", data)
        self.assertIn("database", data)
        self.assertIn("alert_pipeline", data)
        self.assertIn("incident_service", data)
        self.assertIn("layer2_integration", data)

        # API component
        self.assertEqual(data["api"]["status"], "ONLINE")
        self.assertEqual(data["api"]["service"], "SOC NIDS Dashboard API")
        self.assertIn("M12", data["api"]["milestone"])

        # Database component
        self.assertEqual(data["database"]["status"], "CONNECTED")
        self.assertTrue(data["database"]["connected"])
        self.assertEqual(data["database"]["engine"], "sqlite")

        # Alert pipeline component
        self.assertEqual(data["alert_pipeline"]["status"], "OPERATIONAL")
        self.assertEqual(data["alert_pipeline"]["ingestion_endpoint"], "/api/v1/alerts/ingest")
        self.assertEqual(data["alert_pipeline"]["total_alerts"], 0)

        # Incident service component
        self.assertEqual(data["incident_service"]["status"], "OPERATIONAL")
        self.assertEqual(data["incident_service"]["total_incidents"], 0)
        self.assertEqual(data["incident_service"]["active_incidents"], 0)
        self.assertTrue(data["incident_service"]["lifecycle_management"])

    def test_05_overall_health_calculation(self):
        """5. Overall health status is calculated correctly."""
        # When DB is healthy:
        health_good = evaluate_system_health(self.db)
        self.assertEqual(health_good.status, "HEALTHY")

        # When DB is disconnected:
        broken_session = MagicMock()
        broken_session.execute.side_effect = Exception("DB Connection Lost")
        health_degraded = evaluate_system_health(broken_session)
        self.assertEqual(health_degraded.status, "DEGRADED")

    def test_06_layer2_status_pending_and_truthful(self):
        """6. Layer 2 status is PENDING_INTEGRATION / NOT_CONFIGURED when Layer 2 is unavailable."""
        report = layer2_boundary.get_status_report()
        self.assertIn(report["status"], [Layer2IntegrationStatus.NOT_CONFIGURED, Layer2IntegrationStatus.PENDING_INTEGRATION])
        self.assertFalse(report["configured"])
        self.assertFalse(report["available"])
        self.assertTrue(report["boundary_ready"])

        # Also verify in the HTTP response
        resp = self.client.get("/api/v1/system/health")
        data = resp.json()
        l2 = data["layer2_integration"]

        self.assertIn(l2["status"], ["PENDING_INTEGRATION", "NOT_CONFIGURED"])
        self.assertFalse(l2["configured"])
        self.assertFalse(l2["available"])
        self.assertTrue(l2["boundary_ready"])

        # Must NOT claim HEALTHY, CONNECTED, ONLINE, or INTEGRATED
        for forbidden in ["HEALTHY", "CONNECTED", "ONLINE", "INTEGRATED"]:
            self.assertNotEqual(l2["status"], forbidden)

    def test_07_no_fictional_layer2_endpoints_exist(self):
        """7. No fictional Layer 2 prediction endpoints exist."""
        fictional_endpoints = [
            "/predict",
            "/inference",
            "/ml",
            "/layer2/predict",
            "/api/v1/predict",
            "/api/v1/inference",
            "/api/v1/ml/predict",
        ]
        for ep in fictional_endpoints:
            resp = self.client.get(ep)
            self.assertEqual(resp.status_code, 404, f"Fictional endpoint {ep} should return 404")
            resp_post = self.client.post(ep, json={})
            self.assertEqual(resp_post.status_code, 404, f"Fictional endpoint {ep} should return 404")

    def test_08_core_soc_operational_without_layer2(self):
        """8. Core SOC functionality remains operational without Layer 2."""
        # Dashboard summary works
        summary_resp = self.client.get("/api/v1/dashboard/summary")
        self.assertEqual(summary_resp.status_code, 200)
        summary_data = summary_resp.json()
        self.assertEqual(summary_data["alerts"]["total"], 0)
        self.assertEqual(summary_data["incidents"]["total"], 0)
        self.assertEqual(summary_data["system_status"], "healthy")

        # Live alert listing works
        list_resp = self.client.get("/api/v1/alerts/")
        self.assertEqual(list_resp.status_code, 200)

        # Incident listing works
        inc_resp = self.client.get("/api/v1/incidents/")
        self.assertEqual(inc_resp.status_code, 200)

    def test_09_existing_alert_ingestion_continues_working(self):
        """9. Existing alert ingestion continues to work using Person 3's M2-M6 contract."""
        payload = {
            "source_ip": "198.51.100.10",
            "destination_ip": "192.0.2.20",
            "source_port": 45678,
            "destination_port": 80,
            "protocol": "TCP",
            "attack_type": "Brute Force",
            "confidence": 0.88,
            "severity": "HIGH",
            "description": "SSH Brute Force attempt detected on internal host",
        }
        resp = self.client.post("/api/v1/alerts/ingest", json=payload)
        self.assertEqual(resp.status_code, 201)
        alert_data = resp.json()
        self.assertEqual(alert_data["source_ip"], "198.51.100.10")
        self.assertEqual(alert_data["attack_type"], "Brute Force")
        self.assertIn("risk_score", alert_data)
        self.assertIn("incident_id", alert_data)

        # Verify system health reflects the real ingested alert
        health_resp = self.client.get("/api/v1/system/health")
        self.assertEqual(health_resp.status_code, 200)
        h_data = health_resp.json()
        self.assertEqual(h_data["alert_pipeline"]["total_alerts"], 1)
        self.assertIsNotNone(h_data["alert_pipeline"]["latest_alert_timestamp"])

    def test_10_existing_incident_functionality_continues_working(self):
        """10. Existing incident functionality continues to work and is reflected in health."""
        # Create an incident directly in DB
        inc = IncidentModel(
            title="DDoS Attack Campaign",
            description="High volume SYN flood incident",
            severity="CRITICAL",
            status=IncidentStatus.OPEN.value,
            risk_score=94.0,
        )
        self.db.add(inc)
        self.db.commit()
        self.db.refresh(inc)

        # Check incidents endpoint
        resp = self.client.get("/api/v1/incidents/")
        self.assertEqual(resp.status_code, 200)
        incidents = resp.json()
        self.assertEqual(len(incidents), 1)
        self.assertEqual(incidents[0]["incident_id"], str(inc.id))

        # Verify system health reflects the real incident count
        health_resp = self.client.get("/api/v1/system/health")
        h_data = health_resp.json()
        self.assertEqual(h_data["incident_service"]["total_incidents"], 1)
        self.assertEqual(h_data["incident_service"]["active_incidents"], 1)

    def test_11_layer2_client_boundary_configuration_hook(self):
        """11. Layer2ClientBoundary behaves cleanly when configured or unconfigured."""
        custom_boundary = Layer2ClientBoundary(base_url=None)
        self.assertEqual(custom_boundary.status, Layer2IntegrationStatus.NOT_CONFIGURED)
        self.assertFalse(custom_boundary.is_configured)
        self.assertFalse(custom_boundary.is_available)

        configured_boundary = Layer2ClientBoundary(base_url="http://127.0.0.1:9000")
        self.assertEqual(configured_boundary.status, Layer2IntegrationStatus.PENDING_INTEGRATION)
        self.assertTrue(configured_boundary.is_configured)
        self.assertFalse(configured_boundary.is_available)


if __name__ == "__main__":
    unittest.main()
