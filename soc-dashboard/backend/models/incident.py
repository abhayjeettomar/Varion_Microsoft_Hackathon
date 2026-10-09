"""
models/incident.py
------------------
Milestone 7 — Incident Data Model & Schemas

Defines the Incident data model and schemas for the SOC layer.

An Incident represents a logical security incident created from one or more
correlated security alerts (Milestone 6 CorrelatedAlertGroup).

Lifecycle Status:
  - OPEN          : New incident awaiting investigation
  - INVESTIGATING : SOC analyst actively reviewing the incident
  - RESOLVED      : Incident resolved, mitigated, or confirmed closed
"""

from datetime import datetime, timezone
from enum import Enum
from typing import Optional
import uuid

from pydantic import BaseModel, Field, field_validator
from sqlalchemy import Column, DateTime, Float, ForeignKey, Integer, String, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship

from database.db import Base
from models.alert import SeverityLevel, AlertResponse


# ---------------------------------------------------------------------------
# INCIDENT STATUS & VERDICT ENUMS
# ---------------------------------------------------------------------------

class IncidentStatus(str, Enum):
    """Lifecycle status of an incident inside the SOC."""
    OPEN          = "OPEN"
    INVESTIGATING = "INVESTIGATING"
    RESOLVED      = "RESOLVED"
    CLOSED        = "CLOSED"



class IncidentVerdict(str, Enum):
    """Analyst investigation verdict values (Milestone 11)."""
    TRUE_POSITIVE  = "TRUE_POSITIVE"
    FALSE_POSITIVE = "FALSE_POSITIVE"
    BENIGN         = "BENIGN"
    UNDETERMINED   = "UNDETERMINED"


# ---------------------------------------------------------------------------
# SQLALCHEMY INCIDENT DATABASE MODELS
# ---------------------------------------------------------------------------

