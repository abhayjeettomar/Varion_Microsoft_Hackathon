"""
Unit & Integration Tests for Layer 1 Milestone 7:
Synthetic Attack Replay, End-to-End Telemetry Pipeline, Hardening, & Audit
===========================================================================
Covers 18 comprehensive validation categories:
1. Scenario 1: Normal HTTP
2. Scenario 2: TCP SYN Scan
3. Scenario 3: High-Rate SYN Flood
4. Scenario 4: Suspicious DNS Volume / Exfiltration
5. Scenario 5: Slow HTTP (Slowloris pattern)
6. Scenario 6: Mixed Traffic
7. Telemetry Extraction Engine & Binary PCAP Verification
8. Community ID v1 Cross-Sensor Correlation
9. Standalone Unmatched Suricata Preservation E2E
10. 57 ML Features Contract Compliance & Zero Leakage Audit
11. Streaming Replay with Delays & Partial Line Writes
12. Streaming Active Log Rotation
13. Restart and Checkpoint Offset Recovery
14. Exact Event Loss Accounting Matrix Audit
15. 12-Case Failure Injection & Resilience Suite
16. Deterministic Event-Time Sliding-Window Calculations
17. Performance Baseline & Throughput Benchmarks (Small, Medium, Large)
18. Full Regression Verification (Milestones 1 to 6)
"""

import json
import math
import os
import shutil
import struct
import time
from typing import Any, Dict, List
import pytest

from src.layer1_telemetry.contracts.canonical_flow import (
    StandardizedNetworkEventV1,
    EnvelopeMetadata,
    CorrelationContext,
    NormalizedFlow,
    MLFeatures,
)
from src.layer1_telemetry.normalizers.multi_log_associator import MultiLogEventAssociator
from src.layer1_telemetry.normalizers.zeek_normalizer import compute_community_id_v1
from src.layer1_telemetry.parsers.dns_parser import ZeekDnsParser
from src.layer1_telemetry.parsers.http_parser import ZeekHttpParser
from src.layer1_telemetry.parsers.ssl_parser import ZeekSslParser
from src.layer1_telemetry.parsers.suricata_parser import SuricataEveParser
from src.layer1_telemetry.parsers.zeek_parser import ZeekJsonParser
from src.layer1_telemetry.replay.pcap_scenarios import (
    SyntheticTrafficGenerator,
    SCENARIO_NORMAL_HTTP,
    SCENARIO_SYN_SCAN,
    SCENARIO_HIGH_RATE_SYN_FLOOD,
    SCENARIO_DNS_SUSPICIOUS,
    SCENARIO_SLOW_HTTP,
    SCENARIO_MIXED_TRAFFIC,
    ALL_SCENARIOS,
)
from src.layer1_telemetry.streaming.buffer import BoundedEventTimeBuffer
from src.layer1_telemetry.streaming.coordinator import StreamingCoordinator
from src.layer1_telemetry.streaming.metrics import StreamingMetrics
from src.layer1_telemetry.streaming.stream_reader import FileTailer

# Regression imports from prior milestones
from tests.test_milestone1 import test_end_to_end_milestone1 as _test_milestone1
from tests.test_milestone2 import (
    test_dns_parser_and_dlq as _test_dns,
    test_http_parser_and_dlq as _test_http,
    test_ssl_parser_and_dlq as _test_ssl,
)
from tests.test_milestone3 import (
    test_suricata_parser as _test_suricata,
    test_zeek_suricata_matching as _test_zeek_suricata,
)
from tests.test_milestone4 import (
    test_cicids2017_loading as _test_cicids_loading,
    test_label_normalization as _test_label_norm,
)
from tests.test_milestone5_layer1_streaming import (
    test_incremental_file_reading as _test_file_reading,
    test_event_time_ordering as _test_event_ordering,
)
from tests.test_milestone6_unmatched_suricata import (
    test_unmatched_suricata_standalone_event as _test_unmatched_suricata,
)


def _load_json_lines(file_path: str) -> List[Dict[str, Any]]:
    if not os.path.exists(file_path):
        return []
    records = []
    with open(file_path, "r", encoding="utf-8") as f:
        for line in f:
            stripped = line.strip()
            if stripped:
                records.append(json.loads(stripped))
    return records


# -----------------------------------------------------------------------------
# 1. SCENARIO 1: NORMAL HTTP
# -----------------------------------------------------------------------------
def test_scenario_1_normal_http(tmp_path):
    """Category 1: Validate Scenario 1 (Normal HTTP) kinematics, HTTP context, and SF state."""
    scen_dir = str(tmp_path / "scenario_1")
    pcap_path = os.path.join(scen_dir, "normal_http.pcap")
    zeek_dir = os.path.join(scen_dir, "zeek")
    eve_path = os.path.join(scen_dir, "eve.json")

    SyntheticTrafficGenerator.generate_pcap(SCENARIO_NORMAL_HTTP, pcap_path)
    meta = SyntheticTrafficGenerator.generate_telemetry(SCENARIO_NORMAL_HTTP, pcap_path, zeek_dir, eve_path)

    conn_recs = _load_json_lines(meta["conn_log"])
    http_recs = _load_json_lines(meta["http_log"])
    eve_recs = _load_json_lines(meta["eve_json"])

    associator = MultiLogEventAssociator()
    events = associator.associate_and_normalize(
        conn_records=conn_recs,
        http_records=http_recs,
        suricata_records=eve_recs,
    )

    assert len(events) == 1
    ev = events[0]
    assert ev.envelope.schema_version == "1.0.0"
    assert "conn" in ev.envelope.telemetry_types
    assert "http" in ev.envelope.telemetry_types
    assert ev.normalized_flow.conn_state == "SF"
    assert ev.normalized_flow.src_bytes == 145
    assert ev.normalized_flow.dst_bytes == 514
    assert ev.ml_features.numerical["src_bytes"] == 145.0
    assert ev.ml_features.numerical["dst_bytes"] == 514.0
    assert ev.correlation_context.http_context is not None
    assert ev.correlation_context.http_context.method == "GET"
    assert ev.correlation_context.http_context.status_code == 200
    assert ev.correlation_context.http_context.uri == "/index.html"
    assert ev.ml_features.numerical["suricata_alert_present"] == 0.0


