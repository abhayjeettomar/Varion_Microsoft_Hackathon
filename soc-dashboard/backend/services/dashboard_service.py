"""
services/dashboard_service.py
------------------------------
Milestone 8 — SOC Dashboard Aggregation Service

Computes real-time, read-only summary statistics and metric distributions
from actual database records (AlertModel and IncidentModel).

Maintains strict fidelity with:
- Milestone 4 severity categories (LOW, MEDIUM, HIGH, CRITICAL)
- Milestone 5 risk score formula and tiers (LOW <25, MEDIUM 25-49.99, HIGH 50-74.99, CRITICAL >=75)
- Milestone 7 incident lifecycle statuses (OPEN, INVESTIGATING, RESOLVED)
"""

from datetime import datetime, timezone
import uuid

from sqlalchemy import func
from sqlalchemy.orm import Session

from models.alert import AlertModel, AlertResponse
from models.dashboard import (
    AlertOverview,
    DashboardSummaryResponse,
    IncidentOverview,
    RiskDistribution,
    RiskOverview,
    SeverityDistribution,
)
from models.incident import IncidentModel, IncidentResponse, IncidentStatus
from services.risk_scorer import calculate_risk_score


def _serialize_incident(inc: IncidentModel) -> IncidentResponse:
    """Helper to convert IncidentModel to IncidentResponse including associated alerts."""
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
    )


def _serialize_alert(a: AlertModel) -> AlertResponse:
    """Helper to convert AlertModel to AlertResponse."""
    return AlertResponse(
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


def get_dashboard_summary(db: Session) -> DashboardSummaryResponse:
    """
    Generate the complete high-level SOC dashboard summary metrics.
    Executes efficient aggregation queries against the actual database.
    Handles empty database states gracefully with zeroed statistics.
    """
    # -----------------------------------------------------------------------
    # 1. ALERT OVERVIEW & SEVERITY DISTRIBUTION
    # -----------------------------------------------------------------------
    total_alerts = db.query(AlertModel).count()

    alert_sev_counts: dict[str, int] = {"CRITICAL": 0, "HIGH": 0, "MEDIUM": 0, "LOW": 0}
    if total_alerts > 0:
        raw_alert_sev = (
            db.query(AlertModel.severity, func.count(AlertModel.id))
            .group_by(AlertModel.severity)
            .all()
        )
        for sev, count in raw_alert_sev:
            key = str(sev).upper().strip() if sev else "LOW"
            if key in alert_sev_counts:
                alert_sev_counts[key] = count
            else:
                alert_sev_counts[key] = alert_sev_counts.get(key, 0) + count

    alert_overview = AlertOverview(
        total=total_alerts,
        critical=alert_sev_counts.get("CRITICAL", 0),
        high=alert_sev_counts.get("HIGH", 0),
        medium=alert_sev_counts.get("MEDIUM", 0),
        low=alert_sev_counts.get("LOW", 0),
    )

    # -----------------------------------------------------------------------
    # 2. INCIDENT OVERVIEW & STATUS COUNTS
    # -----------------------------------------------------------------------
    total_incidents = db.query(IncidentModel).count()

    inc_status_counts: dict[str, int] = {
        IncidentStatus.OPEN.value: 0,
        IncidentStatus.INVESTIGATING.value: 0,
        IncidentStatus.RESOLVED.value: 0,
    }
    inc_sev_counts: dict[str, int] = {"CRITICAL": 0, "HIGH": 0, "MEDIUM": 0, "LOW": 0}

    if total_incidents > 0:
        raw_inc_status = (
            db.query(IncidentModel.status, func.count(IncidentModel.id))
            .group_by(IncidentModel.status)
            .all()
        )
        for stat, count in raw_inc_status:
            key = str(stat).upper().strip() if stat else IncidentStatus.OPEN.value
            if key in inc_status_counts:
                inc_status_counts[key] = count

        raw_inc_sev = (
            db.query(IncidentModel.severity, func.count(IncidentModel.id))
            .group_by(IncidentModel.severity)
            .all()
        )
        for sev, count in raw_inc_sev:
            key = str(sev).upper().strip() if sev else "MEDIUM"
            if key in inc_sev_counts:
                inc_sev_counts[key] = count
            else:
                inc_sev_counts[key] = inc_sev_counts.get(key, 0) + count

    incident_overview = IncidentOverview(
        total=total_incidents,
        open=inc_status_counts.get(IncidentStatus.OPEN.value, 0),
        investigating=inc_status_counts.get(IncidentStatus.INVESTIGATING.value, 0),
        resolved=inc_status_counts.get(IncidentStatus.RESOLVED.value, 0),
    )

    # -----------------------------------------------------------------------
    # 3. RISK OVERVIEW (MILESTONE 5 FORMULA TIERS)
    # -----------------------------------------------------------------------
    risk_dist = RiskDistribution()
    avg_risk = 0.0
    max_risk = 0.0

    if total_incidents > 0:
        # Calculate risk stats based on existing incident risk scores
        inc_risks = [float(r[0]) for r in db.query(IncidentModel.risk_score).all() if r[0] is not None]
        if inc_risks:
            avg_risk = round(sum(inc_risks) / len(inc_risks), 2)
            max_risk = round(max(inc_risks), 2)
            for r in inc_risks:
                if r >= 75.0:
                    risk_dist.critical += 1
                elif r >= 50.0:
                    risk_dist.high += 1
                elif r >= 25.0:
                    risk_dist.medium += 1
                else:
                    risk_dist.low += 1
    elif total_alerts > 0:
        # If incidents haven't been created yet, calculate risk across active alerts
        alert_rows = db.query(AlertModel).all()
        alert_risks = []
        for a in alert_rows:
            res = calculate_risk_score(a, severity=a.severity)
            alert_risks.append(res.risk_score)
            if res.risk_level == "CRITICAL":
                risk_dist.critical += 1
            elif res.risk_level == "HIGH":
                risk_dist.high += 1
            elif res.risk_level == "MEDIUM":
                risk_dist.medium += 1
            else:
                risk_dist.low += 1

        if alert_risks:
            avg_risk = round(sum(alert_risks) / len(alert_risks), 2)
            max_risk = round(max(alert_risks), 2)

    risk_overview = RiskOverview(
        average_risk_score=avg_risk,
        max_risk_score=max_risk,
        distribution=risk_dist,
    )

    # -----------------------------------------------------------------------
    # 4. RECENT ACTIVITY (ALERTS & INCIDENTS)
    # -----------------------------------------------------------------------
    recent_db_alerts = (
        db.query(AlertModel)
        .order_by(AlertModel.timestamp.desc())
        .limit(5)
        .all()
    )
    recent_alerts = [_serialize_alert(a) for a in recent_db_alerts]

    recent_db_incidents = (
        db.query(IncidentModel)
        .order_by(IncidentModel.created_at.desc())
        .limit(5)
        .all()
    )
    recent_incidents = [_serialize_incident(i) for i in recent_db_incidents]

    severity_dist = SeverityDistribution(
        alerts=alert_sev_counts,
        incidents=inc_sev_counts,
    )

    return DashboardSummaryResponse(
        alerts=alert_overview,
        incidents=incident_overview,
        risk=risk_overview,
        severity_distribution=severity_dist,
        recent_alerts=recent_alerts,
        recent_incidents=recent_incidents,
        system_status="healthy",
        generated_at=datetime.now(timezone.utc),
    )
