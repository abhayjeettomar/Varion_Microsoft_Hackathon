"""
models/dashboard.py
-------------------
Milestone 8 — SOC Dashboard Data Models & Pydantic Schemas

Defines response structures for dashboard metrics, aggregated summaries,
severity distributions, incident lifecycles, and risk profiles.
All metrics are derived directly from actual database records (AlertModel and IncidentModel).
"""

from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field

from models.alert import AlertResponse
from models.incident import IncidentResponse


class AlertOverview(BaseModel):
    """Aggregated alert metrics for the SOC overview."""
    total: int = Field(default=0, description="Total number of alerts stored")
    critical: int = Field(default=0, description="Count of CRITICAL severity alerts")
    high: int = Field(default=0, description="Count of HIGH severity alerts")
    medium: int = Field(default=0, description="Count of MEDIUM severity alerts")
    low: int = Field(default=0, description="Count of LOW severity alerts")


class IncidentOverview(BaseModel):
    """Aggregated incident metrics for the SOC overview."""
    total: int = Field(default=0, description="Total number of incidents created")
    open: int = Field(default=0, description="Count of OPEN incidents")
    investigating: int = Field(default=0, description="Count of INVESTIGATING incidents")
    resolved: int = Field(default=0, description="Count of RESOLVED incidents")


class RiskDistribution(BaseModel):
    """Counts of entities falling into Milestone 5 risk score tiers."""
    critical: int = Field(default=0, description="Risk score >= 75.00")
    high: int = Field(default=0, description="50.00 <= Risk score < 75.00")
    medium: int = Field(default=0, description="25.00 <= Risk score < 50.00")
    low: int = Field(default=0, description="Risk score < 25.00")


class RiskOverview(BaseModel):
    """Risk summary metrics calculated using Milestone 5 explainable risk scores."""
    average_risk_score: float = Field(default=0.0, description="Mean risk score across incidents (0.0 - 100.0)")
    max_risk_score: float = Field(default=0.0, description="Highest risk score among current incidents")
    distribution: RiskDistribution = Field(default_factory=RiskDistribution)


class SeverityDistribution(BaseModel):
    """Breakdown of alerts and incidents by severity tier."""
    alerts: dict[str, int] = Field(
        default_factory=lambda: {"CRITICAL": 0, "HIGH": 0, "MEDIUM": 0, "LOW": 0}
    )
    incidents: dict[str, int] = Field(
        default_factory=lambda: {"CRITICAL": 0, "HIGH": 0, "MEDIUM": 0, "LOW": 0}
    )


class DashboardSummaryResponse(BaseModel):
    """
    Comprehensive, read-only dashboard summary response payload.
    Provides real-time high-level SOC statistics directly from actual database records.
    """
    alerts: AlertOverview
    incidents: IncidentOverview
    risk: RiskOverview
    severity_distribution: SeverityDistribution
    recent_alerts: list[AlertResponse] = Field(default_factory=list)
    recent_incidents: list[IncidentResponse] = Field(default_factory=list)
    system_status: str = Field(default="healthy", description="Backend health and database connection status")
    generated_at: datetime = Field(description="UTC timestamp when summary was generated")