# -----------------------------------------------------------------------------
# 2. SCENARIO 2: TCP SYN SCAN
# -----------------------------------------------------------------------------
def test_scenario_2_tcp_syn_scan(tmp_path):
    """Category 2: Validate Scenario 2 (SYN Scan) multi-port probes, S0 state, and Discovery alerts."""
    scen_dir = str(tmp_path / "scenario_2")
    pcap_path = os.path.join(scen_dir, "syn_scan.pcap")
    zeek_dir = os.path.join(scen_dir, "zeek")
    eve_path = os.path.join(scen_dir, "eve.json")

    SyntheticTrafficGenerator.generate_pcap(SCENARIO_SYN_SCAN, pcap_path)
    meta = SyntheticTrafficGenerator.generate_telemetry(SCENARIO_SYN_SCAN, pcap_path, zeek_dir, eve_path)

    conn_recs = _load_json_lines(meta["conn_log"])
    eve_recs = _load_json_lines(meta["eve_json"])

    associator = MultiLogEventAssociator()
    events = associator.associate_and_normalize(
        conn_records=conn_recs,
        suricata_records=eve_recs,
    )

    assert len(events) == 7
    scanned_ports = {ev.correlation_context.dst_port for ev in events}
    assert scanned_ports == {21, 22, 23, 80, 443, 3389, 8080}

    for ev in events:
        assert ev.normalized_flow.conn_state == "S0"
        assert ev.normalized_flow.src_bytes == 0
        assert ev.normalized_flow.dst_bytes == 0
        assert ev.ml_features.numerical["total_bytes"] == 0.0
        if ev.correlation_context.dst_port in [21, 22, 23]:
            assert ev.correlation_context.correlation_status == "MATCHED"
            assert ev.ml_features.numerical["suricata_alert_present"] == 1.0
            assert len(ev.correlation_context.suricata_alerts) == 1
            alert = ev.correlation_context.suricata_alerts[0]
            assert alert.mitre_attack is not None
            assert alert.mitre_attack.technique_id == "T1046"
            assert alert.mitre_attack.tactic == "Discovery"
        else:
            assert ev.ml_features.numerical["suricata_alert_present"] == 0.0


# -----------------------------------------------------------------------------
# 3. SCENARIO 3: HIGH-RATE SYN FLOOD
# -----------------------------------------------------------------------------
def test_scenario_3_high_rate_syn_flood(tmp_path):
    """Category 3: Validate Scenario 3 (High-Rate SYN Flood) burst kinematics, window features, and DoS alert."""
    scen_dir = str(tmp_path / "scenario_3")
    pcap_path = os.path.join(scen_dir, "syn_flood.pcap")
    zeek_dir = os.path.join(scen_dir, "zeek")
    eve_path = os.path.join(scen_dir, "eve.json")

    SyntheticTrafficGenerator.generate_pcap(SCENARIO_HIGH_RATE_SYN_FLOOD, pcap_path)
    meta = SyntheticTrafficGenerator.generate_telemetry(SCENARIO_HIGH_RATE_SYN_FLOOD, pcap_path, zeek_dir, eve_path)

    conn_recs = _load_json_lines(meta["conn_log"])
    eve_recs = _load_json_lines(meta["eve_json"])

    associator = MultiLogEventAssociator(window_seconds=2.0)
    events = associator.associate_and_normalize(
        conn_records=conn_recs,
        suricata_records=eve_recs,
    )

    assert len(events) == 50
    # Last event in rapid burst should reflect sliding window saturation
    last_event = events[-1]
    assert last_event.ml_features.numerical["count_2s"] > 1.0
    assert last_event.ml_features.numerical["serror_rate_2s"] == 1.0

    # Verify DoS alert correlation on port 80
    matched_alerts = [ev for ev in events if ev.ml_features.numerical["suricata_alert_present"] == 1.0]
    assert len(matched_alerts) >= 1
    flood_alert_ev = matched_alerts[0]
    assert flood_alert_ev.ml_features.numerical["suricata_block_action_present"] == 1.0
    alert_meta = flood_alert_ev.correlation_context.suricata_alerts[0]
    assert alert_meta.mitre_attack.technique_id == "T1498"
    assert alert_meta.mitre_attack.tactic == "Impact"


# -----------------------------------------------------------------------------
# 4. SCENARIO 4: SUSPICIOUS DNS VOLUME / EXFILTRATION
# -----------------------------------------------------------------------------
def test_scenario_4_dns_suspicious(tmp_path):
    """Category 4: Validate Scenario 4 (DNS Suspicious) query features, NXDOMAIN responses, and C2 alert."""
    scen_dir = str(tmp_path / "scenario_4")
    pcap_path = os.path.join(scen_dir, "dns_suspicious.pcap")
    zeek_dir = os.path.join(scen_dir, "zeek")
    eve_path = os.path.join(scen_dir, "eve.json")

    SyntheticTrafficGenerator.generate_pcap(SCENARIO_DNS_SUSPICIOUS, pcap_path)
    meta = SyntheticTrafficGenerator.generate_telemetry(SCENARIO_DNS_SUSPICIOUS, pcap_path, zeek_dir, eve_path)

    conn_recs = _load_json_lines(meta["conn_log"])
    dns_recs = _load_json_lines(meta["dns_log"])
    eve_recs = _load_json_lines(meta["eve_json"])

    associator = MultiLogEventAssociator()
    events = associator.associate_and_normalize(
        conn_records=conn_recs,
        dns_records=dns_recs,
        suricata_records=eve_recs,
    )

    assert len(events) == 4
    for ev in events:
        assert "dns" in ev.envelope.telemetry_types
        assert ev.correlation_context.dns_context is not None
        assert ev.correlation_context.dns_context.rcode_name == "NXDOMAIN"
        assert ev.ml_features.numerical["dns_query_len"] > 10.0

    # Suricata C2 alert matched
    c2_events = [ev for ev in events if ev.ml_features.numerical["suricata_alert_present"] == 1.0]
    assert len(c2_events) >= 1
    alert_meta = c2_events[0].correlation_context.suricata_alerts[0]
    assert alert_meta.mitre_attack.technique_id == "T1071.004"
    assert alert_meta.mitre_attack.tactic == "Command and Control"


