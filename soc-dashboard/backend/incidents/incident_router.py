"""
incidents/incident_router.py
----------------------------
FastAPI router for Incident Management endpoints.

Routes:
  POST  /api/v1/incidents/                  — Create a new security incident
  GET   /api/v1/incidents/                  — List incidents (with optional status filter)
  GET   /api/v1/incidents/{incident_id}     — Retrieve single incident with associated alerts
  PATCH /api/v1/incidents/{incident_id}/status — Update incident lifecycle status
  POST  /api/v1/incidents/{incident_id}/alerts — Link alerts to an existing incident
"""

from typing import Optional
import uuid

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from database.db import get_db
from models.alert import AlertResponse
from models.incident import (
    IncidentCreate,
    IncidentResponse,
    IncidentStatus,
    IncidentVerdict,
    IncidentUpdate,
    IncidentModel,
    CommentCreate,
    CommentResponse,
    VerdictUpdate,
    AssignmentUpdate,
    AuditEventResponse,
)
from services.incident_manager import (
    create_incident,
    get_incident,
    list_incidents,
    update_incident_status,
    add_alerts_to_incident,
    add_incident_comment,
    list_incident_comments,
    set_incident_verdict,
    assign_incident,
    list_incident_audit_events,
)
from services.risk_scorer import calculate_risk_score

router = APIRouter(prefix="/api/v1/incidents", tags=["Incident Management"])


def _serialize_incident(inc: IncidentModel) -> IncidentResponse:
    """Helper to convert IncidentModel to IncidentResponse including alerts, feedback, and audit trail."""
    alerts_data = [
        AlertResponse(
            alert_id=a.id,
            timestamp=a.timestamp,
            source_ip=a.source_ip,
            destination_ip=a.destination_ip,
            source_port=a.source_port,
            destination_port=a.destination_port,
            protocol=a.protocol,
            attack_type=a.attack_type,
            confidence=a.confidence,
            severity=a.severity,
            description=a.description,
            status=a.status,
            incident_id=a.incident_id,
            risk_score=calculate_risk_score(a, severity=a.severity).risk_score,
        )
        for a in (inc.alerts or [])
    ]

    comments_data = [
        CommentResponse(
            comment_id=c.id,
            incident_id=c.incident_id,
            analyst_name=c.analyst_name,
            comment=c.comment,
            created_at=c.created_at,
        )
        for c in sorted(inc.comments or [], key=lambda x: x.created_at)
    ]

    audit_data = [
        AuditEventResponse(
            event_id=a.id,
            incident_id=a.incident_id,
            analyst_name=a.analyst_name,
            action=a.action,
            details=a.details,
            created_at=a.created_at,
        )
        for a in sorted(inc.audit_logs or [], key=lambda x: x.created_at)
    ]

    return IncidentResponse(
        incident_id=inc.id,
        title=inc.title,
        description=inc.description,
        status=inc.status,
        severity=inc.severity,
        risk_score=inc.risk_score,
        created_at=inc.created_at,
        updated_at=inc.updated_at,
        alert_count=len(alerts_data),
        alerts=alerts_data,
        verdict=inc.verdict,
        assigned_to=inc.assigned_to,
        comments=comments_data,
        audit_trail=audit_data,
    )


@router.post(
    "/",
    response_model=IncidentResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Create a new security incident",
    description="Creates a persistent incident record and optionally links specified alert UUIDs.",
)
def create_incident_endpoint(
    payload: IncidentCreate,
    db: Session = Depends(get_db),
):
    inc = create_incident(payload, db)
    return _serialize_incident(inc)


@router.get(
    "/",
    response_model=list[IncidentResponse],
    summary="List all security incidents",
    description="Retrieve a paginated list of incidents, optionally filtered by status (OPEN, INVESTIGATING, RESOLVED).",
)
def list_incidents_endpoint(
    status_filter: Optional[IncidentStatus] = Query(None, alias="status", description="Filter by status"),
    skip: int = Query(0, ge=0, description="Pagination skip offset"),
    limit: int = Query(100, ge=1, le=500, description="Pagination limit"),
    db: Session = Depends(get_db),
):
    status_val = status_filter.value if status_filter else None
    incidents = list_incidents(db, status=status_val, skip=skip, limit=limit)
    return [_serialize_incident(i) for i in incidents]


@router.get(
    "/{incident_id}",
    response_model=IncidentResponse,
    summary="Get single incident details",
    description="Fetch full details for an incident including all correlated alerts, comments, and audit trail.",
)
def get_incident_endpoint(
    incident_id: str,
    db: Session = Depends(get_db),
):
    try:
        uid = uuid.UUID(incident_id)
    except ValueError:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid incident_id format. Must be a valid UUID.",
        )

    inc = get_incident(uid, db)
    if not inc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Incident with id '{incident_id}' not found.",
        )
    return _serialize_incident(inc)


@router.patch(
    "/{incident_id}/status",
    response_model=IncidentResponse,
    summary="Update incident lifecycle status",
    description="Update the lifecycle status of an incident (e.g. OPEN -> INVESTIGATING -> RESOLVED).",
)
def update_incident_status_endpoint(
    incident_id: str,
    payload: IncidentUpdate,
    db: Session = Depends(get_db),
):
    try:
        uid = uuid.UUID(incident_id)
    except ValueError:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid incident_id format. Must be a valid UUID.",
        )

    if not payload.status:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Status field is required for status update.",
        )

    try:
        inc = update_incident_status(
            incident_id=uid,
            new_status=payload.status,
            db=db,
            analyst_name=payload.analyst_name or "SOC Analyst",
        )
    except ValueError as err:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(err),
        )

    if not inc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Incident with id '{incident_id}' not found.",
        )
    return _serialize_incident(inc)


