"""
models/pipeline.py
------------------
Pydantic schemas for pipeline stage telemetry and lab replay endpoints.
"""

from typing import Any, Dict, List, Literal, Optional
from pydantic import BaseModel, Field


class StageCounters(BaseModel):
    queue_size: int = Field(default=0, ge=0)
    memory_mb: float = Field(default=0.0, ge=0.0)
    processing_time_ms: float = Field(default=0.0, ge=0.0)
    counters: Dict[str, Any] = Field(default_factory=dict)


class PipelineStageDetail(BaseModel):
    stage_id: str
    name: str
    status: str = "healthy"
    queue_size: int = Field(default=0, ge=0)
    memory_mb: float = Field(default=0.0, ge=0.0)
    processing_time_ms: float = Field(default=0.0, ge=0.0)
    counters: Dict[str, Any] = Field(default_factory=dict)
    dlq_details: Optional[Dict[str, int]] = None
    invariants: Optional[Dict[str, Any]] = None


class ZeroLossAccounting(BaseModel):
    raw_ingested_records: int
    parsed_successfully: int
    dlq_rejected: int
    matched_flows: int
    unmatched_alerts: int
    duplicates_suppressed: int
    standardized_events_emitted: int
    late_events_dropped: int
    backpressure_dropped: int
    unexplained_loss: Literal[0] = 0
    accounting_verified: bool = True


class PipelineStagesResponse(BaseModel):
    timestamp: str
    process_total_memory_mb: float
    stages: List[PipelineStageDetail]
    zero_loss_accounting: ZeroLossAccounting
    advisory_only: Literal[True] = True
    auto_block: Literal[False] = False


class LabReplayRequest(BaseModel):
    scenario: str = Field(
        default="TCP_SYN_SCAN",
        description=(
            "Scenario name to replay: NORMAL_HTTP, TCP_SYN_SCAN, HIGH_RATE_SYN_FLOOD, "
            "DNS_SUSPICIOUS, SLOW_HTTP, or MIXED_TRAFFIC."
        ),
    )


class LabReplayResponse(BaseModel):
    status: str = "success"
    scenario: str
    scenario_key: str
    mitre_techniques: List[str]
    mitre_tactics: List[str]
    flows_generated: int
    canonical_events_emitted: int
    alerts_generated: int
    incidents_created: int
    elapsed_ms: float
    advisory_only: Literal[True] = True
    auto_block: Literal[False] = False