# -----------------------------------------------------------------------------
# 5. SCENARIO 5: SLOW HTTP
# -----------------------------------------------------------------------------
def test_scenario_5_slow_http(tmp_path):
    """Category 5: Validate Scenario 5 (Slow HTTP) prolonged duration, S1 state, and Slowloris DoS alert."""
    scen_dir = str(tmp_path / "scenario_5")
    pcap_path = os.path.join(scen_dir, "slow_http.pcap")
    zeek_dir = os.path.join(scen_dir, "zeek")
    eve_path = os.path.join(scen_dir, "eve.json")

    SyntheticTrafficGenerator.generate_pcap(SCENARIO_SLOW_HTTP, pcap_path)
    meta = SyntheticTrafficGenerator.generate_telemetry(SCENARIO_SLOW_HTTP, pcap_path, zeek_dir, eve_path)

    conn_recs = _load_json_lines(meta["conn_log"])
    http_recs = _load_json_lines(meta["http_log"])
    eve_recs = _load_json_lines(meta["eve_json"])

    associator = MultiLogEventAssociator()
    events = associator.associate_and_normalize(
        conn_records=conn_recs,
        http_records=http_recs,
        suricata_records=eve_recs,
    )

    assert len(events) == 1
    ev = events[0]
    assert ev.normalized_flow.duration >= 3.0
    assert ev.normalized_flow.conn_state == "S1"
    assert ev.correlation_context.http_context.method == "POST"
    assert ev.ml_features.numerical["suricata_alert_present"] == 1.0
    assert ev.correlation_context.suricata_alerts[0].signature_id == 2005001
    assert ev.correlation_context.suricata_alerts[0].mitre_attack.technique_id == "T1499"


# -----------------------------------------------------------------------------
# 6. SCENARIO 6: MIXED TRAFFIC
# -----------------------------------------------------------------------------
def test_scenario_6_mixed_traffic(tmp_path):
    """Category 6: Validate Scenario 6 (Mixed Traffic) multi-protocol concurrent processing."""
    scen_dir = str(tmp_path / "scenario_6")
    pcap_path = os.path.join(scen_dir, "mixed.pcap")
    zeek_dir = os.path.join(scen_dir, "zeek")
    eve_path = os.path.join(scen_dir, "eve.json")

    SyntheticTrafficGenerator.generate_pcap(SCENARIO_MIXED_TRAFFIC, pcap_path)
    meta = SyntheticTrafficGenerator.generate_telemetry(SCENARIO_MIXED_TRAFFIC, pcap_path, zeek_dir, eve_path)

    conn_recs = _load_json_lines(meta["conn_log"])
    dns_recs = _load_json_lines(meta["dns_log"])
    http_recs = _load_json_lines(meta["http_log"])
    eve_recs = _load_json_lines(meta["eve_json"])

    associator = MultiLogEventAssociator()
    events = associator.associate_and_normalize(
        conn_records=conn_recs,
        dns_records=dns_recs,
        http_records=http_recs,
        suricata_records=eve_recs,
    )

    assert len(events) == 3
    # 1. HTTP flow
    http_ev = [e for e in events if "http" in e.envelope.telemetry_types][0]
    assert http_ev.normalized_flow.conn_state == "SF"
    assert http_ev.correlation_context.http_context.status_code == 200

    # 2. SYN scan probe
    scan_ev = [e for e in events if e.correlation_context.dst_port == 22][0]
    assert scan_ev.normalized_flow.conn_state == "S0"
    assert scan_ev.ml_features.numerical["suricata_alert_present"] == 1.0

    # 3. DNS query
    dns_ev = [e for e in events if "dns" in e.envelope.telemetry_types][0]
    assert dns_ev.correlation_context.dns_context.query == "test.corp"


# -----------------------------------------------------------------------------
# 7. TELEMETRY EXTRACTION ENGINE & BINARY PCAP VERIFICATION
# -----------------------------------------------------------------------------
def test_telemetry_extraction_engine(tmp_path):
    """Category 7: Verify libpcap 2.4 binary header and valid log generation for all 6 scenarios."""
    for scen in ALL_SCENARIOS:
        scen_dir = str(tmp_path / f"test_engine_{scen}")
        pcap_file = os.path.join(scen_dir, f"{scen}.pcap")
        zeek_dir = os.path.join(scen_dir, "zeek")
        eve_path = os.path.join(scen_dir, "eve.json")

        SyntheticTrafficGenerator.generate_pcap(scen, pcap_file)
        assert os.path.exists(pcap_file)
        assert os.path.getsize(pcap_file) > 24

        # Verify PCAP magic header (0xA1B2C3D4 or little-endian bytes)
        with open(pcap_file, "rb") as f:
            magic = f.read(4)
            assert magic in (b"\xd4\xc3\xb2\xa1", b"\xa1\xb2\xc3\xd4")

        meta = SyntheticTrafficGenerator.generate_telemetry(scen, pcap_file, zeek_dir, eve_path)
        assert os.path.exists(meta["conn_log"])
        assert os.path.getsize(meta["conn_log"]) > 0