@router.post(
    "/{incident_id}/alerts",
    response_model=IncidentResponse,
    summary="Link alerts to an incident",
    description="Associate additional existing alert UUIDs with an ongoing incident.",
)
def attach_alerts_endpoint(
    incident_id: str,
    alert_ids: list[str],
    db: Session = Depends(get_db),
):
    try:
        uid = uuid.UUID(incident_id)
        alert_uids = [uuid.UUID(a) for a in alert_ids]
    except ValueError:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid UUID format in incident_id or alert_ids list.",
        )

    inc = add_alerts_to_incident(uid, alert_uids, db)
    if not inc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Incident with id '{incident_id}' not found.",
        )
    return _serialize_incident(inc)


# ===========================================================================
# MILESTONE 11 — ANALYST COMMENTS, VERDICT, ASSIGNMENT & AUDIT ENDPOINTS
# ===========================================================================

@router.post(
    "/{incident_id}/comments",
    response_model=CommentResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Add an analyst comment/note to an incident",
    description="Persists an analyst note or triage finding and creates a COMMENT_ADDED audit event.",
)
def add_comment_endpoint(
    incident_id: str,
    payload: CommentCreate,
    db: Session = Depends(get_db),
):
    try:
        uid = uuid.UUID(incident_id)
    except ValueError:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid incident_id format. Must be a valid UUID.",
        )

    try:
        comment_record = add_incident_comment(
            incident_id=uid,
            analyst_name=payload.analyst_name,
            comment=payload.comment,
            db=db,
        )
    except ValueError as err:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(err),
        )

    if not comment_record:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Incident with id '{incident_id}' not found.",
        )

    return CommentResponse(
        comment_id=comment_record.id,
        incident_id=comment_record.incident_id,
        analyst_name=comment_record.analyst_name,
        comment=comment_record.comment,
        created_at=comment_record.created_at,
    )


@router.get(
    "/{incident_id}/comments",
    response_model=list[CommentResponse],
    summary="Get analyst comments for an incident",
    description="Retrieves all analyst notes for an incident in chronological order.",
)
def list_comments_endpoint(
    incident_id: str,
    db: Session = Depends(get_db),
):
    try:
        uid = uuid.UUID(incident_id)
    except ValueError:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid incident_id format. Must be a valid UUID.",
        )

    inc = get_incident(uid, db)
    if not inc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Incident with id '{incident_id}' not found.",
        )

    comments = list_incident_comments(uid, db)
    return [
        CommentResponse(
            comment_id=c.id,
            incident_id=c.incident_id,
            analyst_name=c.analyst_name,
            comment=c.comment,
            created_at=c.created_at,
        )
        for c in comments
    ]


@router.patch(
    "/{incident_id}/verdict",
    response_model=IncidentResponse,
    summary="Set or update incident verdict",
    description="Records an analyst verdict (TRUE_POSITIVE, FALSE_POSITIVE, BENIGN, UNDETERMINED) and logs VERDICT_CHANGED.",
)
def set_verdict_endpoint(
    incident_id: str,
    payload: VerdictUpdate,
    db: Session = Depends(get_db),
):
    try:
        uid = uuid.UUID(incident_id)
    except ValueError:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid incident_id format. Must be a valid UUID.",
        )

    try:
        inc = set_incident_verdict(
            incident_id=uid,
            analyst_name=payload.analyst_name,
            verdict=payload.verdict,
            db=db,
        )
    except ValueError as err:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(err),
        )

    if not inc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Incident with id '{incident_id}' not found.",
        )

    return _serialize_incident(inc)


@router.patch(
    "/{incident_id}/assignment",
    response_model=IncidentResponse,
    summary="Assign or reassign an incident to an analyst",
    description="Assigns incident to an analyst and logs INCIDENT_ASSIGNED or INCIDENT_REASSIGNED audit event.",
)
def assign_incident_endpoint(
    incident_id: str,
    payload: AssignmentUpdate,
    db: Session = Depends(get_db),
):
    try:
        uid = uuid.UUID(incident_id)
    except ValueError:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid incident_id format. Must be a valid UUID.",
        )

    try:
        inc = assign_incident(
            incident_id=uid,
            analyst_name=payload.analyst_name,
            assigned_to=payload.assigned_to,
            db=db,
        )
    except ValueError as err:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(err),
        )

    if not inc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Incident with id '{incident_id}' not found.",
        )

    return _serialize_incident(inc)


@router.get(
    "/{incident_id}/audit",
    response_model=list[AuditEventResponse],
    summary="Get incident audit trail",
    description="Retrieves the chronological audit log of all operational events for the specified incident.",
)
def list_audit_trail_endpoint(
    incident_id: str,
    db: Session = Depends(get_db),
):
    try:
        uid = uuid.UUID(incident_id)
    except ValueError:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid incident_id format. Must be a valid UUID.",
        )

    inc = get_incident(uid, db)
    if not inc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Incident with id '{incident_id}' not found.",
        )

    audit_logs = list_incident_audit_events(uid, db)
    return [
        AuditEventResponse(
            event_id=a.id,
            incident_id=a.incident_id,
            analyst_name=a.analyst_name,
            action=a.action,
            details=a.details,
            created_at=a.created_at,
        )
        for a in audit_logs
    ]

