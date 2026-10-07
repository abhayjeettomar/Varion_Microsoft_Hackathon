"""
services/incident_manager.py
----------------------------
Milestone 7 — Incident Management Service

Connects Milestone 6 correlated alert groups to persistent SOC incidents.

WHY INCIDENT MANAGEMENT IS CRITICAL IN A SOC:
---------------------------------------------
While individual security alerts represent isolated detection signals, security
analysts do not triage raw alerts one-by-one. Instead, SOC analysts manage
*incidents* — higher-level operational cases that encapsulate coordinated attack
campaigns, multi-stage intrusions, or high-volume floods.

This service provides:
1. Transforming M6 CorrelatedAlertGroup into persistent Incident records.
2. Associating underlying alerts with their parent Incident.
3. Managing the Incident lifecycle status (OPEN -> INVESTIGATING -> RESOLVED).
4. Querying and listing incidents for SOC dashboard views and reporting.

PIPELINE POSITION:
------------------
    Incoming Alert
          ↓
    M2 — Pydantic Validation (AlertCreate)
          ↓
    M3 — Alert Normalization (NormalizedAlert)
          ↓
    M4 — Severity Classification (SeverityClassificationResult)
          ↓
    M5 — Explainable Risk Scoring (RiskScoreResult)
          ↓
    M6 — Correlation & Deduplication (CorrelatedAlertGroup)
          ↓
    M7 — Incident Management (IncidentModel / IncidentResponse)
"""

from datetime import datetime, timezone
from typing import Any, Optional, Union
import uuid

from sqlalchemy.orm import Session

from models.alert import AlertModel
from models.incident import (
    IncidentModel,
    IncidentCreate,
    IncidentUpdate,
    IncidentResponse,
    IncidentStatus,
    IncidentVerdict,
    IncidentCommentModel,
    AuditEventModel,
)
from services.alert_correlator import CorrelatedAlertGroup, ProcessedAlert


# ---------------------------------------------------------------------------
# INCIDENT CREATION FROM CORRELATED ALERT GROUP
# ---------------------------------------------------------------------------

def create_incident_from_correlation_group(
    group: CorrelatedAlertGroup,
    db: Optional[Session] = None,
) -> IncidentModel:
    """
    Transform a Milestone 6 CorrelatedAlertGroup into a persistent SOC Incident.

    Derives:
    - title: Clear human-readable title based on attack type and target.
    - description: Correlation explanation from Milestone 6.
    - severity: Primary alert's classified severity (Milestone 4).
    - risk_score: Primary alert's calculated risk score (Milestone 5).
    - status: Initial lifecycle status (OPEN).
    - alerts: Links distinct alerts belonging to this group.
    """
    primary = group.primary_alert

    # Extract primary fields defensively
    if hasattr(primary, "attack_type"):
        attack = getattr(primary, "attack_type", "Security Activity")
        target = getattr(primary, "destination_ip", "network asset")
        severity_val = getattr(primary, "severity", "MEDIUM")
        risk_val = float(getattr(primary, "risk_score", 0.0))
    elif isinstance(primary, dict):
        attack = primary.get("attack_type", "Security Activity")
        target = primary.get("destination_ip", "network asset")
        severity_val = primary.get("severity", "MEDIUM")
        risk_val = float(primary.get("risk_score", 0.0))
    else:
        attack = "Security Activity"
        target = "network asset"
        severity_val = "MEDIUM"
        risk_val = 0.0

    # Build title
    if group.alert_count > 1:
        title = f"Incident: Coordinated {attack} campaign targeting {target}"
    else:
        title = f"Incident: {attack} detected on {target}"

    description = group.correlation_reason or f"Incident generated from correlated {attack} activity."

    incident = IncidentModel(
        id=uuid.uuid4(),
        title=title,
        description=description,
        status=IncidentStatus.OPEN.value,
        severity=str(severity_val).upper(),
        risk_score=round(risk_val, 2),
        created_at=datetime.now(timezone.utc),
        updated_at=datetime.now(timezone.utc),
    )

    if db is not None:
        db.add(incident)
        db.flush()  # assign ID without closing transaction

        # Link any existing database alerts that match alert IDs in the group
        for alert_obj in group.alerts:
            alert_id = getattr(alert_obj, "alert_id", None) or (alert_obj.get("alert_id") if isinstance(alert_obj, dict) else None)
            if alert_id:
                try:
                    uid = uuid.UUID(str(alert_id))
                    db_alert = db.query(AlertModel).filter(AlertModel.id == uid).first()
                    if db_alert:
                        db_alert.incident_id = incident.id
                except (ValueError, TypeError):
                    pass

        db.commit()
        db.refresh(incident)

    return incident


# ---------------------------------------------------------------------------
# DIRECT INCIDENT MANAGEMENT OPERATIONS
# ---------------------------------------------------------------------------

