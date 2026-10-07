"""
Unit & Integration Tests for Layer 1 Milestone 3:
Suricata EVE Ingestion, Community ID Fusion, Multi-Alert Handling, & Quality Auditing
=====================================================================================
"""

import json
import os
import pytest
from typing import Any

from src.layer1_telemetry.contracts.canonical_flow import (
    StandardizedNetworkEventV1,
    SuricataInvestigationContext,
)
from src.layer1_telemetry.normalizers.multi_log_associator import MultiLogEventAssociator
from src.layer1_telemetry.normalizers.zeek_normalizer import compute_community_id_v1
from src.layer1_telemetry.parsers.suricata_parser import SuricataEveParser
from src.layer1_telemetry.validation.quality_metrics import TelemetryQualityReporter
from tests.test_milestone1 import test_end_to_end_milestone1 as _test_milestone1
from tests.test_milestone2 import (
    test_dns_parser_and_dlq as _test_dns,
    test_http_parser_and_dlq as _test_http,
    test_ssl_parser_and_dlq as _test_ssl,
)


def test_suricata_parser(tmp_path):
    dlq_file = str(tmp_path / "suricata_dlq.jsonl")
    parser = SuricataEveParser(dlq_path=dlq_file)

    valid_flow_json = json.dumps({
        "timestamp": "2025-09-30T11:50:00.150000+0000",
        "flow_id": 9812739182371,
        "event_type": "flow",
        "src_ip": "10.0.0.5",
        "src_port": 51234,
        "dest_ip": "10.0.0.80",
        "dest_port": 80,
        "proto": "TCP"
    })
    rec = parser.parse_line(valid_flow_json, line_no=1)
    assert rec is not None
    assert parser.parsed_count == 1
    assert parser.flow_count == 1
    assert parser.rejected_count == 0
    assert rec["_resolved_community_id"].startswith("1:")


def test_suricata_dlq(tmp_path):
    dlq_file = str(tmp_path / "suricata_dlq.jsonl")
    parser = SuricataEveParser(dlq_path=dlq_file)

    # 1. Invalid JSON syntax
    res1 = parser.parse_line("{bad_json_not_terminated", line_no=1)
    assert res1 is None
    assert parser.rejected_count == 1

    # 2. Missing required base keys (missing dest_ip & proto)
    res2 = parser.parse_line(json.dumps({"timestamp": "2025-09-30T11:50:00Z", "event_type": "alert", "src_ip": "10.0.0.1"}), line_no=2)
    assert res2 is None
    assert parser.rejected_count == 2

    # 3. Invalid port type
    res3 = parser.parse_line(json.dumps({
        "timestamp": "2025-09-30T11:50:00Z",
        "event_type": "alert",
        "src_ip": "10.0.0.1",
        "dest_ip": "10.0.0.2",
        "src_port": "not-a-port",
        "dest_port": 80,
        "proto": "tcp"
    }), line_no=3)
    assert res3 is None
    assert parser.rejected_count == 3

    assert os.path.exists(dlq_file)
    with open(dlq_file, "r", encoding="utf-8") as f:
        dlq_entries = [json.loads(line) for line in f]
    assert len(dlq_entries) == 3
    assert dlq_entries[0]["error_type"] == "json_decode_error"
    assert dlq_entries[1]["error_type"] == "missing_mandatory_fields"
    assert dlq_entries[2]["error_type"] == "type_error"


def test_suricata_alert_extraction():
    alert_record = {
        "timestamp": "2025-09-30T11:50:01.010000+0000",
        "flow_id": 1827364519283,
        "event_type": "alert",
        "src_ip": "192.168.1.200",
        "src_port": 60101,
        "dest_ip": "10.0.0.80",
        "dest_port": 21,
        "proto": "TCP",
        "_resolved_community_id": "1:H8UEIthIFI7XzEXZ65UDwx4ngiM=",
        "alert": {
            "action": "allowed",
            "gid": 1,
            "signature_id": 2001219,
            "rev": 4,
            "signature": "ET SCAN Potential FTP Brute Force Attempt",
            "category": "Attempted Information Leak",
            "severity": 1,
            "metadata": {
                "mitre_tactic_id": ["TA0007"],
                "mitre_tactic_name": ["Discovery"],
                "mitre_technique_id": ["T1046"],
                "mitre_technique_name": ["Network Service Scanning"]
            }
        }
    }

    ctx = SuricataEveParser.extract_alert_context(alert_record)
    assert ctx is not None
    assert ctx.signature_id == 2001219
    assert ctx.signature == "ET SCAN Potential FTP Brute Force Attempt"
    assert ctx.severity == 1
    assert ctx.action == "allowed"
    assert ctx.community_id == "1:H8UEIthIFI7XzEXZ65UDwx4ngiM="
    assert ctx.mitre_attack is not None
    assert ctx.mitre_attack.technique_id == "T1046"
    assert "Discovery" in ctx.mitre_attack.tactic


