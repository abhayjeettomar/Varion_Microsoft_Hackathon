"""
tests/test_incident_manager.py
------------------------------
Milestone 7 — Incident Management Tests

Standalone test suite using Python's built-in `unittest` framework.
Tests incident creation from Milestone 6 correlation groups, lifecycle status
transitions (OPEN -> INVESTIGATING -> RESOLVED), alert-incident relationships,
database queries, and FastAPI API routes.

Run from backend directory:
    .\\venv\\Scripts\\python tests/test_incident_manager.py
"""

from datetime import datetime, timezone, timedelta
import os
import sys
import unittest
import uuid

# Ensure backend package can be imported from any working directory
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from database.db import Base, get_db
from models.alert import AlertModel, Protocol, SeverityLevel
from models.incident import (
    IncidentModel,
    IncidentCreate,
    IncidentUpdate,
    IncidentStatus,
)
from services.alert_normalizer import NormalizedAlert
from services.severity_classifier import classify_severity
from services.risk_scorer import calculate_risk_score
from services.alert_correlator import (
    ProcessedAlert,
    CorrelatedAlertGroup,
    correlate_alerts,
)
from services.incident_manager import (
    create_incident_from_correlation_group,
    create_incident,
    get_incident,
    list_incidents,
    update_incident_status,
    add_alerts_to_incident,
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
    TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    return engine, TestingSessionLocal


def create_sample_processed_alert(
    source_ip: str = "198.51.100.23",
    destination_ip: str = "192.0.2.10",
    attack_type: str = "DDoS",
    confidence: float = 0.97,
    severity: str = "CRITICAL",
) -> ProcessedAlert:
    """Create an alert that has passed through M2 -> M3 -> M4 -> M5."""
    normed = NormalizedAlert(
        alert_id=uuid.uuid4(),
        timestamp=datetime.now(timezone.utc),
        source_ip=source_ip,
        destination_ip=destination_ip,
        source_port=53201,
        destination_port=80,
        protocol="UDP",
        attack_type=attack_type,
        confidence=confidence,
        severity=severity,
        description="High-volume attack detected.",
        status="NEW",
    )
    classification = classify_severity(normed)
    risk_assessment = calculate_risk_score(normed, severity=classification.severity)
    return ProcessedAlert(alert=normed, classification=classification, risk_assessment=risk_assessment)


class TestIncidentManager(unittest.TestCase):

    @classmethod
    def setUpClass(cls):
        cls.engine, cls.SessionLocal = make_test_db()

    @classmethod
    def tearDownClass(cls):
        cls.engine.dispose()

    def setUp(self):
        self.db = self.SessionLocal()

    def tearDown(self):
        self.db.query(AlertModel).delete()
        self.db.query(IncidentModel).delete()
        self.db.commit()
        self.db.close()

    # ------------------------------------------------------------------
    # TEST 1: Incident Creation from M6 CorrelatedAlertGroup
    # ------------------------------------------------------------------
    def test_01_create_incident_from_correlation_group(self):
        """M6 CorrelatedAlertGroup is successfully transformed into an IncidentModel."""
        a1 = create_sample_processed_alert(attack_type="DDoS", confidence=0.97, severity="CRITICAL")
        a2 = create_sample_processed_alert(attack_type="DDoS", confidence=0.95, severity="CRITICAL")

        corr_res = correlate_alerts([a1, a2])
        self.assertEqual(corr_res.total_groups_formed, 1)
        group = corr_res.groups[0]

        incident = create_incident_from_correlation_group(group)

        self.assertIsInstance(incident, IncidentModel)
        self.assertIn("DDoS", incident.title)
        self.assertIn("192.0.2.10", incident.title)
        self.assertEqual(incident.status, IncidentStatus.OPEN.value)
        self.assertEqual(incident.severity, "CRITICAL")
        self.assertEqual(incident.risk_score, 98.5)
        self.assertIsNotNone(incident.created_at)
        self.assertIsNotNone(incident.updated_at)

    # ------------------------------------------------------------------
    # TEST 2: Incident Status Lifecycle Transitions
    # ------------------------------------------------------------------
    def test_02_incident_status_lifecycle_transitions(self):
        """Lifecycle status progresses through OPEN -> INVESTIGATING -> RESOLVED."""
        payload = IncidentCreate(
            title="Suspicious SSH Activity",
            description="Repeated failed logins.",
            severity=SeverityLevel.HIGH,
            risk_score=77.5,
            status=IncidentStatus.OPEN,
        )
        incident = create_incident(payload, self.db)
        self.assertEqual(incident.status, IncidentStatus.OPEN.value)

        # Transition 1: OPEN -> INVESTIGATING
        updated = update_incident_status(incident.id, IncidentStatus.INVESTIGATING, self.db)
        self.assertEqual(updated.status, IncidentStatus.INVESTIGATING.value)

        # Transition 2: INVESTIGATING -> RESOLVED
        resolved = update_incident_status(incident.id, IncidentStatus.RESOLVED, self.db)
        self.assertEqual(resolved.status, IncidentStatus.RESOLVED.value)

        # Transition with string value
        reopened = update_incident_status(incident.id, "OPEN", self.db)
        self.assertEqual(reopened.status, IncidentStatus.OPEN.value)

    # ------------------------------------------------------------------
    # TEST 3: Invalid Status Rejected
    # ------------------------------------------------------------------
    def test_03_invalid_status_rejected(self):
        """Invalid lifecycle status raises ValueError."""
        payload = IncidentCreate(title="Test Incident")
        incident = create_incident(payload, self.db)

        with self.assertRaises(ValueError):
            update_incident_status(incident.id, "INVALID_STATUS", self.db)

    # ------------------------------------------------------------------
    # TEST 4: Direct Incident Creation with Associated Alerts
    # ------------------------------------------------------------------
    def test_04_direct_incident_creation_and_alert_linking(self):
        """Alerts are properly associated with an incident via foreign key relationship."""
        # Create alert in database
        alert_id = uuid.uuid4()
        db_alert = AlertModel(
            id=alert_id,
            timestamp=datetime.now(timezone.utc),
            source_ip="198.51.100.102",
            destination_ip="192.0.2.200",
            protocol="TCP",
            attack_type="Brute Force",
            confidence=0.89,
            severity="HIGH",
            description="SSH brute force attempt.",
            status="NEW",
        )
        self.db.add(db_alert)
        self.db.commit()

        # Create incident linking this alert
        payload = IncidentCreate(
            title="Brute Force on SSH Service",
            description="High failed login volume.",
            severity=SeverityLevel.HIGH,
            risk_score=77.5,
            alert_ids=[alert_id],
        )
        incident = create_incident(payload, self.db)

        self.assertEqual(len(incident.alerts), 1)
        self.assertEqual(incident.alerts[0].id, alert_id)
        self.assertEqual(db_alert.incident_id, incident.id)

    # ------------------------------------------------------------------
    # TEST 5: Querying and Filtering Incidents
    # ------------------------------------------------------------------
    def test_05_list_and_filter_incidents(self):
        """list_incidents supports pagination and status filtering."""
        inc1 = create_incident(IncidentCreate(title="Inc 1", status=IncidentStatus.OPEN), self.db)
        inc2 = create_incident(IncidentCreate(title="Inc 2", status=IncidentStatus.INVESTIGATING), self.db)
        inc3 = create_incident(IncidentCreate(title="Inc 3", status=IncidentStatus.RESOLVED), self.db)

        all_incidents = list_incidents(self.db)
        self.assertEqual(len(all_incidents), 3)

        open_only = list_incidents(self.db, status="OPEN")
        self.assertEqual(len(open_only), 1)
        self.assertEqual(open_only[0].id, inc1.id)

        resolved_only = list_incidents(self.db, status="RESOLVED")
        self.assertEqual(len(resolved_only), 1)
        self.assertEqual(resolved_only[0].id, inc3.id)

    # ------------------------------------------------------------------
    # TEST 6: Add Additional Alerts to Existing Incident
    # ------------------------------------------------------------------
    def test_06_add_alerts_to_incident(self):
        """Additional alerts can be attached to an ongoing incident."""
        incident = create_incident(IncidentCreate(title="Evolving Attack"), self.db)

        # Create 2 alerts
        a1_id = uuid.uuid4()
        a2_id = uuid.uuid4()
        for aid in [a1_id, a2_id]:
            self.db.add(
                AlertModel(
                    id=aid,
                    timestamp=datetime.now(timezone.utc),
                    source_ip="203.0.113.77",
                    destination_ip="192.0.2.55",
                    protocol="TCP",
                    attack_type="Port Scan",
                    confidence=0.61,
                    severity="LOW",
                    description="Reconnaissance scan.",
                )
            )
        self.db.commit()

        updated = add_alerts_to_incident(incident.id, [a1_id, a2_id], self.db)
        self.assertEqual(len(updated.alerts), 2)

    # ------------------------------------------------------------------
    # TEST 7: FastAPI Endpoints Integration
    # ------------------------------------------------------------------
    def test_07_fastapi_incident_endpoints(self):
        """Test API endpoints via TestClient with dependency override."""
        from fastapi.testclient import TestClient
        from app import app

        # Override get_db to use testing SQLite session
        def override_get_db():
            db = self.SessionLocal()
            try:
                yield db
            finally:
                db.close()

        app.dependency_overrides[get_db] = override_get_db
        client = TestClient(app)

        try:
            # 1. POST /api/v1/incidents/
            create_payload = {
                "title": "API Test Incident",
                "description": "Created via HTTP API.",
                "severity": "CRITICAL",
                "risk_score": 98.5,
                "status": "OPEN",
                "alert_ids": [],
            }
            resp = client.post("/api/v1/incidents/", json=create_payload)
            self.assertEqual(resp.status_code, 201)
            data = resp.json()
            inc_id = data["incident_id"]
            self.assertEqual(data["title"], "API Test Incident")
            self.assertEqual(data["status"], "OPEN")
            self.assertEqual(data["risk_score"], 98.5)

            # 2. GET /api/v1/incidents/{incident_id}
            get_resp = client.get(f"/api/v1/incidents/{inc_id}")
            self.assertEqual(get_resp.status_code, 200)
            self.assertEqual(get_resp.json()["incident_id"], inc_id)

            # 3. PATCH /api/v1/incidents/{incident_id}/status
            patch_resp = client.patch(
                f"/api/v1/incidents/{inc_id}/status",
                json={"status": "INVESTIGATING"}
            )
            self.assertEqual(patch_resp.status_code, 200)
            self.assertEqual(patch_resp.json()["status"], "INVESTIGATING")

            # 4. GET /api/v1/incidents/?status=INVESTIGATING
            list_resp = client.get("/api/v1/incidents/?status=INVESTIGATING")
            self.assertEqual(list_resp.status_code, 200)
            self.assertTrue(any(i["incident_id"] == inc_id for i in list_resp.json()))

        finally:
            app.dependency_overrides.clear()


if __name__ == "__main__":
    print("=" * 70)
    print("  MILESTONE 7 — Incident Management Tests")
    print("=" * 70)
    suite = unittest.TestLoader().loadTestsFromTestCase(TestIncidentManager)
    runner = unittest.TextTestRunner(verbosity=2)
    result = runner.run(suite)
    print("\n" + "=" * 70)
    print(f"  Tests run    : {result.testsRun}")
    print(f"  Passed       : {result.testsRun - len(result.failures) - len(result.errors)}")
    print(f"  Failures     : {len(result.failures)}")
    print(f"  Errors       : {len(result.errors)}")
    print("=" * 70)
    sys.exit(0 if result.wasSuccessful() else 1)
