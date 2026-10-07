"""
Unit & Integration Tests for Layer 1 Milestone 6:
Standalone Suricata Security Event Preservation, Schema Compatibility, & Correlation Tracking
=============================================================================================
"""

import json
import os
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
from src.layer1_telemetry.parsers.suricata_parser import SuricataEveParser
from src.layer1_telemetry.streaming.coordinator import StreamingCoordinator
from src.layer1_telemetry.streaming.metrics import StreamingMetrics
from src.layer1_telemetry.validation.quality_metrics import TelemetryQualityReporter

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


def test_unmatched_suricata_standalone_event():
    """Task 1 & 2: Verify an unmatched Suricata alert is emitted as a standalone StandardizedNetworkEventV1."""
    associator = MultiLogEventAssociator()

    alert_rec = {
        "timestamp": "2025-09-30T11:50:02.000000+0000",
        "flow_id": 99887766,
        "event_type": "alert",
        "src_ip": "192.168.1.105",
        "src_port": 54321,
        "dest_ip": "10.0.0.80",
        "dest_port": 80,
        "proto": "TCP",
        "alert": {
            "action": "allowed",
            "signature_id": 2001219,
            "signature": "ET SCAN Potential Vulnerability Scan",
            "category": "Attempted Information Leak",
            "severity": 1,
            "metadata": {
                "mitre_technique_id": ["T1046"],
                "mitre_tactic_name": ["Discovery"]
            }
        }
    }

    # Pass alert without any Zeek conn records
    events = associator.associate_and_normalize(
        conn_records=[],
        suricata_records=[alert_rec]
    )

    assert len(events) == 1
    ev = events[0]

    # Verify Envelope
    assert ev.envelope.sensors_contributing == ["suricata"]
    assert ev.envelope.telemetry_types == ["alert"]
    assert ev.envelope.schema_version == "1.0.0"

    # Verify Correlation Context
    assert ev.correlation_context.correlation_status == "UNMATCHED"
    assert ev.correlation_context.association_reason == "suricata_standalone_unmatched"
    assert ev.correlation_context.zeek_uid == "none"
    assert ev.correlation_context.src_ip == "192.168.1.105"
    assert ev.correlation_context.dst_ip == "10.0.0.80"
    assert ev.correlation_context.dst_port == 80
    assert len(ev.correlation_context.suricata_alerts) == 1

    alert_ctx = ev.correlation_context.suricata_alerts[0]
    assert alert_ctx.signature_id == 2001219
    assert alert_ctx.severity == 1
    assert alert_ctx.mitre_attack is not None
    assert alert_ctx.mitre_attack.technique_id == "T1046"

    # Verify counters
    assert associator.matched_suricata_count == 0
    assert associator.unmatched_suricata_count == 1
    assert associator.unmatched_emitted_count == 1


def test_matched_suricata_alert():
    """Task 4: Verify matched alert produces correlation_status='MATCHED'."""
    associator = MultiLogEventAssociator()

    conn_rec = {
        "ts": 1759233001.01,
        "uid": "C_MATCHED_1",
        "id.orig_h": "192.168.1.105",
        "id.orig_p": 54321,
        "id.resp_h": "10.0.0.80",
        "id.resp_p": 80,
        "proto": "tcp",
        "conn_state": "SF"
    }

    alert_rec = {
        "timestamp": "2025-09-30T11:50:01.010000+0000",
        "flow_id": 99887766,
        "event_type": "alert",
        "src_ip": "192.168.1.105",
        "src_port": 54321,
        "dest_ip": "10.0.0.80",
        "dest_port": 80,
        "proto": "TCP",
        "alert": {
            "action": "allowed",
            "signature_id": 2001219,
            "signature": "ET SCAN Test Alert",
            "severity": 2
        }
    }

    events = associator.associate_and_normalize(
        conn_records=[conn_rec],
        suricata_records=[alert_rec]
    )

    assert len(events) == 1
    ev = events[0]
    assert ev.correlation_context.correlation_status == "MATCHED"
    assert ev.correlation_context.association_reason == "zeek_suricata_community_id_match"
    assert "zeek" in ev.envelope.sensors_contributing
    assert "suricata" in ev.envelope.sensors_contributing
    assert ev.normalized_flow.flow_telemetry_available is True


