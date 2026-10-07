"""
tests/test_dashboard.py
-----------------------
Milestone 8 — SOC Dashboard Tests

Standalone test suite using Python's built-in `unittest` framework.
Tests the dashboard aggregation service and the GET /api/v1/dashboard/summary API route.
Verifies empty database handling, populated alert/incident metrics, risk distributions,
and backward compatibility.

Run from backend directory:
    .\\venv\\Scripts\\python tests/test_dashboard.py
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
from fastapi.testclient import TestClient

from app import app
from database.db import Base, get_db
from models.alert import AlertModel, Protocol, SeverityLevel
from models.incident import IncidentModel, IncidentStatus
from services.dashboard_service import get_dashboard_summary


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


class TestDashboardSummary(unittest.TestCase):
    """Test dashboard metrics calculation and API endpoint."""

    def setUp(self):
        self.engine, self.SessionLocal = make_test_db()
        self.db = self.SessionLocal()

    def tearDown(self):
        self.db.close()
        Base.metadata.drop_all(bind=self.engine)

    def test_empty_database_state(self):
        """Dashboard summary must handle empty database without crashing or returning nulls."""
        summary = get_dashboard_summary(self.db)

        # Alert counts
        self.assertEqual(summary.alerts.total, 0)
        self.assertEqual(summary.alerts.critical, 0)
        self.assertEqual(summary.alerts.high, 0)
        self.assertEqual(summary.alerts.medium, 0)
        self.assertEqual(summary.alerts.low, 0)

        # Incident counts
        self.assertEqual(summary.incidents.total, 0)
        self.assertEqual(summary.incidents.open, 0)
        self.assertEqual(summary.incidents.investigating, 0)
        self.assertEqual(summary.incidents.resolved, 0)

        # Risk metrics
        self.assertEqual(summary.risk.average_risk_score, 0.0)
        self.assertEqual(summary.risk.max_risk_score, 0.0)
        self.assertEqual(summary.risk.distribution.critical, 0)
        self.assertEqual(summary.risk.distribution.high, 0)
        self.assertEqual(summary.risk.distribution.medium, 0)
        self.assertEqual(summary.risk.distribution.low, 0)

        # Lists and status
        self.assertEqual(len(summary.recent_alerts), 0)
        self.assertEqual(len(summary.recent_incidents), 0)
        self.assertEqual(summary.system_status, "healthy")
        self.assertIsNotNone(summary.generated_at)

    def test_alerts_only_metrics(self):
        """Dashboard summary correctly aggregates metrics when only raw alerts exist."""
        now = datetime.now(timezone.utc)
        a1 = AlertModel(
            id=uuid.uuid4(),
            timestamp=now - timedelta(minutes=5),
            source_ip="192.168.1.100",
            destination_ip="10.0.0.1",
            source_port=4444,
            destination_port=80,
            protocol="TCP",
            attack_type="DDoS",
            confidence=0.95,
            severity="CRITICAL",
            description="SYN flood detected",
            status="NEW",
        )
        a2 = AlertModel(
            id=uuid.uuid4(),
            timestamp=now - timedelta(minutes=3),
            source_ip="192.168.1.101",
            destination_ip="10.0.0.2",
            source_port=5555,
            destination_port=22,
            protocol="TCP",
            attack_type="Brute Force",
            confidence=0.85,
            severity="HIGH",
            description="SSH brute force attempt",
            status="NEW",
        )
        a3 = AlertModel(
            id=uuid.uuid4(),
            timestamp=now - timedelta(minutes=1),
            source_ip="192.168.1.102",
            destination_ip="10.0.0.3",
            source_port=6666,
            destination_port=443,
            protocol="TCP",
            attack_type="Port Scan",
            confidence=0.60,
            severity="MEDIUM",
            description="Reconnaissance probe",
            status="NEW",
        )
        self.db.add_all([a1, a2, a3])
        self.db.commit()

        summary = get_dashboard_summary(self.db)

        self.assertEqual(summary.alerts.total, 3)
        self.assertEqual(summary.alerts.critical, 1)
        self.assertEqual(summary.alerts.high, 1)
        self.assertEqual(summary.alerts.medium, 1)
        self.assertEqual(summary.alerts.low, 0)
        self.assertEqual(summary.incidents.total, 0)

        # Risk metrics derived from alerts when no incidents exist
        self.assertGreater(summary.risk.average_risk_score, 0.0)
        self.assertGreater(summary.risk.max_risk_score, 0.0)
        self.assertEqual(len(summary.recent_alerts), 3)
        # Verify ordering: newest alert first (a3)
        self.assertEqual(summary.recent_alerts[0].alert_id, a3.id)

    def test_alerts_and_incidents_metrics(self):
        """Dashboard summary aggregates both alerts and incidents with correct distributions."""
        now = datetime.now(timezone.utc)

        # Incidents
        inc1 = IncidentModel(
            id=uuid.uuid4(),
            title="DDoS Attack Campaign",
            description="Multiple high-rate UDP flood attacks.",
            status=IncidentStatus.OPEN.value,
            severity="CRITICAL",
            risk_score=92.5,
            created_at=now - timedelta(minutes=10),
            updated_at=now,
        )
        inc2 = IncidentModel(
            id=uuid.uuid4(),
            title="Brute Force Probe",
            description="Repeated failed logins.",
            status=IncidentStatus.INVESTIGATING.value,
            severity="HIGH",
            risk_score=68.0,
            created_at=now - timedelta(minutes=5),
            updated_at=now,
        )
        inc3 = IncidentModel(
            id=uuid.uuid4(),
            title="Benign Scan Cleared",
            description="Routine vulnerability scan resolved.",
            status=IncidentStatus.RESOLVED.value,
            severity="LOW",
            risk_score=18.0,
            created_at=now - timedelta(minutes=30),
            updated_at=now,
        )
        self.db.add_all([inc1, inc2, inc3])
        self.db.flush()

        # Link alert to inc1
        alert = AlertModel(
            id=uuid.uuid4(),
            timestamp=now - timedelta(minutes=8),
            source_ip="192.168.1.50",
            destination_ip="10.0.0.1",
            source_port=1234,
            destination_port=80,
            protocol="TCP",
            attack_type="DDoS",
            confidence=0.90,
            severity="CRITICAL",
            description="DDoS flood alert",
            status="NEW",
            incident_id=inc1.id,
        )
        self.db.add(alert)
        self.db.commit()

        summary = get_dashboard_summary(self.db)

        # Incident metrics
        self.assertEqual(summary.incidents.total, 3)
        self.assertEqual(summary.incidents.open, 1)
        self.assertEqual(summary.incidents.investigating, 1)
        self.assertEqual(summary.incidents.resolved, 1)

        # Risk metrics from incidents
        expected_avg = round((92.5 + 68.0 + 18.0) / 3, 2)
        self.assertEqual(summary.risk.average_risk_score, expected_avg)
        self.assertEqual(summary.risk.max_risk_score, 92.5)

        # Risk distribution (CRITICAL: 92.5 >= 75, HIGH: 68.0 >= 50, LOW: 18.0 < 25)
        self.assertEqual(summary.risk.distribution.critical, 1)
        self.assertEqual(summary.risk.distribution.high, 1)
        self.assertEqual(summary.risk.distribution.medium, 0)
        self.assertEqual(summary.risk.distribution.low, 1)

        # Incident severity distribution
        self.assertEqual(summary.severity_distribution.incidents["CRITICAL"], 1)
        self.assertEqual(summary.severity_distribution.incidents["HIGH"], 1)
        self.assertEqual(summary.severity_distribution.incidents["LOW"], 1)

        # Recent incidents
        self.assertEqual(len(summary.recent_incidents), 3)
        # Verify inc1 has its linked alert in recent_incidents
        inc1_resp = next(i for i in summary.recent_incidents if i.incident_id == inc1.id)
        self.assertEqual(inc1_resp.alert_count, 1)
        self.assertEqual(len(inc1_resp.alerts), 1)
        self.assertEqual(inc1_resp.alerts[0].alert_id, alert.id)

    def test_dashboard_api_endpoint(self):
        """Test GET /api/v1/dashboard/summary via FastAPI TestClient."""
        def override_get_db():
            db = self.SessionLocal()
            try:
                yield db
            finally:
                db.close()

        app.dependency_overrides[get_db] = override_get_db

        try:
            client = TestClient(app)
            resp = client.get("/api/v1/dashboard/summary")
            self.assertEqual(resp.status_code, 200)

            data = resp.json()
            self.assertIn("alerts", data)
            self.assertIn("incidents", data)
            self.assertIn("risk", data)
            self.assertIn("severity_distribution", data)
            self.assertIn("recent_alerts", data)
            self.assertIn("recent_incidents", data)
            self.assertIn("system_status", data)
            self.assertIn("generated_at", data)
            self.assertEqual(data["system_status"], "healthy")
        finally:
            app.dependency_overrides.clear()


if __name__ == "__main__":
    print("=" * 70)
    print("  MILESTONE 8 — SOC Dashboard Tests")
    print("=" * 70)
    unittest.main()