# -----------------------------------------------------------------------------
# 8. COMMUNITY ID V1 CROSS-SENSOR CORRELATION
# -----------------------------------------------------------------------------
def test_community_id_cross_sensor_correlation(tmp_path):
    """Category 8: Verify exact match between Zeek and Suricata Community ID v1 hashes across TCP and UDP."""
    # TCP 5-tuple
    tcp_cid = compute_community_id_v1("10.0.0.5", "10.0.0.80", 50123, 80, "tcp")
    assert tcp_cid.startswith("1:")

    # UDP 5-tuple
    udp_cid = compute_community_id_v1("10.0.0.50", "10.0.0.53", 53500, 53, "udp")
    assert udp_cid.startswith("1:")

    # Verify Suricata parser resolves identical Community ID when field is omitted
    parser = SuricataEveParser()
    eve_raw = json.dumps({
        "timestamp": "2025-09-30T10:00:00.000000+0000",
        "flow_id": 123456,
        "event_type": "alert",
        "src_ip": "10.0.0.5",
        "src_port": 50123,
        "dest_ip": "10.0.0.80",
        "dest_port": 80,
        "proto": "TCP",
        "alert": {"signature_id": 200001, "signature": "Test Alert", "severity": 1},
    })
    rec = parser.parse_line(eve_raw)
    assert rec is not None
    assert rec["_resolved_community_id"] == tcp_cid


# -----------------------------------------------------------------------------
# 9. STANDALONE UNMATCHED SURICATA PRESERVATION E2E
# -----------------------------------------------------------------------------
def test_unmatched_suricata_preservation_e2e(tmp_path):
    """Category 9: Verify standalone emission of unmatched Suricata alerts with UNMATCHED status and no fabricated kinematics."""
    associator = MultiLogEventAssociator()

    conn_recs = [
        {
            "ts": 1759233000.1,
            "uid": "C_MATCHED_1",
            "id.orig_h": "10.0.0.1",
            "id.orig_p": 1111,
            "id.resp_h": "10.0.0.2",
            "id.resp_p": 80,
            "proto": "tcp",
            "conn_state": "SF",
        }
    ]
    eve_recs = [
        # Matched alert
        {
            "timestamp": "2025-09-30T10:00:00.000000+0000",
            "flow_id": 100,
            "event_type": "alert",
            "src_ip": "10.0.0.1",
            "src_port": 1111,
            "dest_ip": "10.0.0.2",
            "dest_port": 80,
            "proto": "TCP",
            "alert": {"signature_id": 2001, "signature": "Matched Alert", "severity": 1},
        },
        # Unmatched alert
        {
            "timestamp": "2025-09-30T10:00:01.000000+0000",
            "flow_id": 200,
            "event_type": "alert",
            "src_ip": "192.168.99.1",
            "src_port": 33333,
            "dest_ip": "10.0.0.50",
            "dest_port": 443,
            "proto": "TCP",
            "alert": {"signature_id": 2002, "signature": "Unmatched Alert", "severity": 2},
        },
    ]

    events = associator.associate_and_normalize(conn_records=conn_recs, suricata_records=eve_recs)
    assert len(events) == 2

    # Event 1: Matched flow
    ev_matched = [e for e in events if e.correlation_context.correlation_status == "MATCHED"][0]
    assert ev_matched.correlation_context.zeek_uid == "C_MATCHED_1"
    assert ev_matched.ml_features.numerical["suricata_alert_present"] == 1.0

    # Event 2: Standalone unmatched alert
    ev_unmatched = [e for e in events if e.correlation_context.correlation_status == "UNMATCHED"][0]
    assert ev_unmatched.correlation_context.association_reason == "suricata_standalone_unmatched"
    assert ev_unmatched.correlation_context.zeek_uid == "none"
    assert ev_unmatched.normalized_flow.duration == 0.0
    assert ev_unmatched.normalized_flow.src_bytes == 0
    assert ev_unmatched.normalized_flow.dst_bytes == 0
    assert ev_unmatched.normalized_flow.src_pkts == 0
    assert ev_unmatched.normalized_flow.dst_pkts == 0
    assert ev_unmatched.normalized_flow.flow_telemetry_available is False
    assert ev_unmatched.ml_features.numerical["total_bytes"] == 0.0
    assert len(ev_unmatched.correlation_context.suricata_alerts) == 1
    assert ev_unmatched.correlation_context.suricata_alerts[0].signature_id == 2002


# -----------------------------------------------------------------------------
# 10. 57 ML FEATURES CONTRACT COMPLIANCE & ZERO LEAKAGE AUDIT
# -----------------------------------------------------------------------------
def test_57_features_contract_compliance(tmp_path):
    """Category 10: Strict validation of 57 features, zero NaN/Inf, and zero identity/label leakage."""
    all_events: List[StandardizedNetworkEventV1] = []

    for scen in ALL_SCENARIOS:
        scen_dir = str(tmp_path / f"test_features_{scen}")
        pcap_file = os.path.join(scen_dir, f"{scen}.pcap")
        zeek_dir = os.path.join(scen_dir, "zeek")
        eve_path = os.path.join(scen_dir, "eve.json")

        SyntheticTrafficGenerator.generate_pcap(scen, pcap_file)
        meta = SyntheticTrafficGenerator.generate_telemetry(scen, pcap_file, zeek_dir, eve_path)

        associator = MultiLogEventAssociator()
        events = associator.associate_and_normalize(
            conn_records=_load_json_lines(meta["conn_log"]),
            dns_records=_load_json_lines(meta["dns_log"]),
            http_records=_load_json_lines(meta["http_log"]),
            ssl_records=_load_json_lines(meta["ssl_log"]),
            suricata_records=_load_json_lines(meta["eve_json"]),
        )
        all_events.extend(events)

    assert len(all_events) >= 60

    # Identity and label leakage banned tokens
    banned_tokens = {"10.0.", "192.168.", "C_HTTP", "C_SCAN", "C_FLOOD", "C_DNS", "C_SLOW", "ET SCAN", "ET DOS"}

    for ev in all_events:
        num = ev.ml_features.numerical
        cat = ev.ml_features.categorical

        # Dimensionality check: exactly 57 features
        total_feats = len(num) + len(cat)
        assert total_feats == 57, f"Expected 57 features, got {total_feats}"

        # Numerical integrity
        for k, v in num.items():
            assert isinstance(v, (int, float)), f"Feature {k} must be float/int, got {type(v)}"
            assert not math.isnan(float(v)), f"Feature {k} has NaN"
            assert not math.isinf(float(v)), f"Feature {k} has Inf"

        # Categorical integrity & Leakage check
        for k, v in cat.items():
            assert isinstance(v, str), f"Categorical {k} must be string, got {type(v)}"
            v_lower = v.lower()
            for token in banned_tokens:
                assert token.lower() not in v_lower, f"Leakage detected in feature {k}: value='{v}' contains '{token}'"


