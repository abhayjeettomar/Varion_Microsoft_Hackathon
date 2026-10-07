"""
Integration Test Suite: Layer 1 Telemetry -> Layer 2 ML Detection Engine
========================================================================
Validates the full cross-layer contract between:
- Layer 1 Telemetry Pipeline (`StandardizedNetworkEventV1`)
- Layer 1 -> Layer 2 Adapter (`Layer1ToLayer2Adapter`)
- Layer 2 ML Serving Engine (`InferenceEngine`)
- Layer 2 Output Schema (`DetectionResult` / `contracts/detection_result.schema.json`)
- Layer 1 + Layer 2 End-to-End Pipeline (`EndToEndPipeline`)
"""

import json
import os
from pathlib import Path
import jsonschema
import pytest

from src.integration.adapter import Layer1ToLayer2Adapter
from src.integration.pipeline import EndToEndPipeline, IntegratedSecurityEvent
from src.layer1_telemetry.contracts.canonical_flow import StandardizedNetworkEventV1
from varion_ml.serving.inference import get_inference_engine
from varion_ml.serving.schemas import DetectionResult, NormalizedEvent


@pytest.fixture(scope="module")
def inference_engine():
    """Initializes and caches the trained ML inference engine."""
    return get_inference_engine("ids-xgb-1.0.0")


@pytest.fixture(scope="module")
def input_contract():
    """Loads the formal Layer 1 to Layer 2 JSON schema contract."""
    contract_path = Path("contracts/normalized_event.schema.json")
    with open(contract_path, "r", encoding="utf-8") as f:
        return json.load(f)


@pytest.fixture(scope="module")
def output_contract():
    """Loads the formal Layer 2 to Layer 3 JSON schema contract."""
    contract_path = Path("contracts/detection_result.schema.json")
    with open(contract_path, "r", encoding="utf-8") as f:
        return json.load(f)