def test_missing_transport_fields():
    """Task 1 & 6: Verify alerts with missing or zero ports/IPs do not crash normalizer."""
    associator = MultiLogEventAssociator()

    alert_rec = {
        "timestamp": "2025-09-30T11:50:02.000000+0000",
        "event_type": "alert",
        "src_ip": "10.0.0.1",
        "dest_ip": "10.0.0.2",
        "proto": "ICMP",
        # No src_port or dest_port (e.g. ICMP flood)
        "alert": {
            "action": "allowed",
            "signature_id": 2000001,
            "signature": "ICMP PING Flood",
            "severity": 3
        }
    }

    events = associator.associate_and_normalize(
        conn_records=[],
        suricata_records=[alert_rec]
    )

    assert len(events) == 1
    ev = events[0]
    assert ev.correlation_context.src_port == 0
    assert ev.correlation_context.dst_port == 0
    assert ev.normalized_flow.protocol_type == "icmp"
    assert ev.correlation_context.correlation_status == "UNMATCHED"


def test_missing_community_id():
    """Task 1 & 6: Verify missing community ID is safely computed or defaults to 'none'."""
    associator = MultiLogEventAssociator()

    # Alert without community_id field
    alert_rec = {
        "timestamp": "2025-09-30T11:50:02.000000+0000",
        "event_type": "alert",
        "src_ip": "10.10.10.1",
        "src_port": 4000,
        "dest_ip": "10.10.10.2",
        "dest_port": 8080,
        "proto": "TCP",
        "alert": {
            "action": "allowed",
            "signature_id": 2000002,
            "signature": "TCP Suspicious Flag",
            "severity": 2
        }
    }

    events = associator.associate_and_normalize(conn_records=[], suricata_records=[alert_rec])
    assert len(events) == 1
    ev = events[0]
    assert ev.correlation_context.community_id.startswith("1:")


def test_missing_severity():
    """Task 6: Verify missing severity defaults safely to 3 (Low)."""
    alert_rec = {
        "timestamp": "2025-09-30T11:50:02.000000+0000",
        "event_type": "alert",
        "src_ip": "10.0.0.1",
        "dest_ip": "10.0.0.2",
        "proto": "TCP",
        "alert": {
            "action": "allowed",
            "signature_id": 2000003,
            "signature": "Alert Without Severity",
            # No severity field
        }
    }

    ctx = SuricataEveParser.extract_alert_context(alert_rec)
    assert ctx is not None
    assert ctx.severity == 3


def test_multiple_unmatched_alerts_same_flow():
    """Task 6: Verify multiple distinct alerts on the same flow are preserved in one event."""
    associator = MultiLogEventAssociator()

    comm_id = "1:multiAlertTestHash="
    alert1 = {
        "timestamp": "2025-09-30T11:50:02.000000+0000",
        "flow_id": 12345,
        "event_type": "alert",
        "src_ip": "192.168.1.200",
        "src_port": 60101,
        "dest_ip": "10.0.0.80",
        "dest_port": 22,
        "proto": "TCP",
        "community_id": comm_id,
        "alert": {
            "action": "allowed",
            "signature_id": 2001001,
            "signature": "ET SCAN SSH Probe 1",
            "category": "Attempted Information Leak",
            "severity": 1
        }
    }

    alert2 = {
        "timestamp": "2025-09-30T11:50:02.100000+0000",
        "flow_id": 12345,
        "event_type": "alert",
        "src_ip": "192.168.1.200",
        "src_port": 60101,
        "dest_ip": "10.0.0.80",
        "dest_port": 22,
        "proto": "TCP",
        "community_id": comm_id,
        "alert": {
            "action": "blocked",
            "signature_id": 2001002,
            "signature": "ET POLICY SSH Outdated Version",
            "category": "Policy Violation",
            "severity": 2
        }
    }

    events = associator.associate_and_normalize(conn_records=[], suricata_records=[alert1, alert2])
    assert len(events) == 1
    ev = events[0]

    # Verify both distinct alerts are preserved
    assert len(ev.correlation_context.suricata_alerts) == 2
    sids = [a.signature_id for a in ev.correlation_context.suricata_alerts]
    assert 2001001 in sids
    assert 2001002 in sids

    # Verify ML features aggregate both
    assert ev.ml_features.numerical["suricata_alert_count"] == 2.0
    assert ev.ml_features.numerical["suricata_high_severity_count"] == 1.0
    assert ev.ml_features.numerical["suricata_medium_severity_count"] == 1.0
    assert ev.ml_features.numerical["suricata_block_action_present"] == 1.0


