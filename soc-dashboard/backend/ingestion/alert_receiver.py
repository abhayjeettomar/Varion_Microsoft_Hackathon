"""
ingestion/alert_receiver.py
---------------------------
FastAPI router for the Alert Ingestion endpoint.

This is the "front door" of your SOC layer.
The ML/NIDS team (other team members) will POST their detected alerts to:

    POST /api/v1/alerts/ingest

Milestone 2: Validates incoming JSON against AlertCreate schema.
Milestone 3: Passes validated alert through normalization service.
Milestone 4: Classifies SOC severity using deterministic rule-based engine.

The API contract (URL, request shape, response shape) is unchanged.
"""

import uuid
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Query, Response, status
from sqlalchemy import or_
from sqlalchemy.orm import Session

from database.db import get_db
from models.alert import AlertCreate, AlertModel, AlertResponse
from services.alert_normalizer import normalize_alert       # Milestone 3
from services.severity_classifier import classify_severity  # Milestone 4
from services.risk_scorer import calculate_risk_score       # Milestone 5
from services.alert_correlator import (                     # Milestone 6
    ProcessedAlert,
    correlate_alerts,
)

# Create a router — think of this as a mini-app that handles /alerts/* routes
router = APIRouter(prefix="/api/v1/alerts", tags=["Alert Ingestion"])



@router.post(
    "/ingest",
    response_model=AlertResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Ingest a new security alert",
    description=(
        "Receives a security alert from the ML/NIDS detection component. "
        "Validates, normalizes, classifies severity, scores risk, and performs correlation, "
        "then stores it in the database and returns the processed record."
    ),
)
def ingest_alert(alert_data: AlertCreate, db: Session = Depends(get_db)):
    """
    Ingest a new security alert from the detection layer.

    Pipeline Flow:
    1. Milestone 2: Pydantic validation (enforced by FastAPI).
    2. Milestone 3: Alert normalization (IPs, timestamp UTC, float precision).
    3. Milestone 4: Rule-based severity classification (deterministic SOC tiers).
    4. Milestone 5: Explainable risk scoring (formula 0-100 & risk level).
    5. Milestone 6: Correlation & Deduplication.
    6. Database write & response return.
    """
    # --- Milestone 2: Pydantic validation is already done by FastAPI ---

    # --- Milestone 3: Normalize the validated alert ---
    db_id  = uuid.uuid4()
    normed = normalize_alert(validated=alert_data, alert_id=db_id)

    # --- Milestone 4: Deterministic Severity Classification ---
    classification = classify_severity(normed)

    # --- Milestone 5: Explainable Deterministic Risk Scoring ---
    risk_assessment = calculate_risk_score(normed, severity=classification.severity)

    # --- Milestone 6: Correlation & Deduplication ---
    processed_alert = ProcessedAlert(
        alert=normed,
        classification=classification,
        risk_assessment=risk_assessment,
    )
    _ = correlate_alerts([processed_alert])

    # Create the database record from the NORMALIZED and CLASSIFIED data
    db_alert = AlertModel(
        id               = normed.alert_id,
        timestamp        = normed.timestamp,
        source_ip        = normed.source_ip,
        destination_ip   = normed.destination_ip,
        source_port      = normed.source_port,
        destination_port = normed.destination_port,
        protocol         = normed.protocol,
        attack_type      = normed.attack_type,
        confidence       = normed.confidence,
        severity         = classification.severity,
        description      = normed.description,
        status           = normed.status,
    )

    try:
        db.add(db_alert)
        db.commit()
        db.refresh(db_alert)
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to save alert to database: {str(e)}"
        )

    return AlertResponse(
        alert_id         = db_alert.id,
        timestamp        = db_alert.timestamp,
        source_ip        = db_alert.source_ip,
        destination_ip   = db_alert.destination_ip,
        source_port      = db_alert.source_port,
        destination_port = db_alert.destination_port,
        protocol         = db_alert.protocol,
        attack_type      = db_alert.attack_type,
        confidence       = db_alert.confidence,
        severity         = db_alert.severity,
        description      = db_alert.description,
        status           = db_alert.status,
        incident_id      = db_alert.incident_id,
        risk_score       = risk_assessment.risk_score,
    )