def test_suricata_multiple_alerts():
    associator = MultiLogEventAssociator()

    # 1 TCP connection probe to port 22
    conn_rec = {
        "ts": 1759233001.025,
        "uid": "C_SSH_TEST",
        "id.orig_h": "192.168.1.200",
        "id.orig_p": 60102,
        "id.resp_h": "10.0.0.80",
        "id.resp_p": 22,
        "proto": "tcp",
        "conn_state": "S0"
    }

    # Same flow triggers two distinct Suricata rules
    comm_id = compute_community_id_v1("192.168.1.200", "10.0.0.80", 60102, 22, "tcp")
    suricata_recs = [
        {
            "timestamp": "2025-09-30T11:50:01.025000+0000",
            "flow_id": 2837461928374,
            "event_type": "alert",
            "src_ip": "192.168.1.200",
            "src_port": 60102,
            "dest_ip": "10.0.0.80",
            "dest_port": 22,
            "proto": "TCP",
            "community_id": comm_id,
            "alert": {
                "action": "allowed",
                "signature_id": 2001220,
                "signature": "ET SCAN Suspicious Inbound SSH Probe",
                "category": "Potentially Bad Traffic",
                "severity": 2
            }
        },
        {
            "timestamp": "2025-09-30T11:50:01.028000+0000",
            "flow_id": 2837461928374,
            "event_type": "alert",
            "src_ip": "192.168.1.200",
            "src_port": 60102,
            "dest_ip": "10.0.0.80",
            "dest_port": 22,
            "proto": "TCP",
            "community_id": comm_id,
            "alert": {
                "action": "blocked",
                "signature_id": 2013028,
                "signature": "ET POLICY Outdated SSH Client",
                "category": "Policy Violation",
                "severity": 1
            }
        }
    ]

    events = associator.associate_and_normalize(
        conn_records=[conn_rec],
        suricata_records=suricata_recs
    )
    assert len(events) == 1
    ev = events[0]

    # Verify both alerts are preserved in investigation context
    assert len(ev.correlation_context.suricata_alerts) == 2
    sids = [a.signature_id for a in ev.correlation_context.suricata_alerts]
    assert 2001220 in sids
    assert 2013028 in sids

    # Verify aggregated ML features summarize multiple alerts correctly
    num = ev.ml_features.numerical
    assert num["suricata_alert_present"] == 1.0
    assert num["suricata_alert_count"] == 2.0
    assert num["suricata_high_severity_count"] == 1.0
    assert num["suricata_medium_severity_count"] == 1.0
    assert num["suricata_low_severity_count"] == 0.0
    assert num["suricata_unique_signature_count"] == 2.0
    assert num["suricata_unique_category_count"] == 2.0
    assert num["suricata_block_action_present"] == 1.0


def test_suricata_community_id_generation():
    # Test Community ID generation symmetry and protocol mapping
    cid1 = compute_community_id_v1("10.0.0.5", "10.0.0.80", 51234, 80, "tcp")
    # Reverse direction must produce the exact same community_id v1 hash
    cid2 = compute_community_id_v1("10.0.0.80", "10.0.0.5", 80, 51234, "tcp")
    assert cid1 == cid2
    assert cid1.startswith("1:")

    # UDP test
    u_cid1 = compute_community_id_v1("10.0.0.5", "10.0.0.53", 55111, 53, "udp")
    u_cid2 = compute_community_id_v1("10.0.0.53", "10.0.0.5", 53, 55111, "udp")
    assert u_cid1 == u_cid2