def test_unmatched_alert_deduplication():
    """Task 6: Verify identical alert received twice is deduplicated without losing distinct alerts."""
    associator = MultiLogEventAssociator()

    alert1 = {
        "timestamp": "2025-09-30T11:50:02.000000+0000",
        "flow_id": 12345,
        "event_type": "alert",
        "src_ip": "192.168.1.200",
        "src_port": 60101,
        "dest_ip": "10.0.0.80",
        "dest_port": 22,
        "proto": "TCP",
        "alert": {
            "action": "allowed",
            "signature_id": 2001001,
            "signature": "ET SCAN SSH Probe",
            "severity": 1
        }
    }

    # Pass identical alert twice
    events = associator.associate_and_normalize(
        conn_records=[],
        suricata_records=[alert1, alert1]
    )

    assert len(events) == 1
    ev = events[0]
    # Exact duplicate must be deduplicated
    assert len(ev.correlation_context.suricata_alerts) == 1
    assert ev.ml_features.numerical["suricata_alert_count"] == 1.0


def test_no_fabricated_kinematics():
    """Task 3: Verify no flow duration, bytes, packets, or rates are fabricated."""
    associator = MultiLogEventAssociator()

    alert = {
        "timestamp": "2025-09-30T11:50:02.000000+0000",
        "event_type": "alert",
        "src_ip": "10.0.0.5",
        "src_port": 12345,
        "dest_ip": "10.0.0.80",
        "dest_port": 80,
        "proto": "TCP",
        "alert": {"action": "allowed", "signature_id": 100, "signature": "Test", "severity": 1}
    }

    events = associator.associate_and_normalize(conn_records=[], suricata_records=[alert])
    ev = events[0]

    # Explicit availability indicator
    assert ev.normalized_flow.flow_telemetry_available is False
    assert ev.normalized_flow.duration == 0.0
    assert ev.normalized_flow.src_bytes == 0
    assert ev.normalized_flow.dst_bytes == 0
    assert ev.normalized_flow.src_pkts == 0
    assert ev.normalized_flow.dst_pkts == 0
    assert ev.normalized_flow.conn_state == "none"

    # ML Categorical missing semantics
    assert ev.ml_features.categorical["conn_state"] == "not_observed"
    assert ev.ml_features.categorical["service"] == "none"

    # ML Numerical zero defaults
    assert ev.ml_features.numerical["duration"] == 0.0
    assert ev.ml_features.numerical["bytes_per_sec"] == 0.0
    assert ev.ml_features.numerical["pkts_per_sec"] == 0.0
    assert ev.ml_features.numerical["count_2s"] == 0.0