# -----------------------------------------------------------------------------
# 11. STREAMING REPLAY WITH DELAYS & PARTIAL LINE WRITES
# -----------------------------------------------------------------------------
def test_streaming_replay_delays_and_partial_writes(tmp_path):
    """Category 11: Validate streaming ingestion handles partial line writes and delays without drop or crash."""
    zeek_dir = str(tmp_path / "streaming_partial")
    checkpoint_dir = str(tmp_path / "checkpoints_partial")
    dlq_dir = str(tmp_path / "dlq_partial")
    os.makedirs(zeek_dir, exist_ok=True)
    conn_path = os.path.join(zeek_dir, "conn.log")

    coordinator = StreamingCoordinator(
        zeek_dir=zeek_dir,
        checkpoint_dir=checkpoint_dir,
        dlq_dir=dlq_dir,
    )

    # 1. Partial write (incomplete JSON record without newline)
    with open(conn_path, "w", encoding="utf-8") as f:
        f.write('{"ts": 1759233000.1, "uid": "C_STREAM_PARTIAL", "id.orig_h": "10.0.0.1"')
        f.flush()

    events_poll_1 = coordinator.poll_and_process(drain_all=True)
    assert len(events_poll_1) == 0

    # 2. Complete write with closing fields and newline
    with open(conn_path, "a", encoding="utf-8") as f:
        f.write(', "id.orig_p": 1234, "id.resp_h": "10.0.0.80", "id.resp_p": 80, "proto": "tcp", "conn_state": "SF"}\n')
        f.flush()

    events_poll_2 = coordinator.poll_and_process(drain_all=True)
    assert len(events_poll_2) == 1
    assert events_poll_2[0].correlation_context.zeek_uid == "C_STREAM_PARTIAL"


# -----------------------------------------------------------------------------
# 12. STREAMING ACTIVE LOG ROTATION
# -----------------------------------------------------------------------------
def test_streaming_log_rotation(tmp_path):
    """Category 12: Validate seamless streaming ingestion across active log rotations."""
    zeek_dir = str(tmp_path / "streaming_rotation")
    checkpoint_dir = str(tmp_path / "checkpoints_rotation")
    dlq_dir = str(tmp_path / "dlq_rotation")
    os.makedirs(zeek_dir, exist_ok=True)
    conn_path = os.path.join(zeek_dir, "conn.log")

    coordinator = StreamingCoordinator(
        zeek_dir=zeek_dir,
        checkpoint_dir=checkpoint_dir,
        dlq_dir=dlq_dir,
    )

    # Write initial 2 records
    with open(conn_path, "w", encoding="utf-8") as f:
        f.write(json.dumps({"ts": 1759233001.0, "uid": "C_ROT_1", "id.orig_h": "10.0.0.1", "id.orig_p": 1000, "id.resp_h": "10.0.0.2", "id.resp_p": 80, "proto": "tcp", "conn_state": "SF"}) + "\n")
        f.write(json.dumps({"ts": 1759233001.5, "uid": "C_ROT_2", "id.orig_h": "10.0.0.1", "id.orig_p": 1001, "id.resp_h": "10.0.0.2", "id.resp_p": 80, "proto": "tcp", "conn_state": "SF"}) + "\n")

    events_1 = coordinator.poll_and_process(drain_all=True)
    assert len(events_1) == 2

    # Rotate file: conn.log -> conn.log.1 and create brand new conn.log
    rotated_path = os.path.join(zeek_dir, "conn.log.1")
    os.replace(conn_path, rotated_path)

    # Write 2 new records to fresh conn.log
    with open(conn_path, "w", encoding="utf-8") as f:
        f.write(json.dumps({"ts": 1759233002.0, "uid": "C_ROT_3", "id.orig_h": "10.0.0.1", "id.orig_p": 1002, "id.resp_h": "10.0.0.2", "id.resp_p": 80, "proto": "tcp", "conn_state": "SF"}) + "\n")
        f.write(json.dumps({"ts": 1759233002.5, "uid": "C_ROT_4", "id.orig_h": "10.0.0.1", "id.orig_p": 1003, "id.resp_h": "10.0.0.2", "id.resp_p": 80, "proto": "tcp", "conn_state": "SF"}) + "\n")

    events_2 = coordinator.poll_and_process(drain_all=True)
    assert len(events_2) == 2
    uids_2 = [e.correlation_context.zeek_uid for e in events_2]
    assert uids_2 == ["C_ROT_3", "C_ROT_4"]


# -----------------------------------------------------------------------------
# 13. RESTART AND CHECKPOINT RECOVERY
# -----------------------------------------------------------------------------
def test_checkpoint_recovery_and_restart(tmp_path):
    """Category 13: Validate coordinator process restart, offset restoration, and zero duplicate emissions."""
    zeek_dir = str(tmp_path / "streaming_restart")
    checkpoint_dir = str(tmp_path / "checkpoints_restart")
    dlq_dir = str(tmp_path / "dlq_restart")
    os.makedirs(zeek_dir, exist_ok=True)
    conn_path = os.path.join(zeek_dir, "conn.log")

    coord_1 = StreamingCoordinator(
        zeek_dir=zeek_dir,
        checkpoint_dir=checkpoint_dir,
        dlq_dir=dlq_dir,
    )

    with open(conn_path, "w", encoding="utf-8") as f:
        for i in range(3):
            f.write(json.dumps({"ts": 1759233000.0 + i, "uid": f"C_CRASH_{i}", "id.orig_h": "10.0.0.1", "id.orig_p": 2000 + i, "id.resp_h": "10.0.0.2", "id.resp_p": 80, "proto": "tcp", "conn_state": "SF"}) + "\n")

    evs_1 = coord_1.poll_and_process(drain_all=True)
    assert len(evs_1) == 3

    # Destroy coordinator 1 and start fresh coordinator 2 from same checkpoint_dir
    del coord_1

    coord_2 = StreamingCoordinator(
        zeek_dir=zeek_dir,
        checkpoint_dir=checkpoint_dir,
        dlq_dir=dlq_dir,
    )

    # Immediately poll: should produce 0 events (saved offset respected)
    evs_empty = coord_2.poll_and_process(drain_all=True)
    assert len(evs_empty) == 0

    # Append 2 new records
    with open(conn_path, "a", encoding="utf-8") as f:
        for i in range(3, 5):
            f.write(json.dumps({"ts": 1759233000.0 + i, "uid": f"C_CRASH_{i}", "id.orig_h": "10.0.0.1", "id.orig_p": 2000 + i, "id.resp_h": "10.0.0.2", "id.resp_p": 80, "proto": "tcp", "conn_state": "SF"}) + "\n")

    evs_2 = coord_2.poll_and_process(drain_all=True)
    assert len(evs_2) == 2
    assert [e.correlation_context.zeek_uid for e in evs_2] == ["C_CRASH_3", "C_CRASH_4"]