def test_zeek_suricata_matching():
    associator = MultiLogEventAssociator()

    conn_rec = {
        "ts": 1759233001.01,
        "uid": "C_ZEEK_MATCH",
        "id.orig_h": "192.168.1.200",
        "id.orig_p": 60101,
        "id.resp_h": "10.0.0.80",
        "id.resp_p": 21,
        "proto": "tcp",
        "conn_state": "S0"
    }

    suricata_rec = {
        "timestamp": "2025-09-30T11:50:01.010000+0000",
        "flow_id": 1827364519283,
        "event_type": "alert",
        "src_ip": "192.168.1.200",
        "src_port": 60101,
        "dest_ip": "10.0.0.80",
        "dest_port": 21,
        "proto": "TCP",
        "alert": {
            "action": "allowed",
            "signature_id": 2001219,
            "signature": "ET SCAN Potential FTP Brute Force Attempt",
            "category": "Attempted Information Leak",
            "severity": 1
        }
    }

    events = associator.associate_and_normalize(
        conn_records=[conn_rec],
        suricata_records=[suricata_rec]
    )
    ev = events[0]
    assert "suricata" in ev.envelope.sensors_contributing
    assert "alert" in ev.envelope.telemetry_types
    assert len(ev.correlation_context.suricata_alerts) == 1
    assert ev.ml_features.numerical["suricata_alert_present"] == 1.0
    assert associator.matched_suricata_count == 1
    assert associator.unmatched_suricata_count == 0


def test_unmatched_suricata_event():
    associator = MultiLogEventAssociator()

    conn_rec = {
        "ts": 1759233001.01,
        "uid": "C_FLOW_1",
        "id.orig_h": "10.0.0.5",
        "id.orig_p": 1234,
        "id.resp_h": "10.0.0.80",
        "id.resp_p": 80,
        "proto": "tcp",
        "conn_state": "SF"
    }

    # Suricata alert for unrelated flow (172.16.0.99 -> 10.0.0.99)
    unmatched_alert = {
        "timestamp": "2025-09-30T11:50:02.000000+0000",
        "event_type": "alert",
        "src_ip": "172.16.0.99",
        "src_port": 4444,
        "dest_ip": "10.0.0.99",
        "dest_port": 8080,
        "proto": "TCP",
        "alert": {
            "action": "allowed",
            "signature_id": 9999999,
            "signature": "Unmatched Alert",
            "severity": 1
        }
    }

    events = associator.associate_and_normalize(
        conn_records=[conn_rec],
        suricata_records=[unmatched_alert]
    )
    ev = events[0]
    # Zeek flow must not match unrelated alert
    assert "suricata" not in ev.envelope.sensors_contributing
    assert len(ev.correlation_context.suricata_alerts) == 0
    assert ev.ml_features.numerical["suricata_alert_present"] == 0.0

    # Quality counters reflect the unmatched event gracefully
    assert associator.matched_suricata_count == 0
    assert associator.unmatched_suricata_count == 1
    assert associator.suricata_association_rate_pct == 0.0


def test_suricata_context_leakage():
    """
    Task 15: Architectural safety check ensuring NO raw IPs, MACs, domain names,
    URLs, hostnames, SNIs, signatures, signature IDs, or flow IDs leak into ML features.
    """
    associator = MultiLogEventAssociator()

    conn_rec = {
        "ts": 1759233001.01,
        "uid": "C_TEST_LEAK",
        "id.orig_h": "192.168.1.200",
        "id.orig_p": 60101,
        "id.resp_h": "10.0.0.80",
        "id.resp_p": 21,
        "proto": "tcp",
        "conn_state": "S0"
    }
    suricata_rec = {
        "timestamp": "2025-09-30T11:50:01.010000+0000",
        "flow_id": 1827364519283,
        "event_type": "alert",
        "src_ip": "192.168.1.200",
        "src_port": 60101,
        "dest_ip": "10.0.0.80",
        "dest_port": 21,
        "proto": "TCP",
        "alert": {
            "action": "allowed",
            "signature_id": 2001219,
            "signature": "ET SCAN Potential FTP Brute Force Attempt",
            "category": "Attempted Information Leak",
            "severity": 1
        }
    }

    events = associator.associate_and_normalize(
        conn_records=[conn_rec],
        suricata_records=[suricata_rec]
    )
    ev = events[0]

    forbidden_values = {
        "192.168.1.200", "10.0.0.80", "C_TEST_LEAK", "1827364519283",
        "2001219", "ET SCAN Potential FTP Brute Force Attempt",
        "Attempted Information Leak"
    }

    # Recursive check over ml_features dictionary
    def check_no_leakage(obj: Any):
        if isinstance(obj, dict):
            for k, v in obj.items():
                assert str(k) not in forbidden_values, f"Forbidden key leaked in ml_features: {k}"
                check_no_leakage(v)
        elif isinstance(obj, (list, tuple, set)):
            for item in obj:
                check_no_leakage(item)
        else:
            assert str(obj) not in forbidden_values, f"Forbidden value leaked in ml_features: {obj}"

    check_no_leakage(ev.ml_features.numerical)
    check_no_leakage(ev.ml_features.categorical)