def test_correlation_status_values():
    """Task 4: Verify correlation_status values (MATCHED, UNMATCHED, PARTIAL)."""
    # 1. UNMATCHED event
    associator = MultiLogEventAssociator()
    alert = {
        "timestamp": "2025-09-30T11:50:02.000000+0000",
        "event_type": "alert",
        "src_ip": "10.0.0.5",
        "src_port": 12345,
        "dest_ip": "10.0.0.80",
        "dest_port": 80,
        "proto": "TCP",
        "alert": {"action": "allowed", "signature_id": 100, "signature": "Test", "severity": 1}
    }
    unmatched_ev = associator.associate_and_normalize(conn_records=[], suricata_records=[alert])[0]
    assert unmatched_ev.correlation_context.correlation_status == "UNMATCHED"
    assert unmatched_ev.correlation_context.association_reason == "suricata_standalone_unmatched"

    # 2. MATCHED event
    conn = {
        "ts": 100.0, "uid": "C1", "id.orig_h": "10.0.0.5", "id.orig_p": 12345,
        "id.resp_h": "10.0.0.80", "id.resp_p": 80, "proto": "tcp", "conn_state": "SF"
    }
    matched_ev = associator.associate_and_normalize(conn_records=[conn], suricata_records=[alert])[0]
    assert matched_ev.correlation_context.correlation_status == "MATCHED"

    # 3. PARTIAL correlation
    partial_ctx = CorrelationContext(
        community_id="1:test",
        zeek_uid="C_PARTIAL",
        src_ip="10.0.0.5",
        src_port=1234,
        dst_ip="10.0.0.80",
        dst_port=80,
        network_direction="INTERNAL_LATERAL",
        raw_ref="conn.log:line_1",
        correlation_status="PARTIAL",
        association_reason="late_arriving_zeek_flow_correlated"
    )
    assert partial_ctx.correlation_status == "PARTIAL"


def test_zero_identity_and_signature_leakage():
    """Task 5: Verify no raw IPs, SIDs, signature text, or MITRE technique IDs leak into ml_features."""
    associator = MultiLogEventAssociator()

    alert = {
        "timestamp": "2025-09-30T11:50:02.000000+0000",
        "flow_id": 987654321,
        "event_type": "alert",
        "src_ip": "172.20.10.5",
        "src_port": 49152,
        "dest_ip": "192.168.100.1",
        "dest_port": 445,
        "proto": "TCP",
        "alert": {
            "action": "allowed",
            "signature_id": 2012034,
            "signature": "ET EXPLOIT SMB Remote Code Execution Attempt",
            "category": "Attempted Administrator Privilege Gain",
            "severity": 1,
            "metadata": {
                "mitre_technique_id": ["T1210"],
                "mitre_tactic_name": ["Lateral Movement"]
            }
        }
    }

    events = associator.associate_and_normalize(conn_records=[], suricata_records=[alert])
    ev = events[0]

    forbidden_values = {
        "172.20.10.5", "192.168.100.1", "987654321", "2012034",
        "ET EXPLOIT SMB Remote Code Execution Attempt",
        "Attempted Administrator Privilege Gain",
        "T1210", "Lateral Movement"
    }

    def check_leakage(obj: Any):
        if isinstance(obj, dict):
            for k, v in obj.items():
                assert str(k) not in forbidden_values, f"Leaked key: {k}"
                check_leakage(v)
        elif isinstance(obj, (list, tuple, set)):
            for item in obj:
                check_leakage(item)
        else:
            assert str(obj) not in forbidden_values, f"Leaked value: {obj}"

    check_leakage(ev.ml_features.numerical)
    check_leakage(ev.ml_features.categorical)


def test_schema_backward_compatibility():
    """Task 2: Verify Pydantic serialization and deserialization across schema versions."""
    # Test existing schema instance without correlation_status defaults properly
    raw_json = json.dumps({
        "envelope": {
            "event_timestamp": "2025-09-30T11:50:00Z"
        },
        "correlation_context": {
            "community_id": "1:test",
            "zeek_uid": "C1",
            "src_ip": "10.0.0.1",
            "src_port": 1234,
            "dst_ip": "10.0.0.2",
            "dst_port": 80,
            "network_direction": "INTERNAL_LATERAL",
            "raw_ref": "conn.log"
        },
        "normalized_flow": {
            "protocol_type": "tcp",
            "service": "port_80",
            "conn_state": "SF",
            "duration": 0.5,
            "src_bytes": 100,
            "dst_bytes": 200,
            "src_pkts": 2,
            "dst_pkts": 2,
            "missed_bytes": 0
        },
        "ml_features": {
            "categorical": {"protocol_type": "tcp"},
            "numerical": {"duration": 0.5}
        }
    })

    event = StandardizedNetworkEventV1.model_validate_json(raw_json)
    # Default values must be populated cleanly
    assert event.correlation_context.correlation_status == "MATCHED"
    assert event.correlation_context.association_reason == "zeek_flow_matched"
    assert event.normalized_flow.flow_telemetry_available is True

    # Re-serialization and de-serialization
    serialized = event.model_dump_json()
    reloaded = StandardizedNetworkEventV1.model_validate_json(serialized)
    assert reloaded.correlation_context.correlation_status == "MATCHED"


