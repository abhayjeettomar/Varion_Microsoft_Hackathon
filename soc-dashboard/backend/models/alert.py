"""
models/alert.py
---------------
Defines the Alert data model for the SOC layer.

This file has TWO parts:
  1. AlertModel  — the SQLAlchemy model (tells the database how to store the alert)
  2. AlertSchema — the Pydantic schema (validates data coming in via the API)

Think of the schema as a "form" that every incoming alert MUST fill out correctly.
If a field is missing or has the wrong type, FastAPI will automatically reject it
and return a helpful error message — no extra code needed.
"""

import functools
import ipaddress
import uuid
from datetime import datetime, timezone
from enum import Enum
from typing import Optional

from pydantic import BaseModel, Field, field_validator
from sqlalchemy import Column, DateTime, Float, ForeignKey, Integer, String, Text
from sqlalchemy.dialects.postgresql import UUID

from database.db import Base

@functools.lru_cache(maxsize=16384)
def _is_valid_ip(addr: str) -> bool:
    try:
        ipaddress.ip_address(addr)
        return True
    except ValueError:
        return False



# ---------------------------------------------------------------------------
# ENUMERATIONS
# These are the only values allowed for severity and status fields.
# Using enums prevents typos like "Hih" instead of "HIGH".
# ---------------------------------------------------------------------------

class SeverityLevel(str, Enum):
    """Severity levels for a security alert."""
    LOW      = "LOW"
    MEDIUM   = "MEDIUM"
    HIGH     = "HIGH"
    CRITICAL = "CRITICAL"


class AlertStatus(str, Enum):
    """Lifecycle status of an alert inside the SOC."""
    NEW           = "NEW"
    ACKNOWLEDGED  = "ACKNOWLEDGED"
    INVESTIGATING = "INVESTIGATING"
    RESOLVED      = "RESOLVED"


class Protocol(str, Enum):
    """Common network protocols."""
    TCP   = "TCP"
    UDP   = "UDP"
    ICMP  = "ICMP"
    HTTP  = "HTTP"
    HTTPS = "HTTPS"
    DNS   = "DNS"
    OTHER = "OTHER"


# ---------------------------------------------------------------------------
# SQLALCHEMY DATABASE MODEL
# Tells PostgreSQL how to create the "alerts" table and what columns it has.
# ---------------------------------------------------------------------------

class AlertModel(Base):
    """SQLAlchemy ORM model — maps to the 'alerts' table in PostgreSQL."""

    __tablename__ = "alerts"

    id               = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    timestamp        = Column(DateTime(timezone=True), nullable=False)
    source_ip        = Column(String(45), nullable=False)   # 45 chars supports IPv6
    destination_ip   = Column(String(45), nullable=False)
    source_port      = Column(Integer, nullable=True)
    destination_port = Column(Integer, nullable=True)
    protocol         = Column(String(10), nullable=False)
    attack_type      = Column(String(100), nullable=False)
    confidence       = Column(Float, nullable=False)
    severity         = Column(String(10), nullable=False)
    description      = Column(Text, nullable=False)
    status           = Column(String(20), nullable=False, default="NEW")
    incident_id      = Column(UUID(as_uuid=True), ForeignKey("incidents.id", ondelete="SET NULL"), nullable=True)


# ---------------------------------------------------------------------------
# PYDANTIC SCHEMAS
# These are used by FastAPI to validate every incoming/outgoing alert payload.
# ---------------------------------------------------------------------------

class AlertCreate(BaseModel):
    """
    Schema for CREATING a new alert (sent from the ML/NIDS component).
    Fields like alert_id and status are auto-assigned, so they are not required here.
    """

    timestamp: datetime = Field(
        default_factory=lambda: datetime.now(timezone.utc),
        description="Date and time when the alert was generated (UTC). Auto-filled if not provided."
    )
    source_ip: str = Field(
        ...,
        description="IP address of the machine that sent the suspicious traffic.",
        examples=["192.168.1.105"]
    )
    destination_ip: str = Field(
        ...,
        description="IP address of the target machine.",
        examples=["10.0.0.1"]
    )
    source_port: Optional[int] = Field(
        None,
        ge=0, le=65535,
        description="Port number on the source machine (0–65535). Optional for ICMP."
    )
    destination_port: Optional[int] = Field(
        None,
        ge=0, le=65535,
        description="Port number on the destination machine (0–65535). Optional for ICMP."
    )
    protocol: Protocol = Field(
        ...,
        description="Network protocol: TCP, UDP, ICMP, HTTP, HTTPS, DNS, or OTHER."
    )
    attack_type: str = Field(
        ...,
        min_length=2,
        max_length=100,
        description="Type of attack detected by the ML model, e.g. 'DDoS', 'Port Scan'.",
        examples=["DDoS"]
    )
    confidence: float = Field(
        ...,
        ge=0.0, le=1.0,
        description="How confident the ML model is (0.0 = not sure, 1.0 = 100% sure).",
        examples=[0.92]
    )
    severity: SeverityLevel = Field(
        ...,
        description="Severity label: LOW, MEDIUM, HIGH, or CRITICAL."
    )
    description: str = Field(
        ...,
        min_length=10,
        max_length=1000,
        description="Human-readable explanation of the alert.",
        examples=["High-volume UDP flood detected from external IP targeting DNS server."]
    )

    @field_validator("source_ip", "destination_ip")
    @classmethod
    def validate_ip_format(cls, v: str) -> str:
        """
        Fast IP address format check with caching.
        Accepts IPv4 (e.g. 192.168.1.1) and IPv6.
        """
        if not _is_valid_ip(v):
            raise ValueError(f"'{v}' is not a valid IP address.")
        return v

    @field_validator("attack_type")
    @classmethod
    def normalize_attack_type(cls, v: str) -> str:
        """Trim whitespace and title-case the attack type for consistency."""
        return v.strip().title()

    model_config = {
        "json_schema_extra": {
            "example": {
                "source_ip": "203.0.113.45",
                "destination_ip": "192.168.10.5",
                "source_port": 54321,
                "destination_port": 443,
                "protocol": "TCP",
                "attack_type": "Brute Force",
                "confidence": 0.87,
                "severity": "HIGH",
                "description": "Repeated failed SSH login attempts detected from external IP 203.0.113.45 targeting the internal admin server."
            }
        }
    }


class AlertResponse(BaseModel):
    """
    Schema for RETURNING an alert back to the caller.
    Includes all fields including auto-generated ones (alert_id, status).
    """

    alert_id:         uuid.UUID
    timestamp:        datetime
    source_ip:        str
    destination_ip:   str
    source_port:      Optional[int]
    destination_port: Optional[int]
    protocol:         str
    attack_type:      str
    confidence:       float
    severity:         str
    description:      str
    status:           str
    incident_id:      Optional[uuid.UUID] = None
    risk_score:       Optional[float] = None

    model_config = {"from_attributes": True}

