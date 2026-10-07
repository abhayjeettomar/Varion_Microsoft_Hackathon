"""
Versioned Schema Contracts for Layer 1 Standardized Network Events
===================================================================
Schema Version: 1.0.0 (Backward compatible)
Feature Set Version: 2.0.0 (Milestone 2 multi-log expansion)

Strictly separates:
1. Envelope (Provenance & pipeline metadata)
2. Correlation Context (Forensic 5-tuple, protocol investigation context, raw refs)
3. Normalized Flow (Transport layer kinematics)
4. ML Features (Pure behavioral numbers and categories; zero identity leakage)
"""

from datetime import datetime, timezone
from typing import Dict, List, Optional
import uuid
from pydantic import BaseModel, Field


class EnvelopeMetadata(BaseModel):
    event_id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    schema_version: str = "1.0.0"
    feature_set_version: str = "3.0.0"
    event_timestamp: str
    ingested_at: str = Field(
        default_factory=lambda: datetime.now(timezone.utc).isoformat()
    )
    pipeline_mode: str = "pcap_replay"
    sensors_contributing: List[str] = Field(default_factory=lambda: ["zeek"])
    telemetry_types: List[str] = Field(default_factory=lambda: ["conn"])


class DNSInvestigationContext(BaseModel):
    """
    Retained STRICTLY for SOC analysts and forensic drill-down.
    Never exposed as raw features to ML.
    """
    query: str
    qtype_name: str = "unknown"
    qclass_name: str = "unknown"
    rcode_name: str = "NOERROR"
    answers: List[str] = Field(default_factory=list)
    ttls: List[float] = Field(default_factory=list)
    rejected: bool = False


class HTTPInvestigationContext(BaseModel):
    """
    Retained STRICTLY for SOC analysts and forensic drill-down.
    Never exposed as raw features to ML.
    """
    method: str
    host: str
    uri: str
    status_code: int = 0
    request_body_len: int = 0
    response_body_len: int = 0
    user_agent: str = ""
    referrer: str = ""


class SSLInvestigationContext(BaseModel):
    """
    Retained STRICTLY for SOC analysts and forensic drill-down.
    Never exposed as raw features to ML.
    """
    version: str = ""
    cipher: str = ""
    server_name: str = ""
    established: bool = False
    resumed: bool = False
    validation_status: str = ""


class MitreAttackContext(BaseModel):
    """
    Structured MITRE ATT&CK reference extracted from Suricata rule metadata.
    Retained strictly for SOC investigation / alert enrichment.
    """
    tactic: Optional[str] = None
    technique: Optional[str] = None
    technique_id: Optional[str] = None
    subtechnique_id: Optional[str] = None


class SuricataInvestigationContext(BaseModel):
    """
    Suricata signature alert investigation context (Milestone 3).
    Retained STRICTLY for SOC analysts, forensic drill-down, and alert correlation.
    Never exposed as raw features to ML (avoids overfitting to specific signature IDs).
    """
    event_type: str = "alert"
    flow_id: Optional[int] = None
    signature_id: int
    signature: str
    category: str = "unknown"
    severity: int = 3
    action: str = "allowed"
    gid: int = 1
    rev: int = 1
    community_id: Optional[str] = None
    mitre_attack: Optional[MitreAttackContext] = None


class GroundTruthAnnotation(BaseModel):
    """
    Ground-truth label annotation for supervised benchmark dataset evaluation (Milestone 4).
    Retained strictly for dataset training / validation / evaluation.
    Never exposed as direct ML input features.
    """
    binary_label: str  # "normal" or "attack"
    normalized_attack_label: str  # "benign", "dos", "ddos", "port_scan", "brute_force", "web_attack", "botnet", "infiltration", "other"
    source_dataset: str  # "CIC-IDS2017", "UNSW-NB15", "CSE-CIC-IDS2018", etc.
    original_label: str  # Original dataset label string (e.g. "PortScan", "BENIGN")
    attack_family: str = "other"  # Higher-level family e.g. "reconnaissance", "denial_of_service", "benign"
    confidence: float = 1.0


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
    # Protocol-specific investigation contexts (Milestone 2 additions - Optional with None defaults for full backward compatibility)
    dns_context: Optional[DNSInvestigationContext] = None
    http_context: Optional[HTTPInvestigationContext] = None
    ssl_context: Optional[SSLInvestigationContext] = None
    # Suricata signature alerts associated with this flow (Milestone 3 addition - backward compatible empty list default)
    suricata_alerts: List[SuricataInvestigationContext] = Field(default_factory=list)
    # Ground-truth annotation for supervised training & evaluation (Milestone 4 addition - backward compatible None default)
    ground_truth: Optional[GroundTruthAnnotation] = None
    # Cross-sensor correlation status & provenance (Milestone 6 addition - backward compatible defaults)
    correlation_status: str = "MATCHED"  # "MATCHED", "UNMATCHED", "PARTIAL"
    association_reason: str = "zeek_flow_matched"


class NormalizedFlow(BaseModel):
    protocol_type: str
    service: str
    conn_state: str
    duration: float = Field(default=0.0, ge=0.0)
    src_bytes: int = Field(default=0, ge=0)
    dst_bytes: int = Field(default=0, ge=0)
    src_pkts: int = Field(default=0, ge=0)
    dst_pkts: int = Field(default=0, ge=0)
    missed_bytes: int = Field(default=0, ge=0)
    tcp_history: str = ""
    # Flow kinematics observation indicator (Milestone 6 addition - backward compatible default True)
    flow_telemetry_available: bool = True


class MLFeatures(BaseModel):
    categorical: Dict[str, str]
    numerical: Dict[str, float]


class StandardizedNetworkEventV1(BaseModel):
    envelope: EnvelopeMetadata
    correlation_context: CorrelationContext
    normalized_flow: NormalizedFlow
    ml_features: MLFeatures
