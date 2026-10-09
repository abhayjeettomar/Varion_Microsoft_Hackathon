"""
Pydantic Schemas for Layer 2 ML Serving API (Phase 13).
Matches:
- Input contract: contracts/normalized_event.schema.json (Layer 1 -> Layer 2)
- Output contract: contracts/detection_result.schema.json (Layer 2 -> Layer 3)
"""

from typing import Any, Literal

from pydantic import BaseModel, Field, field_validator


class NormalizedEvent(BaseModel):
    """
    Immutable JSON contract for Layer 1 to Layer 2 input event.
    Source: contracts/normalized_event.schema.json
    """
    flow_id: str = Field(..., description="Unique identifier for the network flow")
    timestamp: str = Field(..., description="ISO-8601 timestamp string of the flow event")
    src_ip: str = Field(..., description="Source IP address")
    src_port: int = Field(..., ge=0, le=65535, description="Source port")
    dst_ip: str = Field(..., description="Destination IP address")
    dst_port: int | None = Field(None, ge=0, le=65535, description="Destination port (optional)")
    protocol: str = Field(..., description="Transport protocol (e.g. TCP, UDP, ICMP)")
    duration: float = Field(..., ge=0.0, description="Flow duration in seconds")
    packets: int = Field(..., ge=0, description="Total packet count")
    bytes: int = Field(..., ge=0, description="Total byte count")
    features: dict[str, Any] = Field(default_factory=dict, description="Dictionary of NetFlow features conforming to feature_schema.json")
    source: str = Field(default="zeek", description="Sensor source generating this event")

    model_config = {
        "extra": "allow"
    }


class BatchDetectRequest(BaseModel):
    """Batch detection request payload."""
    events: list[NormalizedEvent] = Field(..., max_length=1000, description="List of events to classify (up to 1000)")


class TopFeature(BaseModel):
    """Top feature attribution pushing toward attack score."""
    feature: str = Field(..., description="Feature name")
    shap: float = Field(..., description="Shapley feature attribution value")
    value: Any = Field(..., description="Observed feature value")


class DataQualityBlock(BaseModel):
    """Data quality audit results for the event."""
    ok: bool = Field(..., description="Whether data quality passed baseline checks")
    issues: list[str] = Field(default_factory=list, description="List of data quality issues detected")


class DetectionResult(BaseModel):
    """
    JSON contract for Layer 2 ML Detection output to Layer 3 SOC Platform.
    Source: contracts/detection_result.schema.json
    """
    event_id: str = Field(..., description="Unique event identifier for tracking and correlation")
    prediction: Literal["attack", "normal", "unknown"] = Field(..., description="Primary classification decision")
    attack_type: str = Field(..., description="Classified attack family, or 'benign', or 'unknown_attack'")
    confidence: float = Field(..., ge=0.0, le=1.0, description="Confidence score of classification")
    anomaly_score: float = Field(..., ge=0.0, le=1.0, description="Normalized anomaly score (0=normal, 1=anomalous)")
    risk_score: int = Field(..., ge=0, le=100, description="Deterministic composite operational risk rating 0-100")
    evidence: list[str] = Field(..., description="Human-readable evidence statements derived from SHAP attributions")
    model_version: str = Field(..., description="Model registry version tag (e.g. ids-xgb-1.0.0)")
    latency_ms: float = Field(..., ge=0.0, description="Measured inference latency in milliseconds")
    auto_block: Literal[False] = Field(False, description="Always false; product is strictly advisory")

    # Additive optional fields
    flow_id: str | None = Field(None, description="Original flow_id passed from Layer 1")
    threshold_used: float | None = Field(None, ge=0.0, le=1.0, description="Operating threshold applied")
    calibrated: bool | None = Field(True, description="Whether probability calibration was applied")
    family_probabilities: dict[str, float] | None = Field(None, description="Multi-class probability distribution")
    decision: Literal["alert", "suppress", "abstain_unknown"] | None = Field(None, description="SOC advisory action")
    data_quality: DataQualityBlock | None = Field(None, description="Data quality assessment")
    top_features: list[TopFeature] | None = Field(None, description="Top feature attributions")

    @field_validator("auto_block")
    @classmethod
    def validate_auto_block(cls, v: bool) -> bool:
        if v is not False:
            raise ValueError("Zero Hallucination Contract Violation: auto_block must always be false!")
        return False

    model_config = {
        "extra": "allow"
    }


class BatchDetectResponse(BaseModel):
    """Batch detection response payload."""
    results: list[DetectionResult] = Field(..., description="Detection result per event")
    total_events: int = Field(..., description="Total events in batch")
    processed_events: int = Field(..., description="Successfully processed events")
    failed_events: int = Field(default=0, description="Failed events count")
    batch_latency_ms: float = Field(..., description="Total batch processing latency in milliseconds")


class HealthResponse(BaseModel):
    """Health check response."""
    status: str = "healthy"
    model_version: str
    model_loaded: bool
    uptime_seconds: float
    deep_integrity: str = "verified"
    artifact_hashes: dict[str, Any] = Field(default_factory=dict)


class ReadyResponse(BaseModel):
    """Readiness probe response."""
    ready: bool
    model_version: str


class ModelInfoResponse(BaseModel):
    """Metadata describing the registered production model."""
    model_version: str
    training_date: str
    dataset_fingerprints: dict[str, str]
    metrics_summary: dict[str, Any]
    thresholds: dict[str, Any]
    taxonomy: dict[str, Any]