@router.get(
    "/",
    response_model=list[AlertResponse],
    summary="List all alerts",
    description="Retrieve alerts stored in the database with filtering, search, sorting, and pagination.",
)
def list_alerts(
    skip: int = Query(0, ge=0, description="Records to skip for pagination"),
    limit: int = Query(100, ge=1, le=500, description="Maximum number of records to return"),
    severity: Optional[str] = Query(None, description="Filter by severity level (LOW, MEDIUM, HIGH, CRITICAL)"),
    status: Optional[str] = Query(None, description="Filter by alert status (NEW, ACKNOWLEDGED, INVESTIGATING, RESOLVED)"),
    attack_type: Optional[str] = Query(None, description="Filter by attack type"),
    has_incident: Optional[bool] = Query(None, description="Filter by whether alert is linked to an incident"),
    search: Optional[str] = Query(None, description="Search keyword across IPs, attack type, protocol, and description"),
    sort_by: str = Query("timestamp", description="Field to sort by: 'timestamp', 'severity', or 'confidence'"),
    sort_order: str = Query("desc", description="Sort order: 'desc' (newest first) or 'asc'"),
    response: Response = None,
    db: Session = Depends(get_db),
):
    """
    Return a paginated, filterable, and searchable list of alerts.
    Default ordering is newest alerts first (timestamp DESC).
    """
    query = db.query(AlertModel)

    # 1. Severity filter
    if severity:
        query = query.filter(AlertModel.severity == severity.strip().upper())

    # 2. Status filter
    if status:
        query = query.filter(AlertModel.status == status.strip().upper())

    # 3. Attack type filter (case-insensitive substring)
    if attack_type:
        query = query.filter(AlertModel.attack_type.ilike(f"%{attack_type.strip()}%"))

    # 4. Incident linkage filter
    if has_incident is not None:
        if has_incident:
            query = query.filter(AlertModel.incident_id.isnot(None))
        else:
            query = query.filter(AlertModel.incident_id.is_(None))

    # 5. Free-text search across relevant fields
    if search:
        term = f"%{search.strip()}%"
        query = query.filter(
            or_(
                AlertModel.source_ip.ilike(term),
                AlertModel.destination_ip.ilike(term),
                AlertModel.attack_type.ilike(term),
                AlertModel.protocol.ilike(term),
                AlertModel.description.ilike(term),
            )
        )

    # Populate total matching count header
    total_matches = query.count()
    if response is not None:
        response.headers["X-Total-Count"] = str(total_matches)

    # 6. Sorting
    if sort_by == "severity":
        sort_col = AlertModel.severity
    elif sort_by == "confidence":
        sort_col = AlertModel.confidence
    else:
        sort_col = AlertModel.timestamp

    if sort_order.lower() == "asc":
        query = query.order_by(sort_col.asc())
    else:
        query = query.order_by(sort_col.desc())

    # 7. Pagination
    alerts = query.offset(skip).limit(limit).all()

    return [
        AlertResponse(
            alert_id         = a.id,
            timestamp        = a.timestamp,
            source_ip        = a.source_ip,
            destination_ip   = a.destination_ip,
            source_port      = a.source_port,
            destination_port = a.destination_port,
            protocol         = a.protocol,
            attack_type      = a.attack_type,
            confidence       = a.confidence,
            severity         = a.severity,
            description      = a.description,
            status           = a.status,
            incident_id      = a.incident_id,
            risk_score       = calculate_risk_score(a, severity=a.severity).risk_score,
        )
        for a in alerts
    ]


@router.get(
    "/{alert_id}",
    response_model=AlertResponse,
    summary="Get a single alert by ID",
    description="Retrieve full details of one alert using its unique alert_id (UUID).",
)
def get_alert(alert_id: str, db: Session = Depends(get_db)):
    """Fetch a single alert by its UUID."""
    try:
        uid = uuid.UUID(alert_id)
    except ValueError:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid alert_id format. Must be a valid UUID."
        )

    alert = db.query(AlertModel).filter(AlertModel.id == uid).first()
    if not alert:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Alert with id '{alert_id}' not found."
        )

    return AlertResponse(
        alert_id         = alert.id,
        timestamp        = alert.timestamp,
        source_ip        = alert.source_ip,
        destination_ip   = alert.destination_ip,
        source_port      = alert.source_port,
        destination_port = alert.destination_port,
        protocol         = alert.protocol,
        attack_type      = alert.attack_type,
        confidence       = alert.confidence,
        severity         = alert.severity,
        description      = alert.description,
        status           = alert.status,
        incident_id      = alert.incident_id,
        risk_score       = calculate_risk_score(alert, severity=alert.severity).risk_score,
    )


@router.patch(
    "/{alert_id}/status",
    response_model=AlertResponse,
    summary="Update alert status",
    description="Update the lifecycle status of an alert (e.g. ACKNOWLEDGED, INVESTIGATING, RESOLVED).",
)
def update_alert_status_endpoint(
    alert_id: str,
    new_status: str = Query(..., alias="status"),
    db: Session = Depends(get_db)
):
    """Update lifecycle status of an alert."""
    try:
        uid = uuid.UUID(alert_id)
    except ValueError:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid alert_id format. Must be a valid UUID."
        )

    alert = db.query(AlertModel).filter(AlertModel.id == uid).first()
    if not alert:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Alert with id '{alert_id}' not found."
        )

    normalized_status = new_status.strip().upper()
    valid_statuses = {"NEW", "ACKNOWLEDGED", "INVESTIGATING", "RESOLVED", "ESCALATED", "BENIGN_FLAGGED"}
    if normalized_status not in valid_statuses:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=f"Invalid status '{new_status}'. Must be one of {sorted(valid_statuses)}."
        )

    alert.status = normalized_status
    db.commit()
    db.refresh(alert)

    return AlertResponse(
        alert_id         = alert.id,
        timestamp        = alert.timestamp,
        source_ip        = alert.source_ip,
        destination_ip   = alert.destination_ip,
        source_port      = alert.source_port,
        destination_port = alert.destination_port,
        protocol         = alert.protocol,
        attack_type      = alert.attack_type,
        confidence       = alert.confidence,
        severity         = alert.severity,
        description      = alert.description,
        status           = alert.status,
        incident_id      = alert.incident_id,
        risk_score       = calculate_risk_score(alert, severity=alert.severity).risk_score,
    )