@pytest.fixture(scope="module")
def sample_l1_events():
    """Loads canonical events from data/normalized/normalized_events.jsonl if present."""
    jsonl_path = Path("data/normalized/normalized_events.jsonl")
    events = []
    if jsonl_path.exists():
        with open(jsonl_path, "r", encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if line:
                    events.append(json.loads(line))
    return events


def test_adapter_schema_conformance(input_contract, sample_l1_events):
    """
    Verifies that every event converted by Layer1ToLayer2Adapter
    strictly satisfies contracts/normalized_event.schema.json.
    """
    assert len(sample_l1_events) > 0, "No sample Layer 1 events found in data/normalized/normalized_events.jsonl"

    for i, raw_event in enumerate(sample_l1_events):
        canonical = StandardizedNetworkEventV1.model_validate(raw_event)
        adapted = Layer1ToLayer2Adapter.to_normalized_event(canonical)

        # Validate with Pydantic
        assert isinstance(adapted, NormalizedEvent)

        # Validate against JSON schema draft-07
        adapted_dict = adapted.model_dump()
        jsonschema.validate(instance=adapted_dict, schema=input_contract)

        # Invariant checks
        assert adapted.flow_id is not None
        assert adapted.src_ip is not None
        assert 0 <= adapted.src_port <= 65535
        assert adapted.protocol in ["TCP", "UDP", "ICMP"]
        assert adapted.duration >= 0.0
        assert adapted.packets >= 0
        assert adapted.bytes >= 0
        assert len(adapted.features) >= 40, f"Event {i} has fewer than 40 NetFlow features"


def test_adapter_protocol_and_flag_derivations():
    """
    Tests that the adapter correctly maps protocols, port services, and TCP history flags.
    """
    # 1. DNS UDP flow
    udp_raw = {
        "envelope": {"event_id": "test-dns-1", "event_timestamp": "2026-10-07T00:00:00Z"},
        "correlation_context": {"src_ip": "10.0.0.5", "src_port": 53000, "dst_ip": "10.0.0.53", "dst_port": 53},
        "normalized_flow": {"protocol_type": "udp", "service": "dns", "duration": 0.01, "src_bytes": 50, "dst_bytes": 100, "src_pkts": 1, "dst_pkts": 1, "tcp_history": "Dd"},
    }
    udp_adapted = Layer1ToLayer2Adapter.to_normalized_event(udp_raw)
    assert udp_adapted.protocol == "UDP"
    assert udp_adapted.features["PROTOCOL"] == 17.0
    assert udp_adapted.features["L7_PROTO"] == 5.0
    assert udp_adapted.features["TCP_FLAGS"] == 0.0

    # 2. SYN Probe TCP flow (port scan)
    syn_raw = {
        "envelope": {"event_id": "test-syn-1", "event_timestamp": "2026-10-07T00:00:00Z"},
        "correlation_context": {"src_ip": "192.168.1.200", "src_port": 60101, "dst_ip": "10.0.0.80", "dst_port": 22},
        "normalized_flow": {"protocol_type": "tcp", "service": "ssh", "duration": 0.0, "src_bytes": 0, "dst_bytes": 0, "src_pkts": 1, "dst_pkts": 0, "tcp_history": "S"},
    }
    syn_adapted = Layer1ToLayer2Adapter.to_normalized_event(syn_raw)
    assert syn_adapted.protocol == "TCP"
    assert syn_adapted.features["PROTOCOL"] == 6.0
    assert syn_adapted.features["L7_PROTO"] == 92.0
    assert syn_adapted.features["TCP_FLAGS"] == 2.0  # Pure SYN flag
    assert syn_adapted.features["TCP_WIN_MAX_IN"] == 1024.0

    # 3. Established HTTPS flow
    https_raw = {
        "envelope": {"event_id": "test-https-1", "event_timestamp": "2026-10-07T00:00:00Z"},
        "correlation_context": {"src_ip": "10.0.0.12", "src_port": 49822, "dst_ip": "10.0.0.443", "dst_port": 443},
        "normalized_flow": {"protocol_type": "tcp", "service": "ssl", "duration": 0.85, "src_bytes": 520, "dst_bytes": 2840, "src_pkts": 6, "dst_pkts": 8, "tcp_history": "ShADadFf"},
    }
    https_adapted = Layer1ToLayer2Adapter.to_normalized_event(https_raw)
    assert https_adapted.protocol == "TCP"
    assert https_adapted.features["PROTOCOL"] == 6.0
    assert https_adapted.features["L7_PROTO"] == 91.0
    assert https_adapted.features["TCP_FLAGS"] == 223.0  # Full cumulative teardown bitmask


def test_integrated_detection_inference_and_contracts(inference_engine, output_contract, sample_l1_events):
    """
    Executes live ML inference on adapted Layer 1 events and verifies
    that the detection outputs strictly adhere to contracts/detection_result.schema.json.
    """
    for raw_event in sample_l1_events:
        canonical = StandardizedNetworkEventV1.model_validate(raw_event)
        adapted = Layer1ToLayer2Adapter.to_normalized_event(canonical)

        result = inference_engine.predict_single(adapted)
        assert isinstance(result, DetectionResult)

        # Validate with JSON Schema
        res_dict = result.model_dump()
        jsonschema.validate(instance=res_dict, schema=output_contract)

        # Rule H7: Layer 2 ML is strictly advisory, auto_block must be False
        assert result.auto_block is False
        assert 0 <= result.risk_score <= 100
        assert result.prediction in ["attack", "normal", "unknown"]
        assert result.decision in ["alert", "suppress", "abstain_unknown"]
        assert result.latency_ms > 0.0
        assert result.latency_ms < 100.0  # Strict latency requirement


def test_end_to_end_pipeline_execution(tmp_path):
    """
    Tests full EndToEndPipeline run from offline PCAP through Layer 1 fusion
    and Layer 2 detection, generating output JSONL.
    """
    out_file = str(tmp_path / "test_detected.jsonl")
    pipeline = EndToEndPipeline()

    results = pipeline.process_pcap(
        pcap_path="data/pcaps/sample.pcap",
        work_dir="data/raw",
        output_jsonl=out_file,
    )

    assert len(results) >= 8, f"Expected at least 8 events, got {len(results)}"
    assert os.path.exists(out_file)

    with open(out_file, "r", encoding="utf-8") as f:
        lines = f.readlines()
        assert len(lines) == len(results)
        for line in lines:
            data = json.loads(line)
            assert "event_id" in data
            assert "community_id" in data
            assert "ml_detection" in data
            det = data["ml_detection"]
            assert det["decision"] in ["alert", "suppress", "abstain_unknown"]
            assert det["prediction"] in ["attack", "normal", "unknown"]
            assert 0 <= det["risk_score"] <= 100


def test_suricata_alert_enrichment_preservation():
    """
    Verifies that Layer 1 Suricata alerts are preserved and accessible
    in the integrated security event alongside ML verdicts.
    """
    pipeline = EndToEndPipeline()
    results = pipeline.classify_jsonl_file("data/normalized/normalized_events.jsonl")

    # Find the SSH probe event (port 22)
    ssh_events = [r for r in results if r.get("dst_port") == 22]
    assert len(ssh_events) > 0, "No SSH event found in normalized events"

    ssh_event = ssh_events[0]
    assert len(ssh_event["suricata_alerts"]) > 0, "Suricata alerts were lost during integration"
    assert "ET SCAN" in ssh_event["suricata_alerts"][0]["signature"]
    assert "ml_detection" in ssh_event