# -----------------------------------------------------------------------------
# 14. EXACT EVENT LOSS ACCOUNTING MATRIX AUDIT
# -----------------------------------------------------------------------------
def test_exact_event_loss_audit_accounting(tmp_path):
    """
    Category 14: Strict event loss accounting verification.
    Equation: raw = parsed + DLQ; emitted = matched_flows + standalone_unmatched - duplicates.
    Zero unexplained event loss invariant.
    """
    dlq_dir = str(tmp_path / "dlq_audit")
    os.makedirs(dlq_dir, exist_ok=True)
    zeek_dlq = os.path.join(dlq_dir, "zeek_dlq.jsonl")
    suricata_dlq = os.path.join(dlq_dir, "suricata_dlq.jsonl")

    zeek_parser = ZeekJsonParser(dlq_path=zeek_dlq)
    suricata_parser = SuricataEveParser(dlq_path=suricata_dlq)

    # 1. 20 raw Zeek lines (18 valid, 2 malformed)
    zeek_lines = []
    for i in range(18):
        zeek_lines.append(json.dumps({
            "ts": 1759233000.0 + i,
            "uid": f"C_AUDIT_{i:02d}",
            "id.orig_h": "10.0.0.1",
            "id.orig_p": 3000 + i,
            "id.resp_h": "10.0.0.2",
            "id.resp_p": 80,
            "proto": "tcp",
            "conn_state": "SF",
        }))
    zeek_lines.append("{MALFORMED_JSON_LINE_1")
    zeek_lines.append("{MALFORMED_JSON_LINE_2")

    # 2. 10 raw Suricata lines (8 valid, 2 malformed)
    suricata_lines = []
    # 5 matching Zeek flows
    for i in range(5):
        suricata_lines.append(json.dumps({
            "timestamp": "2025-09-30T10:00:00.000000+0000",
            "flow_id": 1000 + i,
            "event_type": "alert",
            "src_ip": "10.0.0.1",
            "src_port": 3000 + i,
            "dest_ip": "10.0.0.2",
            "dest_port": 80,
            "proto": "TCP",
            "alert": {"signature_id": 3000 + i, "signature": f"Audit Alert {i}", "severity": 2},
        }))
    # 2 distinct unmatched alerts
    suricata_lines.append(json.dumps({
        "timestamp": "2025-09-30T10:00:05.000000+0000",
        "flow_id": 9001,
        "event_type": "alert",
        "src_ip": "172.16.0.1",
        "src_port": 50001,
        "dest_ip": "192.168.1.50",
        "dest_port": 443,
        "proto": "TCP",
        "alert": {"signature_id": 9001, "signature": "Unmatched Distinct 1", "severity": 1},
    }))
    suricata_lines.append(json.dumps({
        "timestamp": "2025-09-30T10:00:06.000000+0000",
        "flow_id": 9002,
        "event_type": "alert",
        "src_ip": "172.16.0.2",
        "src_port": 50002,
        "dest_ip": "192.168.1.50",
        "dest_port": 443,
        "proto": "TCP",
        "alert": {"signature_id": 9002, "signature": "Unmatched Distinct 2", "severity": 1},
    }))
    # 1 duplicate of unmatched alert 1 (same flow)
    suricata_lines.append(json.dumps({
        "timestamp": "2025-09-30T10:00:07.000000+0000",
        "flow_id": 9001,
        "event_type": "alert",
        "src_ip": "172.16.0.1",
        "src_port": 50001,
        "dest_ip": "192.168.1.50",
        "dest_port": 443,
        "proto": "TCP",
        "alert": {"signature_id": 9001, "signature": "Unmatched Distinct 1 Dup", "severity": 1},
    }))
    # 2 malformed lines
    suricata_lines.append("MALFORMED_SURICATA_RECORD_1")
    suricata_lines.append("MALFORMED_SURICATA_RECORD_2")

    # Parse Zeek
    parsed_zeek = []
    for line in zeek_lines:
        r = zeek_parser.parse_line(line)
        if r:
            parsed_zeek.append(r)

    # Parse Suricata
    parsed_suricata = []
    for line in suricata_lines:
        r = suricata_parser.parse_line(line)
        if r:
            parsed_suricata.append(r)

    # Invariants for Parsers
    assert len(zeek_lines) == 20
    assert len(parsed_zeek) == 18
    assert zeek_parser.rejected_count == 2
    assert len(zeek_lines) == len(parsed_zeek) + zeek_parser.rejected_count

    assert len(suricata_lines) == 10
    assert len(parsed_suricata) == 8
    assert suricata_parser.rejected_count == 2
    assert len(suricata_lines) == len(parsed_suricata) + suricata_parser.rejected_count

    # Correlate and Normalize
    associator = MultiLogEventAssociator()
    emitted_events = associator.associate_and_normalize(
        conn_records=parsed_zeek,
        suricata_records=parsed_suricata,
    )

    # 18 Zeek flows + 2 distinct standalone Suricata alerts = 20 emitted events
    assert len(emitted_events) == 20
    matched_flow_events = [
        e for e in emitted_events 
        if e.correlation_context.zeek_uid != "none" and e.ml_features.numerical["suricata_alert_present"] == 1.0
    ]
    unmatched_flow_events = [
        e for e in emitted_events 
        if e.correlation_context.zeek_uid != "none" and e.ml_features.numerical["suricata_alert_present"] == 0.0
    ]
    standalone_alert_events = [
        e for e in emitted_events 
        if e.correlation_context.zeek_uid == "none"
    ]

    assert len(matched_flow_events) == 5
    assert len(unmatched_flow_events) == 13
    assert len(standalone_alert_events) == 2

    # Verify zero unexplained event loss
    total_expected_emitted = len(parsed_zeek) + len(standalone_alert_events)
    assert len(emitted_events) == total_expected_emitted


