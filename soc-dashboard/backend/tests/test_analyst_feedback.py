"""
tests/test_analyst_feedback.py
------------------------------
Milestone 11 — Analyst Feedback & Audit Trail Tests

Comprehensive test suite using Python's built-in `unittest` framework:
1. Add persistent analyst comment to an incident.
2. Retrieve comments in chronological order.
3. Reject empty or whitespace-only comments and analyst names.
4. Set valid verdict (TRUE_POSITIVE, FALSE_POSITIVE, BENIGN, UNDETERMINED).
5. Reject invalid verdict values.
6. Assign incident to an analyst.
7. Reassign incident to another analyst.
8. Retrieve chronological audit history.
9. Adding comment creates real COMMENT_ADDED audit event.
10. Setting verdict creates real VERDICT_CHANGED audit event.
11. Assignment creates real INCIDENT_ASSIGNED and INCIDENT_REASSIGNED audit events.
12. Nonexistent incident and malformed UUIDs return appropriate HTTP errors (404 / 400).
13. Audit records contain actual real timestamps.
14. Previous comments are not overwritten (persistence verification).
15. Full investigation endpoint (GET /api/v1/incidents/{id}) returns comments, verdict, assignment, and audit trail.
16. Frontend integration contracts for M11.

Run from backend directory:
    .\\venv\\Scripts\\python -m unittest tests/test_analyst_feedback.py
"""

from datetime import datetime, timezone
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
from models.incident import (
    IncidentModel,
    IncidentStatus,
    IncidentVerdict,
    IncidentCreate,
)
from services.incident_manager import (
    create_incident,
    add_incident_comment,
    list_incident_comments,
    set_incident_verdict,
    assign_incident,
    list_incident_audit_events,
)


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


