"""
system/pipeline_router.py
-------------------------
API Router exposing:
  - GET  /api/v1/pipeline/stages: Live pipeline queue sizes, memory, latency, and DLQ drop counters.
  - POST /api/v1/lab/replay: Authenticated lab replay of deterministic synthetic PCAP scenarios.
"""

from datetime import datetime, timezone
import os
import shutil
import tempfile
import time
from typing import Any, Dict, List, Optional
import uuid

from fastapi import APIRouter, Depends, Header, HTTPException, Query, status
from sqlalchemy.orm import Session

from database.db import get_db
from models.alert import AlertModel
from models.pipeline import (
    LabReplayRequest,
    LabReplayResponse,
    PipelineStagesResponse,
)
from services.alert_correlator import ProcessedAlert, correlate_alerts
from services.alert_normalizer import normalize_alert
from services.incident_manager import create_incident_from_correlation_group
from services.pipeline_monitor import pipeline_monitor
from services.risk_scorer import calculate_risk_score
from services.severity_classifier import classify_severity
from services.websocket_manager import ws_manager
from src.integration.adapter import Layer1ToLayer2Adapter
from src.integration.layer2_to_layer3 import Layer2ToLayer3Adapter
from src.integration.pipeline import IntegratedSecurityEvent
from src.layer1_telemetry.normalizers.multi_log_associator import MultiLogEventAssociator
from src.layer1_telemetry.parsers.dns_parser import ZeekDnsParser
from src.layer1_telemetry.parsers.http_parser import ZeekHttpParser
from src.layer1_telemetry.parsers.ssl_parser import ZeekSslParser
from src.layer1_telemetry.parsers.suricata_parser import SuricataEveParser
from src.layer1_telemetry.parsers.zeek_parser import ZeekJsonParser
from src.layer1_telemetry.replay.pcap_scenarios import (
    SCENARIO_DNS_SUSPICIOUS,
    SCENARIO_HIGH_RATE_SYN_FLOOD,
    SCENARIO_MIXED_TRAFFIC,
    SCENARIO_NORMAL_HTTP,
    SCENARIO_SLOW_HTTP,
    SCENARIO_SYN_SCAN,
    SyntheticTrafficGenerator,
)
from varion_ml.serving.inference import get_inference_engine

router = APIRouter(tags=["Pipeline & Lab Simulation"])

SCENARIO_NAME_MAP = {
    "normal_http": SCENARIO_NORMAL_HTTP,
    "scenario_1_normal_http": SCENARIO_NORMAL_HTTP,
    "tcp_syn_scan": SCENARIO_SYN_SCAN,
    "syn_scan": SCENARIO_SYN_SCAN,
    "scenario_2_syn_scan": SCENARIO_SYN_SCAN,
    "high_rate_syn_flood": SCENARIO_HIGH_RATE_SYN_FLOOD,
    "syn_flood": SCENARIO_HIGH_RATE_SYN_FLOOD,
    "scenario_3_high_rate_syn_flood": SCENARIO_HIGH_RATE_SYN_FLOOD,
    "dns_suspicious": SCENARIO_DNS_SUSPICIOUS,
    "dns": SCENARIO_DNS_SUSPICIOUS,
    "scenario_4_dns_suspicious": SCENARIO_DNS_SUSPICIOUS,
    "slow_http": SCENARIO_SLOW_HTTP,
    "scenario_5_slow_http": SCENARIO_SLOW_HTTP,
    "mixed_traffic": SCENARIO_MIXED_TRAFFIC,
    "scenario_6_mixed_traffic": SCENARIO_MIXED_TRAFFIC,
}

SCENARIO_MITRE_MAP = {
    SCENARIO_NORMAL_HTTP: {"techniques": [], "tactics": []},
    SCENARIO_SYN_SCAN: {"techniques": ["T1046"], "tactics": ["Discovery"]},
    SCENARIO_HIGH_RATE_SYN_FLOOD: {"techniques": ["T1498"], "tactics": ["Impact"]},
    SCENARIO_DNS_SUSPICIOUS: {"techniques": ["T1071.004"], "tactics": ["Command and Control"]},
    SCENARIO_SLOW_HTTP: {"techniques": ["T1499"], "tactics": ["Impact"]},
    SCENARIO_MIXED_TRAFFIC: {"techniques": ["T1046"], "tactics": ["Discovery"]},
}


