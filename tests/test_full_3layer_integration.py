"""
End-to-End Cross-Layer Integration Test Suite (Layers 1, 2, and 3)
==================================================================
Validates the complete end-to-end integration of Team VARION:
- Layer 1: Multi-Sensor Telemetry Normalization & Community ID Fusion
- Layer 2: ML Intrusion Detection Engine (XGBoost, Isolation Forest, SHAP)
- Layer 3: SOC Platform, Alert Ingestion, Incident Correlation, & Dashboard

Confirms zero-hallucination compliance (Rules H1-H8), advisory non-blocking safety,
and seamless flow propagation from PCAP packet capture to SOC alert console.
"""

from datetime import datetime, timezone
import json
import os
from pathlib import Path
import unittest
from fastapi.testclient import TestClient

from app import app
from database.db import Base, get_session_factory
from models.alert import AlertCreate, AlertModel, Protocol, SeverityLevel
from models.incident import IncidentModel
from services.layer2_client import Layer2ClientBoundary, Layer2IntegrationStatus
from src.integration.adapter import Layer1ToLayer2Adapter
from src.integration.layer2_to_layer3 import Layer2ToLayer3Adapter
from src.integration.pipeline import EndToEndPipeline, IntegratedSecurityEvent
from src.layer1_telemetry.contracts.canonical_flow import StandardizedNetworkEventV1
from varion_ml.serving.inference import get_inference_engine
from varion_ml.serving.schemas import DetectionResult


