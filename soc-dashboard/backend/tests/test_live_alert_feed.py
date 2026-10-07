"""
tests/test_live_alert_feed.py
-----------------------------
Milestone 9 — Live Alert Feed Tests

Unit and API tests for the enhanced alert feed backend:
- Default ordering (newest first via timestamp DESC)
- Severity, status, attack_type, and incident linkage filtering
- Free-text search across IPs, protocols, and descriptions
- Sorting options (confidence, severity, timestamp)
- Pagination (skip and limit)
- Inclusion of incident_id and M5 risk_score in AlertResponse
- Empty database handling and boundary conditions

Run from backend directory:
    .\\venv\\Scripts\\python tests/test_live_alert_feed.py
"""

from datetime import datetime, timezone, timedelta
import os
import sys
import unittest
import uuid

# Ensure backend package can be imported
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app import app
from database.db import Base, get_db
from models.alert import AlertModel
from models.incident import IncidentModel, IncidentStatus


def make_test_db():
    """Create a temporary in-memory SQLite database using StaticPool."""
    engine = create_engine(
        "sqlite:///:memory:",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
        echo=False,
    )
    Base.metadata.create_all(bind=engine)
    Session = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    return engine, Session


class TestLiveAlertFeedBackend(unittest.TestCase):
    """Test suite for Milestone 9 Live Alert Feed backend querying and endpoints."""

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

    def _seed_test_alerts(self):
        """Helper to seed 4 alerts with varied timestamps, severities, and IPs."""
        now = datetime.now(timezone.utc)

        # Create one incident to test linkage
        inc = IncidentModel(
            id=uuid.uuid4(),
            title="DDoS Security Incident",
            status=IncidentStatus.OPEN.value,
            severity="CRITICAL",
            risk_score=95.0,
            created_at=now,
            updated_at=now,
        )
        self.db.add(inc)
        self.db.flush()

        a1 = AlertModel(
            id=uuid.uuid4(),
            timestamp=now - timedelta(minutes=10),
            source_ip="198.51.100.10",
            destination_ip="192.0.2.1",
            source_port=4444,
            destination_port=80,
            protocol="TCP",
            attack_type="DDoS",
            confidence=0.95,
            severity="CRITICAL",
            description="UDP flood overwhelming DNS gateway",
            status="NEW",
            incident_id=inc.id,
        )
        a2 = AlertModel(
            id=uuid.uuid4(),
            timestamp=now - timedelta(minutes=5),
            source_ip="198.51.100.20",
            destination_ip="192.0.2.2",
            source_port=5555,
            destination_port=22,
            protocol="TCP",
            attack_type="Brute Force",
            confidence=0.85,
            severity="HIGH",
            description="Repeated failed SSH logins detected",
            status="INVESTIGATING",
            incident_id=None,
        )
        a3 = AlertModel(
            id=uuid.uuid4(),
            timestamp=now - timedelta(minutes=1),
            source_ip="198.51.100.30",
            destination_ip="192.0.2.3",
            source_port=6666,
            destination_port=443,
            protocol="TCP",
            attack_type="Port Scan",
            confidence=0.60,
            severity="MEDIUM",
            description="SYN scan across host range",
            status="RESOLVED",
            incident_id=None,
        )
        a4 = AlertModel(
            id=uuid.uuid4(),
            timestamp=now - timedelta(minutes=20),
            source_ip="10.0.0.5",
            destination_ip="192.0.2.4",
            source_port=1234,
            destination_port=80,
            protocol="HTTP",
            attack_type="Malware",
            confidence=0.40,
            severity="LOW",
            description="Low anomaly HTTP beaconing",
            status="NEW",
            incident_id=None,
        )

        self.db.add_all([a1, a2, a3, a4])
        self.db.commit()
        return [a1, a2, a3, a4], inc

    def test_empty_database_returns_empty_list(self):
        """Empty database returns HTTP 200 with an empty list."""
        resp = self.client.get("/api/v1/alerts/")
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(resp.json(), [])

    def test_default_sorting_newest_first(self):
        """Default query returns alerts sorted newest first (timestamp DESC)."""
        alerts, _ = self.seed_alerts = self._seed_test_alerts()
        resp = self.client.get("/api/v1/alerts/")
        self.assertEqual(resp.status_code, 200)
        data = resp.json()
        self.assertEqual(len(data), 4)

        # a3 is newest (now - 1 min), then a2 (-5 min), then a1 (-10 min), then a4 (-20 min)
        self.assertEqual(data[0]["attack_type"], "Port Scan")
        self.assertEqual(data[1]["attack_type"], "Brute Force")
        self.assertEqual(data[2]["attack_type"], "DDoS")
        self.assertEqual(data[3]["attack_type"], "Malware")

    def test_filter_by_severity(self):
        """Filtering by severity returns only matching alerts."""
        self._seed_test_alerts()
        resp = self.client.get("/api/v1/alerts/?severity=CRITICAL")
        self.assertEqual(resp.status_code, 200)
        data = resp.json()
        self.assertEqual(len(data), 1)
        self.assertEqual(data[0]["severity"], "CRITICAL")
        self.assertEqual(data[0]["attack_type"], "DDoS")

    def test_filter_by_status(self):
        """Filtering by status returns only alerts matching that status."""
        self._seed_test_alerts()
        resp = self.client.get("/api/v1/alerts/?status=INVESTIGATING")
        self.assertEqual(resp.status_code, 200)
        data = resp.json()
        self.assertEqual(len(data), 1)
        self.assertEqual(data[0]["status"], "INVESTIGATING")

    def test_filter_by_attack_type(self):
        """Filtering by attack_type returns matching alerts."""
        self._seed_test_alerts()
        resp = self.client.get("/api/v1/alerts/?attack_type=Brute")
        self.assertEqual(resp.status_code, 200)
        data = resp.json()
        self.assertEqual(len(data), 1)
        self.assertEqual(data[0]["attack_type"], "Brute Force")

    def test_filter_by_incident_linkage(self):
        """Filtering by has_incident separates linked vs unlinked alerts."""
        alerts, inc = self._seed_test_alerts()

        # Linked alerts
        resp_linked = self.client.get("/api/v1/alerts/?has_incident=true")
        self.assertEqual(resp_linked.status_code, 200)
        data_linked = resp_linked.json()
        self.assertEqual(len(data_linked), 1)
        self.assertEqual(data_linked[0]["incident_id"], str(inc.id))

        # Unlinked alerts
        resp_unlinked = self.client.get("/api/v1/alerts/?has_incident=false")
        self.assertEqual(resp_unlinked.status_code, 200)
        data_unlinked = resp_unlinked.json()
        self.assertEqual(len(data_unlinked), 3)

    def test_free_text_search(self):
        """Search query matches against IPs, attack type, protocol, and description."""
        self._seed_test_alerts()

        # Search by source IP
        resp_ip = self.client.get("/api/v1/alerts/?search=198.51.100.20")
        self.assertEqual(resp_ip.status_code, 200)
        self.assertEqual(len(resp_ip.json()), 1)
        self.assertEqual(resp_ip.json()[0]["attack_type"], "Brute Force")

        # Search by description keyword
        resp_desc = self.client.get("/api/v1/alerts/?search=overwhelming")
        self.assertEqual(resp_desc.status_code, 200)
        self.assertEqual(len(resp_desc.json()), 1)
        self.assertEqual(resp_desc.json()[0]["attack_type"], "DDoS")

    def test_sort_by_confidence(self):
        """Sorting by confidence asc / desc works correctly."""
        self._seed_test_alerts()

        # Descending (highest confidence first)
        resp_desc = self.client.get("/api/v1/alerts/?sort_by=confidence&sort_order=desc")
        self.assertEqual(resp_desc.status_code, 200)
        data_desc = resp_desc.json()
        self.assertEqual(data_desc[0]["confidence"], 0.95)
        self.assertEqual(data_desc[-1]["confidence"], 0.40)

        # Ascending (lowest confidence first)
        resp_asc = self.client.get("/api/v1/alerts/?sort_by=confidence&sort_order=asc")
        self.assertEqual(resp_asc.status_code, 200)
        data_asc = resp_asc.json()
        self.assertEqual(data_asc[0]["confidence"], 0.40)
        self.assertEqual(data_asc[-1]["confidence"], 0.95)

    def test_pagination_skip_and_limit(self):
        """Pagination limits and skips work properly."""
        self._seed_test_alerts()

        resp = self.client.get("/api/v1/alerts/?limit=2&skip=0")
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(len(resp.json()), 2)

        resp2 = self.client.get("/api/v1/alerts/?limit=2&skip=2")
        self.assertEqual(resp2.status_code, 200)
        self.assertEqual(len(resp2.json()), 2)

        # Total count header is populated
        self.assertEqual(resp.headers.get("X-Total-Count"), "4")

    def test_alert_response_includes_risk_score(self):
        """AlertResponse returns the computed Milestone 5 risk score."""
        self._seed_test_alerts()
        resp = self.client.get("/api/v1/alerts/")
        self.assertEqual(resp.status_code, 200)
        for alert in resp.json():
            self.assertIn("risk_score", alert)
            self.assertIsNotNone(alert["risk_score"])
            self.assertGreaterEqual(alert["risk_score"], 0.0)
            self.assertLessEqual(alert["risk_score"], 100.0)


if __name__ == "__main__":
    print("=" * 70)
    print("  MILESTONE 9 — Live Alert Feed Tests")
    print("=" * 70)
    unittest.main()