class IncidentModel(Base):
    """
    SQLAlchemy ORM model — maps to the 'incidents' table.
    Represents a high-level security incident grouping correlated alerts.
    """

    __tablename__ = "incidents"

    id          = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    title       = Column(String(200), nullable=False)
    description = Column(Text, nullable=True)
    status      = Column(String(20), nullable=False, default=IncidentStatus.OPEN.value)
    severity    = Column(String(10), nullable=False, default="MEDIUM")
    risk_score  = Column(Float, nullable=False, default=0.0)
    verdict     = Column(String(30), nullable=True, default=None)
    assigned_to = Column(String(100), nullable=True, default=None)
    created_at  = Column(DateTime(timezone=True), nullable=False, default=lambda: datetime.now(timezone.utc))
    updated_at  = Column(DateTime(timezone=True), nullable=False, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    # 1-to-Many relationship: One Incident has Many Alerts
    alerts      = relationship("AlertModel", backref="incident", lazy="select")
    # 1-to-Many relationship: One Incident has Many Analyst Comments (M11)
    comments    = relationship("IncidentCommentModel", backref="incident", lazy="select", cascade="all, delete-orphan")
    # 1-to-Many relationship: One Incident has Many Audit Log Entries (M11)
    audit_logs  = relationship("AuditEventModel", backref="incident", lazy="select", cascade="all, delete-orphan")


class IncidentCommentModel(Base):
    """
    SQLAlchemy ORM model — maps to the 'incident_comments' table.
    Stores persistent analyst notes and investigation findings for an incident (Milestone 11).
    """

    __tablename__ = "incident_comments"

    id           = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    incident_id  = Column(UUID(as_uuid=True), ForeignKey("incidents.id", ondelete="CASCADE"), nullable=False)
    analyst_name = Column(String(100), nullable=False)
    comment      = Column(Text, nullable=False)
    created_at   = Column(DateTime(timezone=True), nullable=False, default=lambda: datetime.now(timezone.utc))


class AuditEventModel(Base):
    """
    SQLAlchemy ORM model — maps to the 'incident_audit_logs' table.
    Stores persistent, tamper-evident operational audit events for an incident (Milestone 11).
    """

    __tablename__ = "incident_audit_logs"

    id           = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    incident_id  = Column(UUID(as_uuid=True), ForeignKey("incidents.id", ondelete="CASCADE"), nullable=False)
    analyst_name = Column(String(100), nullable=False)
    action       = Column(String(50), nullable=False)
    details      = Column(Text, nullable=True)
    created_at   = Column(DateTime(timezone=True), nullable=False, default=lambda: datetime.now(timezone.utc))


# ---------------------------------------------------------------------------
# PYDANTIC SCHEMAS FOR API VALIDATION & SERIALIZATION
# ---------------------------------------------------------------------------

class IncidentCreate(BaseModel):
    """Schema for manually or automatically creating an incident."""

    title: str = Field(
        ...,
        min_length=3,
        max_length=200,
        description="Descriptive title of the security incident.",
        examples=["Distributed Denial of Service attack on Web Gateway"]
    )
    description: Optional[str] = Field(
        None,
        max_length=2000,
        description="Detailed description or correlation rationale.",
        examples=["Multiple high-rate UDP flood alerts targeting host 192.0.2.10."]
    )
    severity: SeverityLevel = Field(
        default=SeverityLevel.MEDIUM,
        description="Incident severity level: LOW, MEDIUM, HIGH, or CRITICAL."
    )
    risk_score: float = Field(
        default=0.0,
        ge=0.0,
        le=100.0,
        description="Numerical risk score in range 0.00 to 100.00."
    )
    status: IncidentStatus = Field(
        default=IncidentStatus.OPEN,
        description="Initial lifecycle status (defaults to OPEN)."
    )
    alert_ids: Optional[list[uuid.UUID]] = Field(
        default_factory=list,
        description="List of alert UUIDs to associate with this incident."
    )


class IncidentUpdate(BaseModel):
    """Schema for updating an incident (e.g. status transition or notes)."""

    status: Optional[IncidentStatus] = Field(
        None,
        description="Updated incident lifecycle status: OPEN, INVESTIGATING, or RESOLVED."
    )
    title: Optional[str] = Field(
        None,
        min_length=3,
        max_length=200,
        description="Updated incident title."
    )
    description: Optional[str] = Field(
        None,
        max_length=2000,
        description="Updated notes or investigation findings."
    )
    severity: Optional[SeverityLevel] = Field(
        None,
        description="Updated severity level."
    )
    verdict: Optional[IncidentVerdict] = Field(
        None,
        description="Updated investigation verdict."
    )
    assigned_to: Optional[str] = Field(
        None,
        description="Assigned analyst name."
    )
    analyst_name: Optional[str] = Field(
        "SOC Analyst",
        description="Name of the analyst making this update (for audit trail)."
    )


# ---------------------------------------------------------------------------
# MILESTONE 11 — ANALYST FEEDBACK & AUDIT SCHEMAS
# ---------------------------------------------------------------------------

class CommentCreate(BaseModel):
    """Schema for adding an analyst note/comment to an incident."""
    analyst_name: str = Field(
        ...,
        min_length=1,
        max_length=100,
        description="Name or handle of the SOC analyst adding the note.",
        examples=["Analyst Alice"]
    )
    comment: str = Field(
        ...,
        min_length=1,
        max_length=2000,
        description="Investigation finding, triage rationale, or analyst note.",
        examples=["Confirmed malicious C2 traffic payload originating from external scanning."]
    )

    @field_validator("analyst_name", "comment")
    @classmethod
    def validate_non_empty(cls, v: str) -> str:
        trimmed = v.strip()
        if not trimmed:
            raise ValueError("Field must not be empty or whitespace only.")
        return trimmed


class CommentResponse(BaseModel):
    """Schema for returning an analyst comment."""
    comment_id:   uuid.UUID
    incident_id:  uuid.UUID
    analyst_name: str
    comment:      str
    created_at:   datetime

    model_config = {"from_attributes": True}


class VerdictUpdate(BaseModel):
    """Schema for updating incident investigation verdict."""
    analyst_name: str = Field(
        ...,
        min_length=1,
        max_length=100,
        description="Name or handle of the SOC analyst recording the verdict."
    )
    verdict: IncidentVerdict = Field(
        ...,
        description="Analyst verdict: TRUE_POSITIVE, FALSE_POSITIVE, BENIGN, or UNDETERMINED."
    )

    @field_validator("analyst_name")
    @classmethod
    def validate_analyst_name(cls, v: str) -> str:
        trimmed = v.strip()
        if not trimmed:
            raise ValueError("Analyst name must not be empty.")
        return trimmed


class AssignmentUpdate(BaseModel):
    """Schema for assigning or reassigning an incident to an analyst."""
    analyst_name: str = Field(
        ...,
        min_length=1,
        max_length=100,
        description="Name of the analyst performing the assignment action."
    )
    assigned_to: str = Field(
        ...,
        min_length=1,
        max_length=100,
        description="Name of the analyst to whom the incident is assigned."
    )

    @field_validator("analyst_name", "assigned_to")
    @classmethod
    def validate_names(cls, v: str) -> str:
        trimmed = v.strip()
        if not trimmed:
            raise ValueError("Name must not be empty.")
        return trimmed


class AuditEventResponse(BaseModel):
    """Schema for returning an audit trail event."""
    event_id:     uuid.UUID
    incident_id:  uuid.UUID
    analyst_name: str
    action:       str
    details:      Optional[str] = None
    created_at:   datetime

    model_config = {"from_attributes": True}


class IncidentResponse(BaseModel):
    """Schema for returning an incident with associated alerts, feedback, and summary."""

    incident_id:  uuid.UUID
    title:        str
    description:  Optional[str] = None
    status:       str
    severity:     str
    risk_score:   float
    created_at:   datetime
    updated_at:   datetime
    alert_count:  int = 0
    alerts:       list[AlertResponse] = Field(default_factory=list)
    verdict:      Optional[str] = None
    assigned_to:  Optional[str] = None
    comments:     list[CommentResponse] = Field(default_factory=list)
    audit_trail:  list[AuditEventResponse] = Field(default_factory=list)

    model_config = {"from_attributes": True}
