"""
models/system.py
----------------
Milestone 12 — System Health Models & Pydantic Schemas

Defines the structured schemas for reporting the real-time operational health
of all Person 3 SOC subsystems and the Layer 2 integration boundary.
"""

from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field


class ApiHealth(BaseModel):
    """Health information for the FastAPI application layer."""
    status: str = Field(default="ONLINE", description="Operational status of the API server")
    service: str = Field(default="SOC NIDS Dashboard API", description="Service identifier")
    version: str = Field(default="1.0.0", description="API version")
    milestone: str = Field(default="M12 - System Health & Integration Readiness", description="Current milestone")


class DatabaseHealth(BaseModel):
    """Real-time connectivity and status of the relational database."""
    status: str = Field(..., description="Connection status: CONNECTED or DISCONNECTED")
    engine: str = Field(..., description="Underlying database engine family (e.g. sqlite, postgresql)")
    connected: bool = Field(..., description="Boolean connection indicator")
    error: Optional[str] = Field(default=None, description="Connection error message if check failed")


class AlertPipelineHealth(BaseModel):
    """Operational status and measurable metrics for the alert ingestion pipeline."""
    status: str = Field(default="OPERATIONAL", description="Pipeline status: OPERATIONAL or DEGRADED")
    ingestion_endpoint: str = Field(default="/api/v1/alerts/ingest", description="Primary ingestion path")
    total_alerts: int = Field(default=0, description="Total verified alerts stored in database")
    latest_alert_timestamp: Optional[datetime] = Field(default=None, description="Timestamp of the newest stored alert")


class IncidentServiceHealth(BaseModel):
    """Operational status of the incident management and triage engine."""
    status: str = Field(default="OPERATIONAL", description="Incident service status")
    total_incidents: int = Field(default=0, description="Total security incidents created")
    active_incidents: int = Field(default=0, description="Count of open or investigating incidents")
    lifecycle_management: bool = Field(default=True, description="Indicates active lifecycle status transitions")


class Layer2IntegrationHealth(BaseModel):
    """Truthful integration status of Person 2's upstream ML Detection Layer."""
    status: str = Field(..., description="Integration status: NOT_CONFIGURED or PENDING_INTEGRATION")
    configured: bool = Field(default=False, description="Whether Layer 2 connection is configured")
    available: bool = Field(default=False, description="Whether Layer 2 service is currently reachable")
    message: str = Field(..., description="Human-readable explanation of integration readiness")
    boundary_ready: bool = Field(default=True, description="Indicates Person 3 boundary is prepared for contract")


class SystemHealthResponse(BaseModel):
    """
    Comprehensive, auditable system health payload returned by GET /api/v1/system/health.
    Derived strictly from real database queries and real component checks.
    """
    status: str = Field(..., description="Overall platform status: HEALTHY, DEGRADED, or UNHEALTHY")
    generated_at: datetime = Field(description="UTC timestamp when health check was evaluated")
    api: ApiHealth
    database: DatabaseHealth
    alert_pipeline: AlertPipelineHealth
    incident_service: IncidentServiceHealth
    layer2_integration: Layer2IntegrationHealth