# -----------------------------------------------------------------------------
# 15. 12-CASE FAILURE INJECTION & RESILIENCE SUITE
# -----------------------------------------------------------------------------
def test_failure_injection_suite_12_cases(tmp_path):
    """Category 15: Rigorous 12-case failure injection verifying graceful degradation and zero uncaught crashes."""
    dlq_dir = str(tmp_path / "dlq_failure_injection")
    os.makedirs(dlq_dir, exist_ok=True)
    zeek_dlq = os.path.join(dlq_dir, "z_dlq.jsonl")
    eve_dlq = os.path.join(dlq_dir, "e_dlq.jsonl")

    z_parser = ZeekJsonParser(dlq_path=zeek_dlq)
    s_parser = SuricataEveParser(dlq_path=eve_dlq)

    # Case 1: Malformed JSON syntax in conn.log
    assert z_parser.parse_line("{invalid json syntax,") is None
    assert z_parser.rejected_count == 1

    # Case 2: Malformed JSON syntax in eve.json
    assert s_parser.parse_line("{unclosed quote: 123") is None
    assert s_parser.rejected_count == 1

    # Case 3: Truncated log file mid-line handled cleanly by FileTailer
    tail_file = str(tmp_path / "trunc.log")
    with open(tail_file, "w", encoding="utf-8") as f:
        f.write('{"ts": 12345, "uid": "C1"')  # No newline
    tailer = FileTailer(tail_file)
    lines = tailer.read_new_lines()
    assert len(lines) == 0  # Incomplete line buffered, not emitted

    # Case 4: Missing log files handled gracefully
    coord_missing = StreamingCoordinator(
        zeek_dir=str(tmp_path / "non_existent_dir"),
        checkpoint_dir=str(tmp_path / "cp_missing"),
    )
    evs_missing = coord_missing.poll_and_process()
    assert len(evs_missing) == 0

    # Case 5: Empty files produce zero events without crashing
    empty_file = str(tmp_path / "empty.log")
    with open(empty_file, "w", encoding="utf-8") as f:
        pass
    assert FileTailer(empty_file).read_new_lines() == []

    # Case 6: Corrupted checkpoint JSON safely resets to offset 0
    cp_corrupt = str(tmp_path / "corrupt_cp.json")
    with open(cp_corrupt, "w", encoding="utf-8") as f:
        f.write("{THIS_IS_CORRUPTED_JSON")
    tailer_cp = FileTailer(empty_file, checkpoint_path=cp_corrupt)
    assert tailer_cp.offset == 0

    # Case 7: Duplicate Zeek flow UIDs handled deterministically
    associator = MultiLogEventAssociator()
    dup_conns = [
        {"ts": 1759233000.0, "uid": "C_DUP_1", "id.orig_h": "10.0.0.1", "id.orig_p": 1234, "id.resp_h": "10.0.0.2", "id.resp_p": 80, "proto": "tcp", "conn_state": "SF"},
        {"ts": 1759233000.1, "uid": "C_DUP_1", "id.orig_h": "10.0.0.1", "id.orig_p": 1234, "id.resp_h": "10.0.0.2", "id.resp_p": 80, "proto": "tcp", "conn_state": "SF"},
    ]
    evs_dup = associator.associate_and_normalize(dup_conns)
    assert len(evs_dup) == 2

    # Case 8: Duplicate Suricata alerts grouped without duplicating events
    dup_alerts = [
        {"timestamp": "2025-09-30T10:00:00.000000+0000", "flow_id": 555, "event_type": "alert", "src_ip": "1.1.1.1", "src_port": 10, "dest_ip": "2.2.2.2", "dest_port": 20, "proto": "TCP", "alert": {"signature_id": 1, "signature": "A", "severity": 1}},
        {"timestamp": "2025-09-30T10:00:01.000000+0000", "flow_id": 555, "event_type": "alert", "src_ip": "1.1.1.1", "src_port": 10, "dest_ip": "2.2.2.2", "dest_port": 20, "proto": "TCP", "alert": {"signature_id": 1, "signature": "A", "severity": 1}},
    ]
    evs_alert_dup = associator.associate_and_normalize([], suricata_records=dup_alerts)
    assert len(evs_alert_dup) == 1  # Grouped into single standalone event

    # Case 9: Late-arriving events outside watermark window
    metrics = StreamingMetrics()
    buffer = BoundedEventTimeBuffer(max_buffer_size=10, max_lateness_seconds=5.0, metrics=metrics)
    buffer.push({"ts": 100.0, "uid": "C_EARLY"})
    buffer.emit_ready(watermark_delay=0.0)  # Advances watermark to 100.0
    buffer.push({"ts": 90.0, "uid": "C_LATE"})  # 90.0 < 100.0 - 5.0 -> dropped
    assert metrics.late_events == 1

    # Case 10: Backpressure bounded buffer overflow
    buffer_small = BoundedEventTimeBuffer(max_buffer_size=2, metrics=metrics)
    buffer_small.push({"ts": 1.0, "uid": "C_B1"})
    buffer_small.push({"ts": 2.0, "uid": "C_B2"})
    buffer_small.push({"ts": 3.0, "uid": "C_B3"})  # Exceeds max_buffer_size 2
    assert metrics.dropped_events_backpressure >= 1

    # Case 11: Missing Community ID in Suricata handled cleanly
    alert_no_cid = {
        "timestamp": "2025-09-30T10:00:00.000000+0000",
        "flow_id": 777,
        "event_type": "alert",
        "src_ip": "10.10.10.10",
        "src_port": 4444,
        "dest_ip": "20.20.20.20",
        "dest_port": 8888,
        "proto": "TCP",
        "alert": {"signature_id": 888, "signature": "No CID", "severity": 2},
    }
    rec_cid = s_parser.parse_line(json.dumps(alert_no_cid))
    assert rec_cid is not None
    assert rec_cid["_resolved_community_id"].startswith("1:")

    # Case 12: Non-numeric port specifications routed to DLQ
    alert_bad_port = {
        "timestamp": "2025-09-30T10:00:00.000000+0000",
        "event_type": "alert",
        "src_ip": "1.2.3.4",
        "src_port": "INVALID_PORT",
        "dest_ip": "5.6.7.8",
        "dest_port": 80,
    }
    assert s_parser.parse_line(json.dumps(alert_bad_port)) is None
    assert s_parser.rejected_count >= 2