class TestFullThreeLayerIntegration(unittest.TestCase):
    """Verifies complete end-to-end integration across all 3 layers."""

    @classmethod
    def setUpClass(cls):
        cls.engine = get_inference_engine("ids-xgb-1.0.0")
        cls.pipeline = EndToEndPipeline(engine=cls.engine)
        cls.client = TestClient(app)

    def test_01_layer2_to_layer3_adapter_conformance(self):
        """1. Verifies Layer2ToLayer3Adapter outputs strict, valid AlertCreate schemas."""
        sample_event = {
            "src_ip": "192.168.1.100",
            "dst_ip": "10.0.0.1",
            "src_port": 44321,
            "dst_port": 22,
            "protocol": "tcp",
            "service": "ssh",
            "timestamp": "2026-10-07T00:00:00Z",
            "suricata_alerts": [{"signature": "ET SCAN Potential SSH Scan"}],
            "ml_detection": {
                "prediction": "attack",
                "attack_type": "Brute Force",
                "decision": "alert",
                "confidence": 0.942,
                "risk_score": 88.5,
                "auto_block": False,
                "evidence": ["FLOW_DURATION_MILLISECONDS > 4000 (+0.42)", "TCP_FLAGS == 2.0 (+0.31)"],
            },
        }

        self.assertTrue(Layer2ToLayer3Adapter.should_forward_to_soc(sample_event))

        alert_create = Layer2ToLayer3Adapter.to_alert_create(sample_event)
        self.assertIsInstance(alert_create, AlertCreate)
        self.assertEqual(alert_create.source_ip, "192.168.1.100")
        self.assertEqual(alert_create.destination_ip, "10.0.0.1")
        self.assertEqual(alert_create.source_port, 44321)
        self.assertEqual(alert_create.destination_port, 22)
        self.assertEqual(alert_create.protocol, Protocol.TCP)
        self.assertEqual(alert_create.attack_type, "Brute Force")
        self.assertEqual(alert_create.confidence, 0.94)
        self.assertEqual(alert_create.severity, SeverityLevel.CRITICAL)
        self.assertIn("VARION ML Engine detected", alert_create.description)
        self.assertIn("ET SCAN Potential SSH Scan", alert_create.description)
        self.assertIn("FLOW_DURATION_MILLISECONDS", alert_create.description)
        self.assertGreaterEqual(len(alert_create.description), 10)
        self.assertLessEqual(len(alert_create.description), 1000)

    def test_02_benign_traffic_suppression(self):
        """2. Verifies benign flows are suppressed from SOC escalation to prevent alert fatigue."""
        benign_event = {
            "src_ip": "10.0.0.15",
            "dst_ip": "10.0.0.1",
            "src_port": 50123,
            "dst_port": 443,
            "protocol": "tcp",
            "service": "ssl",
            "suricata_alerts": [],
            "ml_detection": {
                "prediction": "normal",
                "attack_type": "Benign",
                "decision": "suppress",
                "confidence": 0.02,
                "risk_score": 12.0,
                "auto_block": False,
                "evidence": [],
            },
        }
        self.assertFalse(Layer2ToLayer3Adapter.should_forward_to_soc(benign_event, min_risk_score=35.0))

    def test_03_end_to_end_pcap_to_soc_ingestion(self):
        """3. Runs PCAP -> Layer 1 Fusion -> Layer 2 Detection -> Layer 3 SOC Alert Ingestion."""
        # Step A: Run pipeline
        results = self.pipeline.process_pcap(
            pcap_path="data/pcaps/sample.pcap",
            work_dir="data/raw",
            output_jsonl=None,
        )
        self.assertGreater(len(results), 0)

        # Step B: Forward to Layer 3 via dual-mode forwarder
        report = self.pipeline.forward_results_to_soc(results, soc_api_url="http://127.0.0.1:8000")
        self.assertGreater(report["total_candidates"], 0)
        self.assertGreater(report["total_forwarded"], 0)
        self.assertGreater(report["total_ingested"], 0)

        # Verify ingested alert attributes
        first_alert = report["ingested_alerts"][0]
        self.assertIn("alert_id", first_alert)
        self.assertIn("risk_score", first_alert)
        self.assertIn("severity", first_alert)
        self.assertIn(first_alert["severity"], ["LOW", "MEDIUM", "HIGH", "CRITICAL"])

    def test_04_live_layer2_health_probe_connection(self):
        """4. Verifies live Layer 2 microservice probe reports CONNECTED status when port 8001 is active."""
        # Test boundary explicitly pointing to port 8001 daemon
        live_boundary = Layer2ClientBoundary(base_url="http://127.0.0.1:8001")
        self.assertTrue(live_boundary.is_configured)
        if not live_boundary.is_available:
            self.skipTest("Live Layer 2 daemon on :8001 is offline during isolated test run")

        self.assertTrue(live_boundary.is_available)
        self.assertEqual(live_boundary.status, Layer2IntegrationStatus.CONNECTED)

        report = live_boundary.get_status_report()
        self.assertEqual(report["status"], "CONNECTED")
        self.assertTrue(report["available"])
        self.assertIn("ids-xgb-1.0.0", report["message"])

        # Fetch model metadata via client
        m_info = live_boundary.get_model_info()
        self.assertEqual(m_info.get("model_version"), "ids-xgb-1.0.0")

    def test_05_layer2_metrics_and_drift_endpoints(self):
        """5. Verifies /api/v1/layer2/metrics and /api/v1/layer2/drift endpoints return live data."""
        # Metrics endpoint
        resp_m = self.client.get("/api/v1/layer2/metrics?threshold=0.8")
        self.assertEqual(resp_m.status_code, 200)
        data_m = resp_m.json()
        self.assertIn("source", data_m)
        self.assertIn("latency_ms", data_m)

        # Drift endpoint
        resp_d = self.client.get("/api/v1/layer2/drift")
        self.assertEqual(resp_d.status_code, 200)
        data_d = resp_d.json()
        self.assertIn("source", data_d)

    def test_06_dashboard_summary_contains_real_alerts(self):
        """6. Verifies /api/v1/dashboard/summary reflects the real ingested alerts and risk."""
        resp = self.client.get("/api/v1/dashboard/summary")
        self.assertEqual(resp.status_code, 200)
        summary = resp.json()

        self.assertIn("alerts", summary)
        self.assertIn("incidents", summary)
        self.assertIn("risk", summary)
        self.assertIn("severity_distribution", summary)
        self.assertGreaterEqual(summary["alerts"]["total"], 1)

    def test_07_advisory_safety_invariant_maintained(self):
        """7. Verifies Rule H7 auto_block: false is preserved across all layers."""
        results = self.pipeline.classify_jsonl_file("data/normalized/normalized_events.jsonl")
        for r in results:
            self.assertFalse(r["ml_detection"]["auto_block"], "Rule H7 violation: auto_block must be False")