def record_audit_event(
    db: Session,
    incident_id: uuid.UUID,
    analyst_name: str,
    action: str,
    details: Optional[str] = None,
) -> AuditEventModel:
    """
    Record a persistent operational audit event for an incident (Milestone 11).
    """
    audit_entry = AuditEventModel(
        id=uuid.uuid4(),
        incident_id=incident_id,
        analyst_name=analyst_name.strip() if analyst_name else "SOC Analyst",
        action=action.strip().upper(),
        details=details,
        created_at=datetime.now(timezone.utc),
    )
    db.add(audit_entry)
    return audit_entry


def create_incident(payload: IncidentCreate, db: Session) -> IncidentModel:
    """
    Create a new incident in the database with optional associated alert IDs.
    Records an initial INCIDENT_CREATED audit event.
    """
    incident = IncidentModel(
        id=uuid.uuid4(),
        title=payload.title,
        description=payload.description,
        status=payload.status.value if hasattr(payload.status, "value") else str(payload.status),
        severity=payload.severity.value if hasattr(payload.severity, "value") else str(payload.severity),
        risk_score=round(payload.risk_score, 2),
        created_at=datetime.now(timezone.utc),
        updated_at=datetime.now(timezone.utc),
    )

    db.add(incident)
    db.flush()

    # Link alerts if alert_ids were supplied
    if payload.alert_ids:
        for aid in payload.alert_ids:
            db_alert = db.query(AlertModel).filter(AlertModel.id == aid).first()
            if db_alert:
                db_alert.incident_id = incident.id

    # Record initial audit event
    record_audit_event(
        db=db,
        incident_id=incident.id,
        analyst_name="System",
        action="INCIDENT_CREATED",
        details=f"Incident initialized: '{incident.title}' with severity {incident.severity}",
    )

    db.commit()
    db.refresh(incident)
    return incident


def get_incident(incident_id: uuid.UUID, db: Session) -> Optional[IncidentModel]:
    """Retrieve an incident by its UUID, including its associated alerts."""
    return db.query(IncidentModel).filter(IncidentModel.id == incident_id).first()


def list_incidents(
    db: Session,
    status: Optional[str] = None,
    skip: int = 0,
    limit: int = 100,
) -> list[IncidentModel]:
    """
    Retrieve a paginated list of incidents, optionally filtered by status.
    """
    query = db.query(IncidentModel)
    if status:
        query = query.filter(IncidentModel.status == status.strip().upper())
    return query.order_by(IncidentModel.created_at.desc()).offset(skip).limit(limit).all()


def update_incident_status(
    incident_id: uuid.UUID,
    new_status: Union[IncidentStatus, str],
    db: Session,
    analyst_name: str = "SOC Analyst",
) -> Optional[IncidentModel]:
    """
    Update the lifecycle status of an incident (OPEN -> INVESTIGATING -> RESOLVED).
    Records a STATUS_CHANGED audit event upon successful transition.
    """
    incident = get_incident(incident_id, db)
    if not incident:
        return None

    status_str = new_status.value if hasattr(new_status, "value") else str(new_status).strip().upper()

    # Validate against known lifecycle statuses
    valid_statuses = {s.value for s in IncidentStatus}
    if status_str not in valid_statuses:
        raise ValueError(f"Invalid incident status '{status_str}'. Allowed: {sorted(valid_statuses)}")

    old_status = incident.status
    incident.status = status_str
    incident.updated_at = datetime.now(timezone.utc)

    if old_status != status_str:
        record_audit_event(
            db=db,
            incident_id=incident.id,
            analyst_name=analyst_name or "SOC Analyst",
            action="STATUS_CHANGED",
            details=f"Lifecycle status transitioned from {old_status} to {status_str}",
        )

    db.commit()
    db.refresh(incident)
    return incident


def add_alerts_to_incident(
    incident_id: uuid.UUID,
    alert_ids: list[uuid.UUID],
    db: Session,
    analyst_name: str = "SOC Analyst",
) -> Optional[IncidentModel]:
    """
    Associate one or more alerts with an existing incident.
    Records an ALERT_ATTACHED audit event.
    """
    incident = get_incident(incident_id, db)
    if not incident:
        return None

    linked_count = 0
    for aid in alert_ids:
        db_alert = db.query(AlertModel).filter(AlertModel.id == aid).first()
        if db_alert:
            db_alert.incident_id = incident.id
            linked_count += 1

    incident.updated_at = datetime.now(timezone.utc)

    if linked_count > 0:
        record_audit_event(
            db=db,
            incident_id=incident.id,
            analyst_name=analyst_name or "SOC Analyst",
            action="ALERT_ATTACHED",
            details=f"Associated {linked_count} security alert(s) with incident",
        )

    db.commit()
    db.refresh(incident)
    return incident