def verify_lab_token(
    x_lab_token: Optional[str] = Header(None, alias="X-Lab-Token"),
    token: Optional[str] = Query(None, alias="lab_token"),
    authorization: Optional[str] = Header(None),
) -> None:
    """Verifies authentication for lab simulation endpoints."""
    configured_token = os.getenv("VARION_LAB_TOKEN", "varion-lab-secret-2026")
    provided_token = x_lab_token or token

    if not provided_token and authorization:
        parts = authorization.split()
        if len(parts) == 2 and parts[0].lower() == "bearer":
            provided_token = parts[1]

    if not provided_token or provided_token.strip() != configured_token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Unauthorized. A valid lab authentication token (X-Lab-Token header) is required.",
        )


@router.get(
    "/api/v1/pipeline/stages",
    response_model=PipelineStagesResponse,
    summary="Get pipeline stage performance and DLQ counters",
    description=(
        "Returns real-time queue depths, memory, processing latency, and DLQ drop counters "
        "across all 4 pipeline stages with zero-loss accounting verification."
    ),
)
def get_pipeline_stages_endpoint():
    """Returns real stage metrics from PipelineStageMonitor."""
    return pipeline_monitor.get_stages_report()


@router.post(
    "/api/v1/lab/replay",
    response_model=LabReplayResponse,
    status_code=status.HTTP_200_OK,
    summary="Trigger authenticated lab replay scenario",
    description=(
        "Replays one of the 6 deterministic synthetic PCAP scenarios through the complete "
        "Layer 1 -> Layer 2 -> Layer 3 pipeline and broadcasts resulting events to WebSockets."
    ),
    dependencies=[Depends(verify_lab_token)],
)
@router.post(
    "/api/v1/pipeline/replay",
    response_model=LabReplayResponse,
    status_code=status.HTTP_200_OK,
    include_in_schema=False,
    dependencies=[Depends(verify_lab_token)],
)
def replay_lab_scenario_endpoint(
    payload: LabReplayRequest,
    db: Session = Depends(get_db),
):
    """Executes deterministic offline scenario replay through end-to-end pipeline."""
    raw_key = payload.scenario.strip().lower()
    if raw_key not in SCENARIO_NAME_MAP:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=(
                f"Unknown scenario '{payload.scenario}'. Supported scenarios: "
                "NORMAL_HTTP, TCP_SYN_SCAN, HIGH_RATE_SYN_FLOOD, DNS_SUSPICIOUS, SLOW_HTTP, MIXED_TRAFFIC."
            ),
        )

    scenario_key = SCENARIO_NAME_MAP[raw_key]
    mitre_info = SCENARIO_MITRE_MAP[scenario_key]
    start_time = time.perf_counter()

    tmp_dir = tempfile.mkdtemp(prefix="varion_lab_replay_")
    try:
        # 1. Generate scenario synthetic telemetry
        pcap_path = os.path.join(tmp_dir, "scenario.pcap")
        SyntheticTrafficGenerator.generate_pcap(scenario_key, pcap_path)
        zeek_dir = os.path.join(tmp_dir, "zeek")
        eve_path = os.path.join(tmp_dir, "eve.json")
        result_meta = SyntheticTrafficGenerator.generate_telemetry(scenario_key, pcap_path, zeek_dir, eve_path)
        conn_path = result_meta["conn_log"]
        dns_path = result_meta["dns_log"]
        http_path = result_meta["http_log"]
        ssl_path = result_meta["ssl_log"]
        eve_path = result_meta["eve_json"]

        # 2. Layer 1 Parsers
        conn_parser = ZeekJsonParser()
        dns_parser = ZeekDnsParser()
        http_parser = ZeekHttpParser()
        ssl_parser = ZeekSslParser()
        suricata_parser = SuricataEveParser()

        parsed_conn = conn_parser.parse_file(conn_path) if os.path.exists(conn_path) else []
        parsed_dns = dns_parser.parse_file(dns_path) if os.path.exists(dns_path) else []
        parsed_http = http_parser.parse_file(http_path) if os.path.exists(http_path) else []
        parsed_ssl = ssl_parser.parse_file(ssl_path) if os.path.exists(ssl_path) else []
        parsed_eve = suricata_parser.parse_file(eve_path) if os.path.exists(eve_path) else []

        raw_count = (
            len(parsed_conn) + len(parsed_dns) + len(parsed_http) + len(parsed_ssl) + len(parsed_eve)
        )
        pipeline_monitor.record_ingest(count=raw_count, parsed=raw_count, dlq=0)

        # 3. Layer 1 Associator
        associator = MultiLogEventAssociator(window_seconds=2.0)
        canonical_events = associator.associate_and_normalize(
            conn_records=parsed_conn,
            dns_records=parsed_dns,
            http_records=parsed_http,
            ssl_records=parsed_ssl,
            suricata_records=parsed_eve,
        )
        pipeline_monitor.record_fusion(
            matched=len(canonical_events),
            unmatched=0,
            duplicates=0,
            emitted=len(canonical_events),
        )

        # 4. Layer 2 ML Detection
        engine = get_inference_engine("ids-xgb-1.0.0")
        alerts_created = 0
        incidents_created = 0

        for c_event in canonical_events:
            ml_event = Layer1ToLayer2Adapter.to_normalized_event(c_event)
            detection = engine.predict_single(ml_event)
            integrated = IntegratedSecurityEvent(c_event, detection).to_dict()

            # Record inference
            pipeline_monitor.record_inference(
                decision=detection.decision,
                latency_ms=detection.latency_ms,
            )

            # Broadcast to live telemetry stream
            ws_manager.queue_telemetry_event(integrated)

            # 5. Escalate to Layer 3 SOC if alert or attack
            if Layer2ToLayer3Adapter.should_forward_to_soc(integrated):
                alert_payload = Layer2ToLayer3Adapter.to_alert_create(integrated)
                db_id = uuid.uuid4()
                normed = normalize_alert(validated=alert_payload, alert_id=db_id)
                classification = classify_severity(normed)
                risk_assessment = calculate_risk_score(normed, severity=classification.severity)

                processed = ProcessedAlert(
                    alert=normed,
                    classification=classification,
                    risk_assessment=risk_assessment,
                )
                correlated_groups = correlate_alerts([processed])

                db_alert = AlertModel(
                    id=normed.alert_id,
                    timestamp=normed.timestamp,
                    source_ip=normed.source_ip,
                    destination_ip=normed.destination_ip,
                    source_port=normed.source_port,
                    destination_port=normed.destination_port,
                    protocol=normed.protocol,
                    attack_type=normed.attack_type,
                    confidence=normed.confidence,
                    severity=classification.severity,
                    description=normed.description,
                    status=normed.status,
                )
                db.add(db_alert)
                db.commit()
                db.refresh(db_alert)
                alerts_created += 1

                for grp in correlated_groups.groups:
                    inc = create_incident_from_correlation_group(grp, db)
                    incidents_created += 1
                    ws_manager.queue_incident_update(
                        {
                            "incident_id": str(inc.id),
                            "title": inc.title,
                            "severity": inc.severity,
                            "risk_score": inc.risk_score,
                            "status": inc.status,
                        },
                        action="created",
                    )

                pipeline_monitor.record_correlation(
                    groups=len(correlated_groups.groups),
                    incidents=len(correlated_groups.groups),
                )

        elapsed_ms = round((time.perf_counter() - start_time) * 1000.0, 2)

        return LabReplayResponse(
            status="success",
            scenario=payload.scenario,
            scenario_key=scenario_key,
            mitre_techniques=mitre_info["techniques"],
            mitre_tactics=mitre_info["tactics"],
            flows_generated=raw_count,
            canonical_events_emitted=len(canonical_events),
            alerts_generated=alerts_created,
            incidents_created=incidents_created,
            elapsed_ms=elapsed_ms,
            advisory_only=True,
            auto_block=False,
        )

    finally:
        shutil.rmtree(tmp_dir, ignore_errors=True)