class TestAnalystFeedbackAndAuditTrail(unittest.TestCase):
    """Test suite for Milestone 11 Analyst Feedback and Audit Trail."""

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

        # Create a standard base incident for testing
        self.test_incident = create_incident(
            IncidentCreate(
                title="Lateral Movement Detected on Finance Server",
                description="Suspicious SMB traffic and remote process execution.",
                severity="HIGH",
                risk_score=72.0,
                status=IncidentStatus.OPEN,
            ),
            self.db,
        )

    def tearDown(self):
        app.dependency_overrides.clear()
        self.db.close()
        Base.metadata.drop_all(bind=self.engine)

    def test_01_add_comment_to_incident(self):
        """Analyst can add a persistent comment to an existing incident."""
        inc_id = str(self.test_incident.id)
        resp = self.client.post(
            f"/api/v1/incidents/{inc_id}/comments",
            json={
                "analyst_name": "Analyst Alice",
                "comment": "Confirmed anomalous SMB connection from workstation 10.0.0.15.",
            },
        )
        self.assertEqual(resp.status_code, 201)
        data = resp.json()
        self.assertEqual(data["incident_id"], inc_id)
        self.assertEqual(data["analyst_name"], "Analyst Alice")
        self.assertEqual(data["comment"], "Confirmed anomalous SMB connection from workstation 10.0.0.15.")
        self.assertIsNotNone(data["comment_id"])
        self.assertIsNotNone(data["created_at"])

    def test_02_retrieve_comments(self):
        """Retrieve all comments belonging to an incident in chronological order."""
        inc_id = str(self.test_incident.id)
        # Add 2 comments
        self.client.post(
            f"/api/v1/incidents/{inc_id}/comments",
            json={"analyst_name": "Analyst Alice", "comment": "First observation."},
        )
        self.client.post(
            f"/api/v1/incidents/{inc_id}/comments",
            json={"analyst_name": "Analyst Bob", "comment": "Second observation."},
        )

        resp = self.client.get(f"/api/v1/incidents/{inc_id}/comments")
        self.assertEqual(resp.status_code, 200)
        comments = resp.json()
        self.assertEqual(len(comments), 2)
        self.assertEqual(comments[0]["comment"], "First observation.")
        self.assertEqual(comments[1]["comment"], "Second observation.")
        self.assertEqual(comments[0]["analyst_name"], "Analyst Alice")
        self.assertEqual(comments[1]["analyst_name"], "Analyst Bob")

    def test_03_reject_empty_or_whitespace_comment(self):
        """Empty or whitespace-only comments and analyst names must be rejected."""
        inc_id = str(self.test_incident.id)

        # Empty comment
        resp1 = self.client.post(
            f"/api/v1/incidents/{inc_id}/comments",
            json={"analyst_name": "Analyst Alice", "comment": "   "},
        )
        self.assertEqual(resp1.status_code, 422)

        # Empty analyst name
        resp2 = self.client.post(
            f"/api/v1/incidents/{inc_id}/comments",
            json={"analyst_name": "", "comment": "Valid finding text."},
        )
        self.assertEqual(resp2.status_code, 422)

        # Missing comment field
        resp3 = self.client.post(
            f"/api/v1/incidents/{inc_id}/comments",
            json={"analyst_name": "Analyst Alice"},
        )
        self.assertEqual(resp3.status_code, 422)

    def test_04_set_valid_verdict(self):
        """Set valid investigation verdicts from the controlled enum."""
        inc_id = str(self.test_incident.id)

        for verdict in ["TRUE_POSITIVE", "FALSE_POSITIVE", "BENIGN", "UNDETERMINED"]:
            resp = self.client.patch(
                f"/api/v1/incidents/{inc_id}/verdict",
                json={"analyst_name": "Lead Analyst", "verdict": verdict},
            )
            self.assertEqual(resp.status_code, 200)
            data = resp.json()
            self.assertEqual(data["verdict"], verdict)

    def test_05_reject_invalid_verdict(self):
        """Invalid or uncontrolled verdict values must be rejected."""
        inc_id = str(self.test_incident.id)
        resp = self.client.patch(
            f"/api/v1/incidents/{inc_id}/verdict",
            json={"analyst_name": "Lead Analyst", "verdict": "DEFINITELY_HACKED"},
        )
        self.assertEqual(resp.status_code, 422)

    def test_06_assign_incident(self):
        """Assign incident to an analyst."""
        inc_id = str(self.test_incident.id)
        resp = self.client.patch(
            f"/api/v1/incidents/{inc_id}/assignment",
            json={"analyst_name": "Supervisor Carol", "assigned_to": "Analyst Bob"},
        )
        self.assertEqual(resp.status_code, 200)
        data = resp.json()
        self.assertEqual(data["assigned_to"], "Analyst Bob")

    def test_07_reassign_incident(self):
        """Reassign an already assigned incident to another analyst."""
        inc_id = str(self.test_incident.id)
        # First assignment
        self.client.patch(
            f"/api/v1/incidents/{inc_id}/assignment",
            json={"analyst_name": "Supervisor Carol", "assigned_to": "Analyst Bob"},
        )
        # Reassignment
        resp = self.client.patch(
            f"/api/v1/incidents/{inc_id}/assignment",
            json={"analyst_name": "Supervisor Carol", "assigned_to": "Analyst Dave"},
        )
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(resp.json()["assigned_to"], "Analyst Dave")

    def test_08_retrieve_audit_history(self):
        """Retrieve complete audit history for an incident."""
        inc_id = str(self.test_incident.id)
        resp = self.client.get(f"/api/v1/incidents/{inc_id}/audit")
        self.assertEqual(resp.status_code, 200)
        events = resp.json()
        # Incident creation already logged INCIDENT_CREATED
        self.assertGreaterEqual(len(events), 1)
        self.assertEqual(events[0]["action"], "INCIDENT_CREATED")

    def test_09_comment_creates_audit_event(self):
        """Adding a comment generates a COMMENT_ADDED audit record."""
        inc_id = str(self.test_incident.id)
        self.client.post(
            f"/api/v1/incidents/{inc_id}/comments",
            json={"analyst_name": "Analyst Alice", "comment": "Found beacon payload."},
        )
        resp = self.client.get(f"/api/v1/incidents/{inc_id}/audit")
        events = resp.json()
        actions = [e["action"] for e in events]
        self.assertIn("COMMENT_ADDED", actions)

        comment_event = next(e for e in events if e["action"] == "COMMENT_ADDED")
        self.assertEqual(comment_event["analyst_name"], "Analyst Alice")
        self.assertIn("Found beacon payload", comment_event["details"])

    def test_10_verdict_change_creates_audit_event(self):
        """Setting or updating verdict generates a VERDICT_CHANGED audit record."""
        inc_id = str(self.test_incident.id)
        self.client.patch(
            f"/api/v1/incidents/{inc_id}/verdict",
            json={"analyst_name": "Lead Analyst", "verdict": "TRUE_POSITIVE"},
        )
        resp = self.client.get(f"/api/v1/incidents/{inc_id}/audit")
        events = resp.json()
        verdict_events = [e for e in events if e["action"] == "VERDICT_CHANGED"]
        self.assertEqual(len(verdict_events), 1)
        self.assertEqual(verdict_events[0]["analyst_name"], "Lead Analyst")
        self.assertIn("TRUE_POSITIVE", verdict_events[0]["details"])

    def test_11_assignment_creates_audit_events(self):
        """Assignment creates INCIDENT_ASSIGNED and reassignment creates INCIDENT_REASSIGNED."""
        inc_id = str(self.test_incident.id)

        # First assign
        self.client.patch(
            f"/api/v1/incidents/{inc_id}/assignment",
            json={"analyst_name": "Supervisor Carol", "assigned_to": "Analyst Bob"},
        )
        # Then reassign
        self.client.patch(
            f"/api/v1/incidents/{inc_id}/assignment",
            json={"analyst_name": "Supervisor Carol", "assigned_to": "Analyst Dave"},
        )

        resp = self.client.get(f"/api/v1/incidents/{inc_id}/audit")
        events = resp.json()
        actions = [e["action"] for e in events]
        self.assertIn("INCIDENT_ASSIGNED", actions)
        self.assertIn("INCIDENT_REASSIGNED", actions)

        reassigned_event = next(e for e in events if e["action"] == "INCIDENT_REASSIGNED")
        self.assertIn("Analyst Bob", reassigned_event["details"])
        self.assertIn("Analyst Dave", reassigned_event["details"])

    def test_12_nonexistent_incident_error_handling(self):
        """Appropriate HTTP error responses for nonexistent incidents or malformed UUIDs."""
        fake_id = str(uuid.uuid4())

        # Nonexistent incident returns 404
        r1 = self.client.post(f"/api/v1/incidents/{fake_id}/comments", json={"analyst_name": "A", "comment": "Note"})
        self.assertEqual(r1.status_code, 404)

        r2 = self.client.patch(f"/api/v1/incidents/{fake_id}/verdict", json={"analyst_name": "A", "verdict": "BENIGN"})
        self.assertEqual(r2.status_code, 404)

        r3 = self.client.patch(f"/api/v1/incidents/{fake_id}/assignment", json={"analyst_name": "A", "assigned_to": "B"})
        self.assertEqual(r3.status_code, 404)

        r4 = self.client.get(f"/api/v1/incidents/{fake_id}/comments")
        self.assertEqual(r4.status_code, 404)

        r5 = self.client.get(f"/api/v1/incidents/{fake_id}/audit")
        self.assertEqual(r5.status_code, 404)

        # Malformed UUID returns 400
        r6 = self.client.post("/api/v1/incidents/invalid-uuid/comments", json={"analyst_name": "A", "comment": "Note"})
        self.assertEqual(r6.status_code, 400)

        r7 = self.client.patch("/api/v1/incidents/invalid-uuid/verdict", json={"analyst_name": "A", "verdict": "BENIGN"})
        self.assertEqual(r7.status_code, 400)

        r8 = self.client.patch("/api/v1/incidents/invalid-uuid/assignment", json={"analyst_name": "A", "assigned_to": "B"})
        self.assertEqual(r8.status_code, 400)

    def test_13_audit_records_contain_actual_timestamps(self):
        """Audit events record actual, real UTC timestamps upon operation execution."""
        inc_id = str(self.test_incident.id)
        now = datetime.now(timezone.utc)

        self.client.post(
            f"/api/v1/incidents/{inc_id}/comments",
            json={"analyst_name": "Analyst Alice", "comment": "Checking timestamp accuracy."},
        )

        resp = self.client.get(f"/api/v1/incidents/{inc_id}/audit")
        events = resp.json()
        self.assertTrue(len(events) >= 2)
        for ev in events:
            ts_str = ev["created_at"]
            # Validate parsing timestamp
            dt = datetime.fromisoformat(ts_str.replace("Z", "+00:00"))
            if dt.tzinfo is None:
                dt = dt.replace(tzinfo=timezone.utc)
            diff_seconds = abs((dt - now).total_seconds())
            self.assertLess(diff_seconds, 60.0)

    def test_14_old_comments_not_overwritten(self):
        """Multiple comments on the same incident are preserved without overwriting."""
        inc_id = str(self.test_incident.id)

        self.client.post(f"/api/v1/incidents/{inc_id}/comments", json={"analyst_name": "Alice", "comment": "Note 1"})
        self.client.post(f"/api/v1/incidents/{inc_id}/comments", json={"analyst_name": "Bob", "comment": "Note 2"})
        self.client.post(f"/api/v1/incidents/{inc_id}/comments", json={"analyst_name": "Charlie", "comment": "Note 3"})

        resp = self.client.get(f"/api/v1/incidents/{inc_id}/comments")
        comments = resp.json()
        self.assertEqual(len(comments), 3)
        self.assertEqual([c["comment"] for c in comments], ["Note 1", "Note 2", "Note 3"])

    def test_15_investigation_endpoint_returns_m11_data(self):
        """GET /api/v1/incidents/{id} returns verdict, assignment, comments, and audit trail."""
        inc_id = str(self.test_incident.id)

        # Set verdict, assignment, comment
        self.client.patch(
            f"/api/v1/incidents/{inc_id}/verdict",
            json={"analyst_name": "Supervisor", "verdict": "TRUE_POSITIVE"},
        )
        self.client.patch(
            f"/api/v1/incidents/{inc_id}/assignment",
            json={"analyst_name": "Supervisor", "assigned_to": "Analyst Alice"},
        )
        self.client.post(
            f"/api/v1/incidents/{inc_id}/comments",
            json={"analyst_name": "Analyst Alice", "comment": "Escalated to containment."},
        )

        resp = self.client.get(f"/api/v1/incidents/{inc_id}")
        self.assertEqual(resp.status_code, 200)
        data = resp.json()

        self.assertEqual(data["verdict"], "TRUE_POSITIVE")
        self.assertEqual(data["assigned_to"], "Analyst Alice")
        self.assertEqual(len(data["comments"]), 1)
        self.assertEqual(data["comments"][0]["comment"], "Escalated to containment.")
        self.assertGreaterEqual(len(data["audit_trail"]), 3)

    def test_16_frontend_contract_and_m11_integration(self):
        """Verify frontend files contain M11 client methods, CSS classes, and dashboard rendering."""
        frontend_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "frontend"))

        api_js_path = os.path.join(frontend_dir, "js", "api.js")
        dash_js_path = os.path.join(frontend_dir, "js", "dashboard.js")
        dash_css_path = os.path.join(frontend_dir, "css", "dashboard.css")

        # api.js checks
        with open(api_js_path, "r", encoding="utf-8") as f:
            api_content = f.read()
        self.assertIn("addComment(", api_content)
        self.assertIn("getComments(", api_content)
        self.assertIn("setVerdict(", api_content)
        self.assertIn("assignIncident(", api_content)
        self.assertIn("getAuditHistory(", api_content)

        # dashboard.js checks
        with open(dash_js_path, "r", encoding="utf-8") as f:
            dash_content = f.read()
        self.assertIn("btn-submit-assignment", dash_content)
        self.assertIn("btn-submit-verdict", dash_content)
        self.assertIn("btn-submit-comment", dash_content)
        self.assertIn("Incident Audit History", dash_content)
        self.assertIn("Analyst Notes & Findings", dash_content)

        # dashboard.css checks
        with open(dash_css_path, "r", encoding="utf-8") as f:
            css_content = f.read()
        self.assertIn(".inv-action-grid", css_content)
        self.assertIn(".action-card", css_content)
        self.assertIn(".badge-verdict-true_positive", css_content)
        self.assertIn(".badge-audit-comment_added", css_content)
        self.assertIn(".comment-card", css_content)


if __name__ == "__main__":
    unittest.main()