# -----------------------------------------------------------------------------
# 16. DETERMINISTIC EVENT-TIME SLIDING-WINDOW CALCULATIONS
# -----------------------------------------------------------------------------
def test_deterministic_event_time_windowing(tmp_path):
    """Category 16: Verify window behavioral features are deterministic and independent of ingestion order."""
    records = [
        {"ts": 1759233001.0, "uid": "C1", "id.orig_h": "10.0.0.1", "id.orig_p": 1000, "id.resp_h": "10.0.0.2", "id.resp_p": 80, "proto": "tcp", "conn_state": "S0"},
        {"ts": 1759233001.2, "uid": "C2", "id.orig_h": "10.0.0.1", "id.orig_p": 1001, "id.resp_h": "10.0.0.2", "id.resp_p": 80, "proto": "tcp", "conn_state": "S0"},
        {"ts": 1759233001.5, "uid": "C3", "id.orig_h": "10.0.0.1", "id.orig_p": 1002, "id.resp_h": "10.0.0.2", "id.resp_p": 80, "proto": "tcp", "conn_state": "S0"},
        {"ts": 1759233001.8, "uid": "C4", "id.orig_h": "10.0.0.1", "id.orig_p": 1003, "id.resp_h": "10.0.0.2", "id.resp_p": 80, "proto": "tcp", "conn_state": "SF"},
    ]

    # Order A: In chronological order
    assoc_a = MultiLogEventAssociator(window_seconds=2.0)
    events_a = assoc_a.associate_and_normalize(records)

    # Order B: Shuffled order
    shuffled_records = [records[2], records[0], records[3], records[1]]
    assoc_b = MultiLogEventAssociator(window_seconds=2.0)
    events_b = assoc_b.associate_and_normalize(shuffled_records)

    # Both must sort by event-time and compute identical count_2s and serror_rate_2s
    assert len(events_a) == len(events_b) == 4
    for ev_a, ev_b in zip(events_a, events_b):
        assert ev_a.correlation_context.zeek_uid == ev_b.correlation_context.zeek_uid
        assert ev_a.ml_features.numerical["count_2s"] == ev_b.ml_features.numerical["count_2s"]
        assert ev_a.ml_features.numerical["serror_rate_2s"] == ev_b.ml_features.numerical["serror_rate_2s"]


# -----------------------------------------------------------------------------
# 17. PERFORMANCE BASELINE & THROUGHPUT BENCHMARKS
# -----------------------------------------------------------------------------
def test_performance_baseline_benchmarks(tmp_path):
    """
    Category 17: Measure EPS, latency (ms), queue depth, and correlation across Small, Medium, Large datasets.
    Assert EPS > 1,000 and latency < 2.0 ms per flow.
    """
    scales = [
        ("Small", 10),
        ("Medium", 100),
        ("Large", 1000),
    ]

    bench_results = {}

    for name, flow_count in scales:
        scale_dir = str(tmp_path / f"bench_{name}")
        meta = SyntheticTrafficGenerator.generate_benchmark_dataset(flow_count, scale_dir)

        conn_recs = _load_json_lines(meta["conn_log"])
        dns_recs = _load_json_lines(meta["dns_log"])
        http_recs = _load_json_lines(meta["http_log"])
        eve_recs = _load_json_lines(meta["eve_json"])

        associator = MultiLogEventAssociator()

        t_start = time.perf_counter()
        events = associator.associate_and_normalize(
            conn_records=conn_recs,
            dns_records=dns_recs,
            http_records=http_recs,
            suricata_records=eve_recs,
        )
        t_elapsed = time.perf_counter() - t_start

        eps = len(events) / t_elapsed if t_elapsed > 0 else 999999.0
        latency_ms = (t_elapsed / len(events)) * 1000.0 if len(events) > 0 else 0.0

        bench_results[name] = {
            "flow_count": flow_count,
            "events_emitted": len(events),
            "elapsed_sec": t_elapsed,
            "eps": eps,
            "latency_ms": latency_ms,
        }

        # Verification thresholds
        assert len(events) == flow_count
        assert eps >= 1000.0, f"Expected EPS >= 1000 for {name}, got {eps:.1f}"
        assert latency_ms <= 2.0, f"Expected latency <= 2.0ms for {name}, got {latency_ms:.3f}ms"


# -----------------------------------------------------------------------------
# 18. FULL REGRESSION VERIFICATION (MILESTONES 1 TO 6)
# -----------------------------------------------------------------------------
def test_regression_milestones_1_to_6(tmp_path):
    """Category 18: Guarantee zero functional regression across all Milestones 1 to 6."""
    _test_milestone1(tmp_path)
    _test_dns(tmp_path)
    _test_http(tmp_path)
    _test_ssl(tmp_path)
    _test_suricata(tmp_path)
    _test_zeek_suricata()
    _test_cicids_loading()
    _test_label_norm()
    _test_file_reading(tmp_path)
    _test_event_ordering()
    _test_unmatched_suricata()
