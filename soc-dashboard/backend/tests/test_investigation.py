"""
tests/test_investigation.py
----------------------------
Milestone 10 — Incident Investigation Tests

Test suite using Python's built-in `unittest` framework:
1. Existing incident can be retrieved with all metadata and associated alerts.
2. Nonexistent incident returns HTTP 404 Not Found.
3. Invalid UUID format returns HTTP 400 Bad Request.
4. Related alerts are returned correctly with all expected fields and M5 risk scores.
5. Incident with zero related alerts returns empty alert list and valid metadata.
6. Incident fields remain correct and unmutated.
7. Alert data is not fabricated and matches stored database records.
8. Lifecycle status transition reflects accurately on subsequent investigation retrieval.

Run from backend directory:
    .\\venv\\Scripts\\python -m unittest tests/test_investigation.py
"""

from datetime import datetime, timezone, timedelta
import os
import sys
import unittest
import uuid

# Ensure backend package can be imported from any working directory
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app import app
from database.db import Base, get_db
from models.alert import AlertModel
from models.incident import IncidentModel, IncidentStatus, IncidentCreate
from services.incident_manager import create_incident, add_alerts_to_incident
from services.risk_scorer import calculate_risk_score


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


class TestIncidentInvestigationBackend(unittest.TestCase):
    """Test suite for Milestone 10 Incident Investigation backend."""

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

    def test_01_retrieve_existing_incident(self):
        """Existing incident can be fetched via GET /api/v1/incidents/{incident_id}."""
        now = datetime.now(timezone.utc)
        inc = IncidentModel(
            id=uuid.uuid4(),
            title="DDoS Attack on API Gateway",
            description="High-volume UDP flood alerts correlated targeting 192.0.2.10.",
            status=IncidentStatus.OPEN.value,
            severity="CRITICAL",
            risk_score=95.0,
            created_at=now,
            updated_at=now,
        )
        self.db.add(inc)
        self.db.commit()

        resp = self.client.get(f"/api/v1/incidents/{inc.id}")
        self.assertEqual(resp.status_code, 200)

        data = resp.json()
        self.assertEqual(data["incident_id"], str(inc.id))
        self.assertEqual(data["title"], "DDoS Attack on API Gateway")
        self.assertEqual(data["description"], "High-volume UDP flood alerts correlated targeting 192.0.2.10.")
        self.assertEqual(data["status"], "OPEN")
        self.assertEqual(data["severity"], "CRITICAL")
        self.assertEqual(data["risk_score"], 95.0)
        self.assertIsNotNone(data["created_at"])
        self.assertIsNotNone(data["updated_at"])
        self.assertEqual(data["alert_count"], 0)
        self.assertEqual(data["alerts"], [])

    def test_02_nonexistent_incident_returns_404(self):
        """Requesting a nonexistent incident UUID returns 404 Not Found."""
        random_id = str(uuid.uuid4())
        resp = self.client.get(f"/api/v1/incidents/{random_id}")
        self.assertEqual(resp.status_code, 404)
        self.assertIn("not found", resp.json()["detail"].lower())

    def test_03_invalid_uuid_returns_400(self):
        """Invalid UUID format returns 400 Bad Request."""
        resp = self.client.get("/api/v1/incidents/not-a-valid-uuid")
        self.assertEqual(resp.status_code, 400)
        self.assertIn("Invalid incident_id format", resp.json()["detail"])

    def test_04_related_alerts_returned_with_all_fields(self):
        """Incident detail returns all correlated alerts with complete schemas and M5 risk scores."""
        now = datetime.now(timezone.utc)
        inc = IncidentModel(
            id=uuid.uuid4(),
            title="Coordinated Port Scan & SSH Attack",
            description="Reconnaissance followed by brute force logins.",
            status=IncidentStatus.INVESTIGATING.value,
            severity="HIGH",
            risk_score=78.5,
            created_at=now - timedelta(minutes=15),
            updated_at=now,
        )
        self.db.add(inc)
        self.db.flush()

        a1 = AlertModel(
            id=uuid.uuid4(),
            timestamp=now - timedelta(minutes=14),
            source_ip="198.51.100.55",
            destination_ip="192.0.2.50",
            source_port=49152,
            destination_port=22,
            protocol="TCP",
            attack_type="Port Scan",
            confidence=0.75,
            severity="LOW",
            description="SYN scan on port 22.",
            status="NEW",
            incident_id=inc.id,
        )
        a2 = AlertModel(
            id=uuid.uuid4(),
            timestamp=now - timedelta(minutes=10),
            source_ip="198.51.100.55",
            destination_ip="192.0.2.50",
            source_port=49153,
            destination_port=22,
            protocol="TCP",
            attack_type="Brute Force",
            confidence=0.92,
            severity="HIGH",
            description="Repeated failed password attempts.",
            status="INVESTIGATING",
            incident_id=inc.id,
        )
        self.db.add_all([a1, a2])
        self.db.commit()

        resp = self.client.get(f"/api/v1/incidents/{inc.id}")
        self.assertEqual(resp.status_code, 200)

        data = resp.json()
        self.assertEqual(data["alert_count"], 2)
        self.assertEqual(len(data["alerts"]), 2)

        # Check fields on each alert
        alert_map = {a["alert_id"]: a for a in data["alerts"]}
        self.assertIn(str(a1.id), alert_map)
        self.assertIn(str(a2.id), alert_map)

        alert_1_resp = alert_map[str(a1.id)]
        self.assertEqual(alert_1_resp["source_ip"], "198.51.100.55")
        self.assertEqual(alert_1_resp["destination_ip"], "192.0.2.50")
        self.assertEqual(alert_1_resp["source_port"], 49152)
        self.assertEqual(alert_1_resp["destination_port"], 22)
        self.assertEqual(alert_1_resp["protocol"], "TCP")
        self.assertEqual(alert_1_resp["attack_type"], "Port Scan")
        self.assertEqual(alert_1_resp["severity"], "LOW")
        self.assertEqual(alert_1_resp["confidence"], 0.75)
        self.assertEqual(alert_1_resp["incident_id"], str(inc.id))

        # Check M5 risk score calculated on alert
        expected_a1_risk = calculate_risk_score(a1, severity=a1.severity).risk_score
        self.assertEqual(alert_1_resp["risk_score"], expected_a1_risk)

        expected_a2_risk = calculate_risk_score(a2, severity=a2.severity).risk_score
        self.assertEqual(alert_map[str(a2.id)]["risk_score"], expected_a2_risk)

    def test_05_incident_with_zero_alerts(self):
        """Incident created without alerts handles investigation query cleanly."""
        now = datetime.now(timezone.utc)
        inc = IncidentModel(
            id=uuid.uuid4(),
            title="Stand-alone Incident with No Alerts",
            description="Manually created incident for investigation.",
            status=IncidentStatus.OPEN.value,
            severity="MEDIUM",
            risk_score=35.0,
            created_at=now,
            updated_at=now,
        )
        self.db.add(inc)
        self.db.commit()

        resp = self.client.get(f"/api/v1/incidents/{inc.id}")
        self.assertEqual(resp.status_code, 200)
        data = resp.json()
        self.assertEqual(data["alert_count"], 0)
        self.assertEqual(data["alerts"], [])
        self.assertEqual(data["title"], "Stand-alone Incident with No Alerts")

    def test_06_lifecycle_update_reflected_in_investigation(self):
        """Updating incident lifecycle status is immediately reflected in investigation view."""
        inc = create_incident(
            IncidentCreate(
                title="Triage Case #102",
                description="Initial triage",
                status=IncidentStatus.OPEN,
                severity="MEDIUM",
                risk_score=40.0,
            ),
            self.db,
        )

        # 1. Verify initially OPEN
        resp1 = self.client.get(f"/api/v1/incidents/{inc.id}")
        self.assertEqual(resp1.json()["status"], "OPEN")

        # 2. Update to INVESTIGATING
        patch_resp = self.client.patch(
            f"/api/v1/incidents/{inc.id}/status",
            json={"status": "INVESTIGATING"},
        )
        self.assertEqual(patch_resp.status_code, 200)
        self.assertEqual(patch_resp.json()["status"], "INVESTIGATING")

        # 3. Investigation fetch reflects updated status
        resp2 = self.client.get(f"/api/v1/incidents/{inc.id}")
        self.assertEqual(resp2.status_code, 200)
        self.assertEqual(resp2.json()["status"], "INVESTIGATING")

    def test_07_no_fabricated_data(self):
        """Ensure all fields correspond strictly to database records."""
        now = datetime.now(timezone.utc)
        unique_desc = f"Unique description for audit check {uuid.uuid4()}"
        inc = IncidentModel(
            id=uuid.uuid4(),
            title="Audit Data Integrity Check",
            description=unique_desc,
            status=IncidentStatus.RESOLVED.value,
            severity="LOW",
            risk_score=12.5,
            created_at=now,
            updated_at=now,
        )
        self.db.add(inc)
        self.db.commit()

        resp = self.client.get(f"/api/v1/incidents/{inc.id}")
        self.assertEqual(resp.status_code, 200)
        data = resp.json()
        self.assertEqual(data["description"], unique_desc)
        self.assertEqual(data["status"], "RESOLVED")
        self.assertEqual(data["severity"], "LOW")
        self.assertEqual(data["risk_score"], 12.5)

    def test_08_frontend_investigation_contract_and_m8_preservation(self):
        """Verify frontend files contain M10 investigation view and preserve M8 overview."""
        frontend_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "frontend"))
        self.assertTrue(os.path.isdir(frontend_dir), f"Frontend directory not found at {frontend_dir}")

        index_html_path = os.path.join(frontend_dir, "index.html")
        api_js_path = os.path.join(frontend_dir, "js", "api.js")
        dash_js_path = os.path.join(frontend_dir, "js", "dashboard.js")
        dash_css_path = os.path.join(frontend_dir, "css", "dashboard.css")

        # 1. index.html checks
        with open(index_html_path, "r", encoding="utf-8") as f:
            html = f.read()

        # M10 Investigation elements
        self.assertIn('id="tab-investigation"', html)
        self.assertIn('id="view-investigation"', html)
        self.assertIn('id="investigation-content"', html)
        self.assertIn('id="btn-inv-back-overview"', html)
        self.assertIn('id="btn-inv-back-feed"', html)
        self.assertIn('id="btn-inv-refresh"', html)

        # M8 Overview preserved elements
        self.assertIn('id="tab-overview"', html)
        self.assertIn('id="view-overview"', html)
        self.assertIn('id="kpi-total-alerts"', html)
        self.assertIn('id="kpi-critical-threats"', html)
        self.assertIn('id="kpi-active-incidents"', html)
        self.assertIn('id="kpi-average-risk"', html)
        self.assertIn('id="incidents-container"', html)
        self.assertIn('id="alerts-container"', html)

        # M9 Feed preserved elements
        self.assertIn('id="tab-feed"', html)
        self.assertIn('id="view-feed"', html)
        self.assertIn('id="feed-table-container"', html)

        # 2. api.js checks
        with open(api_js_path, "r", encoding="utf-8") as f:
            api_js = f.read()
        self.assertIn("async getIncident(", api_js)
        self.assertIn("/api/v1/incidents/", api_js)
        self.assertIn("getDashboardSummary()", api_js)
        self.assertIn("getAlerts(", api_js)

        # 3. dashboard.js checks
        with open(dash_js_path, "r", encoding="utf-8") as f:
            dash_js = f.read()
        self.assertIn("openIncidentInvestigation(", dash_js)
        self.assertIn("loadIncidentData(", dash_js)
        self.assertIn("renderInvestigation(", dash_js)
        self.assertIn("#incident/", dash_js)
        self.assertIn("btn-investigate", dash_js)
        self.assertIn("timeline-event", dash_js)
        self.assertIn("Incident not found.", dash_js)
        self.assertIn("Unable to load incident.", dash_js)

        # 4. dashboard.css checks
        with open(dash_css_path, "r", encoding="utf-8") as f:
            css = f.read()
        self.assertIn(".inv-nav-bar", css)
        self.assertIn(".inv-timeline", css)
        self.assertIn(".timeline-marker", css)
        self.assertIn(".btn-investigate", css)
        self.assertIn(".incident-title-link", css)


if __name__ == "__main__":
    unittest.main()