# ---------------------------------------------------------------------------
# MILESTONE 11 — ANALYST FEEDBACK, VERDICT, & AUDIT TRAIL SERVICES
# ---------------------------------------------------------------------------

def add_incident_comment(
    incident_id: uuid.UUID,
    analyst_name: str,
    comment: str,
    db: Session,
) -> Optional[IncidentCommentModel]:
    """
    Add an analyst note/comment to an incident and record a COMMENT_ADDED audit event.
    """
    incident = get_incident(incident_id, db)
    if not incident:
        return None

    trimmed_comment = (comment or "").strip()
    if not trimmed_comment:
        raise ValueError("Comment must not be empty or whitespace only.")

    trimmed_analyst = (analyst_name or "").strip()
    if not trimmed_analyst:
        raise ValueError("Analyst name must not be empty.")

    comment_record = IncidentCommentModel(
        id=uuid.uuid4(),
        incident_id=incident.id,
        analyst_name=trimmed_analyst,
        comment=trimmed_comment,
        created_at=datetime.now(timezone.utc),
    )
    db.add(comment_record)

    short_summary = trimmed_comment if len(trimmed_comment) <= 60 else trimmed_comment[:57] + "..."
    record_audit_event(
        db=db,
        incident_id=incident.id,
        analyst_name=trimmed_analyst,
        action="COMMENT_ADDED",
        details=f"Added investigation note: {short_summary}",
    )

    incident.updated_at = datetime.now(timezone.utc)
    db.commit()
    db.refresh(comment_record)
    return comment_record


def list_incident_comments(
    incident_id: uuid.UUID,
    db: Session,
) -> list[IncidentCommentModel]:
    """Retrieve all analyst notes for an incident in chronological order."""
    return (
        db.query(IncidentCommentModel)
        .filter(IncidentCommentModel.incident_id == incident_id)
        .order_by(IncidentCommentModel.created_at.asc())
        .all()
    )


def set_incident_verdict(
    incident_id: uuid.UUID,
    analyst_name: str,
    verdict: Union[IncidentVerdict, str],
    db: Session,
) -> Optional[IncidentModel]:
    """
    Set or update the investigation verdict of an incident and record a VERDICT_CHANGED audit event.
    """
    incident = get_incident(incident_id, db)
    if not incident:
        return None

    verdict_str = verdict.value if hasattr(verdict, "value") else str(verdict).strip().upper()
    valid_verdicts = {v.value for v in IncidentVerdict}
    if verdict_str not in valid_verdicts:
        raise ValueError(f"Invalid verdict '{verdict_str}'. Allowed: {sorted(valid_verdicts)}")

    trimmed_analyst = (analyst_name or "").strip()
    if not trimmed_analyst:
        raise ValueError("Analyst name must not be empty.")

    old_verdict = incident.verdict
    incident.verdict = verdict_str
    incident.updated_at = datetime.now(timezone.utc)

    if old_verdict:
        details = f"Verdict updated from {old_verdict} to {verdict_str}"
    else:
        details = f"Verdict recorded as {verdict_str}"

    record_audit_event(
        db=db,
        incident_id=incident.id,
        analyst_name=trimmed_analyst,
        action="VERDICT_CHANGED",
        details=details,
    )

    db.commit()
    db.refresh(incident)
    return incident


def assign_incident(
    incident_id: uuid.UUID,
    analyst_name: str,
    assigned_to: str,
    db: Session,
) -> Optional[IncidentModel]:
    """
    Assign or reassign an incident to a SOC analyst and record an audit event.
    """
    incident = get_incident(incident_id, db)
    if not incident:
        return None

    trimmed_assignee = (assigned_to or "").strip()
    if not trimmed_assignee:
        raise ValueError("Assigned analyst name must not be empty.")

    trimmed_analyst = (analyst_name or "").strip()
    if not trimmed_analyst:
        raise ValueError("Analyst name must not be empty.")

    old_assignee = incident.assigned_to
    incident.assigned_to = trimmed_assignee
    incident.updated_at = datetime.now(timezone.utc)

    if not old_assignee:
        action = "INCIDENT_ASSIGNED"
        details = f"Incident assigned to {trimmed_assignee}"
    else:
        action = "INCIDENT_REASSIGNED"
        details = f"Incident reassigned from {old_assignee} to {trimmed_assignee}"

    record_audit_event(
        db=db,
        incident_id=incident.id,
        analyst_name=trimmed_analyst,
        action=action,
        details=details,
    )

    db.commit()
    db.refresh(incident)
    return incident


def list_incident_audit_events(
    incident_id: uuid.UUID,
    db: Session,
) -> list[AuditEventModel]:
    """Retrieve persistent audit trail for an incident in chronological order."""
    return (
        db.query(AuditEventModel)
        .filter(AuditEventModel.incident_id == incident_id)
        .order_by(AuditEventModel.created_at.asc())
        .all()
    )