def test_feature_registry_compliance():
    registry_path = os.path.join(os.path.dirname(__file__), "..", "schemas", "feature_registry_v1.json")
    with open(registry_path, "r", encoding="utf-8") as f:
        registry = json.load(f)

    assert registry["version"] == "3.0.0"
    reg_features = registry["features"]
    assert len(reg_features) == 57

    associator = MultiLogEventAssociator()
    conn_rec = {
        "ts": 1759233000.1,
        "uid": "C_REG_TEST",
        "id.orig_h": "10.0.0.5",
        "id.orig_p": 51234,
        "id.resp_h": "10.0.0.80",
        "id.resp_p": 80,
        "proto": "tcp",
        "conn_state": "SF"
    }
    events = associator.associate_and_normalize(conn_records=[conn_rec])
    ev = events[0]
    all_features = {**ev.ml_features.numerical, **ev.ml_features.categorical}

    for entry in reg_features:
        name = entry["feature_name"]
        assert name in all_features, f"Missing registered feature: {name}"
        expected_type = entry["datatype"]
        val = all_features[name]
        if expected_type == "float":
            assert isinstance(val, (int, float)), f"Feature {name} not float"
        elif expected_type == "string":
            assert isinstance(val, str), f"Feature {name} not string"


def test_quality_metrics():
    reporter = TelemetryQualityReporter()
    reporter.record_parsed("conn", 5)
    reporter.record_parsed("suricata", 10)
    reporter.record_dlq("suricata", "corrupt_json", 2)
    reporter.record_suricata_telemetry(
        raw_count=12,
        parsed_count=10,
        dlq_count=2,
        alert_count=8,
        flow_count=2,
        matched_count=7,
        unmatched_count=3
    )

    d = reporter.to_dict()
    assert d["pipeline_summary"]["total_validly_parsed"] == 15
    assert d["pipeline_summary"]["total_dlq_rejected"] == 2
    assert d["suricata_telemetry"]["alerts"] == 8
    assert d["cross_sensor_correlation"]["community_id_matches"] == 7
    assert d["cross_sensor_correlation"]["association_rate_pct"] == 70.0

    summary_text = reporter.format_console_summary()
    assert "SURICATA TELEMETRY:" in summary_text
    assert "CORRELATION (ZEEK + SURICATA VIA COMMUNITY ID):" in summary_text


def test_malformed_eve_records(tmp_path):
    parser = SuricataEveParser(dlq_path=str(tmp_path / "suricata_dlq.jsonl"))

    # Empty string
    assert parser.parse_line("") is None
    # Commented line
    assert parser.parse_line("# comment line") is None
    # Non-dict JSON (array)
    assert parser.parse_line("[1, 2, 3]") is None
    # String JSON
    assert parser.parse_line('"just a string"') is None
    assert parser.rejected_count == 2  # arrays & strings trigger DLQ; empty & comments are ignored


def test_milestone1_regression(tmp_path):
    """Ensure complete Milestone 1 functionality remains 100% intact."""
    _test_milestone1(tmp_path)


def test_milestone2_regression(tmp_path):
    """Ensure complete Milestone 2 protocol parsers remain 100% intact."""
    _test_dns(tmp_path)
    _test_http(tmp_path)
    _test_ssl(tmp_path)
