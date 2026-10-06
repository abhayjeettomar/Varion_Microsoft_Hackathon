"""
Versioned Schema Contracts for Layer 1 Standardized Network Events (v1.0.0)
"""

from datetime import datetime, timezone
from typing import Dict, List, Optional
import uuid
from pydantic import BaseModel, Field


class EnvelopeMetadata(BaseModel):
    event_id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    schema_version: str = "1.0.0"
    feature_set_version: str = "1.0.0"
    event_timestamp: str
    ingested_at: str = Field(
        default_factory=lambda: datetime.now(timezone.utc).isoformat()
    )
    pipeline_mode: str = "pcap_replay"
    sensors_contributing: List[str] = Field(default_factory=lambda: ["zeek"])


class CorrelationContext(BaseModel):
    """
    Retained strictly for SOC investigation, alert enrichment, and cross-sensor
    correlation. Never passed as raw identity inputs into the ML classifier.
    """
    community_id: str
    zeek_uid: str
    src_ip: str
    src_port: int
    dst_ip: str
    dst_port: int
    network_direction: str
    raw_ref: str


class NormalizedFlow(BaseModel):
    protocol_type: str
    service: str
    conn_state: str
    duration: float = Field(ge=0.0)
    src_bytes: int = Field(ge=0)
    dst_bytes: int = Field(ge=0)
    src_pkts: int = Field(ge=0)
    dst_pkts: int = Field(ge=0)
    missed_bytes: int = Field(ge=0)
    tcp_history: str = ""


class MLFeatures(BaseModel):
    categorical: Dict[str, str]
    numerical: Dict[str, float]


class StandardizedNetworkEventV1(BaseModel):
    envelope: EnvelopeMetadata
    correlation_context: CorrelationContext
    normalized_flow: NormalizedFlow
    ml_features: MLFeatures
