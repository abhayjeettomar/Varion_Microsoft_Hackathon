"""
dashboard/dashboard_router.py
------------------------------
FastAPI router for Milestone 8 — SOC Dashboard Endpoints.

Provides read-only summary statistics and metric feeds for the SOC Dashboard frontend.

Routes:
  GET /api/v1/dashboard/summary  — Aggregated overview of alerts, incidents, severity & risk
"""

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from database.db import get_db
from models.dashboard import DashboardSummaryResponse
from services.dashboard_service import get_dashboard_summary

router = APIRouter(prefix="/api/v1/dashboard", tags=["SOC Dashboard"])


@router.get(
    "/summary",
    response_model=DashboardSummaryResponse,
    status_code=status.HTTP_200_OK,
    summary="Get SOC Dashboard Summary",
    description=(
        "Retrieves real-time aggregated metrics across alerts, incidents, "
        "severity distributions, and risk scores directly from the active database."
    ),
)
def get_summary_endpoint(db: Session = Depends(get_db)):
    """Return high-level SOC dashboard summary metrics."""
    return get_dashboard_summary(db)