def test_streaming_unmatched_suricata(tmp_path):
    """Task 6: Verify StreamingCoordinator emits standalone alerts in streaming pipeline."""
    zeek_dir = str(tmp_path / "zeek")
    eve_file = str(tmp_path / "eve.json")
    os.makedirs(zeek_dir, exist_ok=True)

    metrics = StreamingMetrics()
    coord = StreamingCoordinator(
        zeek_dir=zeek_dir,
        suricata_eve=eve_file,
        metrics=metrics,
    )

    alert_json = json.dumps({
        "timestamp": "2025-09-30T11:50:05.000000+0000",
        "flow_id": 887766,
        "event_type": "alert",
        "src_ip": "10.0.0.99",
        "src_port": 44444,
        "dest_ip": "10.0.0.1",
        "dest_port": 22,
        "proto": "TCP",
        "alert": {
            "action": "allowed",
            "signature_id": 2009999,
            "signature": "ET SCAN Standalone SSH Probe",
            "severity": 1
        }
    })
    with open(eve_file, "w", encoding="utf-8") as f:
        f.write(alert_json + "\n")

    # Poll with drain_all=True
    events = coord.poll_and_process(drain_all=True)
    assert len(events) == 1
    ev = events[0]
    assert ev.correlation_context.correlation_status == "UNMATCHED"
    assert ev.normalized_flow.flow_telemetry_available is False
    assert metrics.unmatched_suricata_emitted == 1


def test_streaming_late_arriving_zeek_flow(tmp_path):
    """Task 6: Verify late-arriving Zeek flow correlation and subsequent association tracking."""
    zeek_dir = str(tmp_path / "zeek")
    eve_file = str(tmp_path / "eve.json")
    os.makedirs(zeek_dir, exist_ok=True)

    conn_log = os.path.join(zeek_dir, "conn.log")
    metrics = StreamingMetrics()
    coord = StreamingCoordinator(
        zeek_dir=zeek_dir,
        suricata_eve=eve_file,
        metrics=metrics,
    )

    comm_id = "1:lateFlowTestHash="

    # Tick 1: Suricata alert arrives first and is emitted standalone
    with open(eve_file, "w", encoding="utf-8") as f:
        f.write(json.dumps({
            "timestamp": "2025-09-30T11:50:00.000000+0000",
            "flow_id": 776655,
            "event_type": "alert",
            "src_ip": "10.0.0.50",
            "src_port": 50000,
            "dest_ip": "10.0.0.80",
            "dest_port": 80,
            "proto": "TCP",
            "community_id": comm_id,
            "alert": {
                "action": "allowed",
                "signature_id": 2001111,
                "signature": "Early Alert",
                "severity": 2
            }
        }) + "\n")

    events1 = coord.poll_and_process(drain_all=True)
    assert len(events1) == 1
    assert events1[0].correlation_context.correlation_status == "UNMATCHED"
    assert metrics.unmatched_suricata_emitted == 1

    # Tick 2: Matching Zeek transport flow arrives later
    with open(conn_log, "w", encoding="utf-8") as f:
        f.write(json.dumps({
            "ts": 1759233005.0,
            "uid": "C_LATE_FLOW",
            "id.orig_h": "10.0.0.50",
            "id.orig_p": 50000,
            "id.resp_h": "10.0.0.80",
            "id.resp_p": 80,
            "proto": "tcp",
            "conn_state": "SF",
            "community_id": comm_id,
        }) + "\n")

    events2 = coord.poll_and_process(drain_all=True)
    assert len(events2) == 1
    late_ev = events2[0]
    assert late_ev.correlation_context.correlation_status == "PARTIAL"
    assert late_ev.correlation_context.association_reason == "late_arriving_zeek_flow_correlated"
    assert metrics.subsequently_associated_events == 1


def test_regression_milestones_1_to_5(tmp_path):
    """Regression test ensuring Milestones 1 through 5 continue passing 100%."""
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
