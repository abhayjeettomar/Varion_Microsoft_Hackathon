"""
system/system_router.py
-----------------------
Milestone 12 — System Health & Integration API Router

Exposes real-time system monitoring endpoints:
- GET /api/v1/system/health : Comprehensive health status across API, Database,
  Alert Ingestion, Incident Management, and Layer 2 Integration Boundary.
"""

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database.db import get_db
from models.system import SystemHealthResponse
from services.system_health_service import evaluate_system_health

router = APIRouter(prefix="/api/v1/system", tags=["System Health"])


@router.get(
    "/health",
    response_model=SystemHealthResponse,
    summary="Comprehensive system health & integration status",
    description=(
        "Returns the real-time operational status of all SOC subsystems including "
        "database connectivity, alert pipeline metrics, incident service status, "
        "and truthful Layer 2 ML integration readiness."
    ),
)
def get_system_health_endpoint(db: Session = Depends(get_db)):
    """
    Evaluate and return comprehensive system health and Layer 2 integration status.
    """
    return evaluate_system_health(db)
