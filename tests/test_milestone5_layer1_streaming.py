"""
Unit & Integration Tests for Layer 1 Milestone 5:
Live Streaming Telemetry Ingestion, Bounded Buffering, & Observability
=====================================================================
"""

import json
import os
import time
import pytest
from typing import Any

from src.layer1_telemetry.contracts.canonical_flow import StandardizedNetworkEventV1
from src.layer1_telemetry.streaming.buffer import BoundedEventTimeBuffer
from src.layer1_telemetry.streaming.coordinator import StreamingCoordinator
from src.layer1_telemetry.streaming.metrics import StreamingMetrics
from src.layer1_telemetry.streaming.stream_reader import FileTailer
from src.layer1_telemetry.streaming.suricata_stream import SuricataStreamIngestor
from src.layer1_telemetry.streaming.zeek_stream import ZeekStreamIngestor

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


def test_incremental_file_reading(tmp_path):
    log_file = str(tmp_path / "test_stream.log")
    tailer = FileTailer(log_file)

    # Initial poll: file does not exist yet
    assert tailer.read_new_lines() == []

    # Write line 1
    with open(log_file, "a", encoding="utf-8") as f:
        f.write("line 1\n")

    lines = tailer.read_new_lines()
    assert lines == ["line 1"]

    # Write line 2
    with open(log_file, "a", encoding="utf-8") as f:
        f.write("line 2\n")

    lines2 = tailer.read_new_lines()
    assert lines2 == ["line 2"]

    # Poll without writes -> empty
    assert tailer.read_new_lines() == []


def test_partial_lines(tmp_path):
    log_file = str(tmp_path / "partial.log")
    tailer = FileTailer(log_file)

    # Write partial line (no trailing newline)
    with open(log_file, "w", encoding="utf-8") as f:
        f.write('{"ts": 100.0, "uid": "C123"')

    # Must hold incomplete line in buffer
    assert tailer.read_new_lines() == []

    # Complete the line
    with open(log_file, "a", encoding="utf-8") as f:
        f.write(', "proto": "tcp"}\n')

    lines = tailer.read_new_lines()
    assert len(lines) == 1
    assert json.loads(lines[0]) == {"ts": 100.0, "uid": "C123", "proto": "tcp"}


def test_multiple_new_events(tmp_path):
    log_file = str(tmp_path / "batch_events.log")
    tailer = FileTailer(log_file)

    with open(log_file, "w", encoding="utf-8") as f:
        for i in range(5):
            f.write(f"event {i}\n")

    lines = tailer.read_new_lines()
    assert len(lines) == 5
    assert lines[0] == "event 0"
    assert lines[4] == "event 4"


def test_checkpoint_recovery(tmp_path):
    log_file = str(tmp_path / "checkpointed.log")
    chk_file = str(tmp_path / "chk.json")

    with open(log_file, "w", encoding="utf-8") as f:
        f.write("event 1\nevent 2\nevent 3\n")

    tailer1 = FileTailer(log_file, checkpoint_path=chk_file)
    lines = tailer1.read_new_lines()
    assert len(lines) == 3
    tailer1.save_checkpoint()
    assert os.path.exists(chk_file)

    # Append new event while tailer is stopped
    with open(log_file, "a", encoding="utf-8") as f:
        f.write("event 4\n")

    # Second tailer instance resumes directly from saved checkpoint
    tailer2 = FileTailer(log_file, checkpoint_path=chk_file)
    resumed_lines = tailer2.read_new_lines()
    assert resumed_lines == ["event 4"]


def test_duplicate_prevention():
    buffer = BoundedEventTimeBuffer()
    event = {
        "ts": 1759233000.1,
        "uid": "C_DEDUP_TEST",
        "id.orig_h": "10.0.0.1",
        "id.orig_p": 1234,
        "id.resp_h": "10.0.0.2",
        "id.resp_p": 80,
    }

    assert buffer.push(event) is True
    # Pushing identical event signature must be dropped as duplicate
    assert buffer.push(event) is False
    assert buffer.metrics.duplicate_events == 1


def test_log_rotation(tmp_path):
    log_file = str(tmp_path / "rotating.log")
    tailer = FileTailer(log_file)

    with open(log_file, "w", encoding="utf-8") as f:
        f.write("old line 1\nold line 2\n")

    assert len(tailer.read_new_lines()) == 2

    # Simulate log rotation (file truncated/overwritten with shorter content)
    with open(log_file, "w", encoding="utf-8") as f:
        f.write("rotated new line 1\n")

    new_lines = tailer.read_new_lines()
    assert new_lines == ["rotated new line 1"]
    assert tailer.rotations_detected >= 1


def test_malformed_records(tmp_path):
    log_file = str(tmp_path / "malformed.log")
    dlq_file = str(tmp_path / "dlq.jsonl")
    from src.layer1_telemetry.parsers.zeek_parser import ZeekJsonParser

    parser = ZeekJsonParser(dlq_path=dlq_file)
    tailer = FileTailer(log_file)

    with open(log_file, "w", encoding="utf-8") as f:
        f.write("{bad json syntax\n")

    lines = tailer.read_new_lines()
    assert len(lines) == 1
    rec = parser.parse_line(lines[0], line_no=1)
    assert rec is None
    assert parser.rejected_count == 1


def test_dlq_behavior(tmp_path):
    zeek_dir = str(tmp_path / "zeek")
    dlq_dir = str(tmp_path / "dlq")
    os.makedirs(zeek_dir, exist_ok=True)

    conn_log = os.path.join(zeek_dir, "conn.log")
    with open(conn_log, "w", encoding="utf-8") as f:
        f.write("{not valid json\n")

    ingestor = ZeekStreamIngestor(zeek_dir=zeek_dir, dlq_dir=dlq_dir)
    recs = ingestor.poll_new_records()
    assert len(recs["conn"]) == 0
    assert ingestor.metrics.events_rejected_dlq == 1
    assert os.path.exists(os.path.join(dlq_dir, "conn_dlq.jsonl"))


def test_event_time_ordering():
    buffer = BoundedEventTimeBuffer()

    ev3 = {"ts": 103.0, "uid": "C3"}
    ev1 = {"ts": 101.0, "uid": "C1"}
    ev2 = {"ts": 102.0, "uid": "C2"}

    # Push out of order
    buffer.push(ev3)
    buffer.push(ev1)
    buffer.push(ev2)

    # Drain must yield strictly chronological order by ts
    ordered = buffer.drain_all()
    assert [e["ts"] for e in ordered] == [101.0, 102.0, 103.0]


def test_late_events():
    buffer = BoundedEventTimeBuffer(max_lateness_seconds=5.0)

    # Watermark advances to 110.0
    buffer.push({"ts": 110.0, "uid": "C_NOW"})
    assert buffer.current_watermark == 110.0

    # Event older than watermark - 5.0 (e.g. ts=100.0 < 105.0) is late
    accepted = buffer.push({"ts": 100.0, "uid": "C_TOO_LATE"})
    assert accepted is False
    assert buffer.metrics.late_events == 1
    assert buffer.dropped_late_count == 1


def test_bounded_buffer():
    buffer = BoundedEventTimeBuffer(max_buffer_size=10)
    for i in range(10):
        buffer.push({"ts": 100.0 + i, "uid": f"C_{i}"})
    assert len(buffer) == 10


def test_backpressure():
    metrics = StreamingMetrics()
    buffer = BoundedEventTimeBuffer(max_buffer_size=3, metrics=metrics)

    buffer.push({"ts": 101.0, "uid": "C1"})
    buffer.push({"ts": 102.0, "uid": "C2"})
    buffer.push({"ts": 103.0, "uid": "C3"})

    # Pushing 4th item when capacity is 3 drops oldest (101.0)
    pushed = buffer.push({"ts": 104.0, "uid": "C4"})
    assert pushed is True
    assert len(buffer) == 3
    assert metrics.dropped_events_backpressure == 1
    assert buffer.dropped_overflow_count == 1

    remaining = buffer.drain_all()
    assert [e["ts"] for e in remaining] == [102.0, 103.0, 104.0]


def test_overflow_accounting():
    metrics = StreamingMetrics()
    buffer = BoundedEventTimeBuffer(max_buffer_size=2, metrics=metrics)
    for i in range(5):
        buffer.push({"ts": 100.0 + i, "uid": f"C_{i}"})
    assert metrics.dropped_events_backpressure == 3


def test_graceful_restart(tmp_path):
    zeek_dir = str(tmp_path / "zeek")
    chk_dir = str(tmp_path / "checkpoints")
    os.makedirs(zeek_dir, exist_ok=True)
    conn_log = os.path.join(zeek_dir, "conn.log")

    valid_conn = json.dumps({
        "ts": 1759233000.1,
        "uid": "C1",
        "id.orig_h": "10.0.0.1",
        "id.orig_p": 1234,
        "id.resp_h": "10.0.0.2",
        "id.resp_p": 80,
        "proto": "tcp",
        "conn_state": "SF"
    })
    with open(conn_log, "w", encoding="utf-8") as f:
        f.write(valid_conn + "\n")

    coord1 = StreamingCoordinator(zeek_dir=zeek_dir, checkpoint_dir=chk_dir)
    evs1 = coord1.poll_and_process(drain_all=True)
    assert len(evs1) == 1

    # Restart coordinator: must not re-process C1
    coord2 = StreamingCoordinator(zeek_dir=zeek_dir, checkpoint_dir=chk_dir)
    evs2 = coord2.poll_and_process(drain_all=True)
    assert len(evs2) == 0


def test_deterministic_feature_windows(tmp_path):
    """Verify event-time processing produces deterministic kinematics across runs."""
    coord = StreamingCoordinator(window_seconds=2.0)

    conn_events = [
        {"ts": 100.0, "uid": "C1", "id.orig_h": "10.0.0.5", "id.orig_p": 1000, "id.resp_h": "10.0.0.80", "id.resp_p": 80, "proto": "tcp", "conn_state": "SF"},
        {"ts": 100.5, "uid": "C2", "id.orig_h": "10.0.0.5", "id.orig_p": 1001, "id.resp_h": "10.0.0.80", "id.resp_p": 80, "proto": "tcp", "conn_state": "S0"},
        {"ts": 101.0, "uid": "C3", "id.orig_h": "10.0.0.5", "id.orig_p": 1002, "id.resp_h": "10.0.0.80", "id.resp_p": 80, "proto": "tcp", "conn_state": "S0"},
    ]

    for c in conn_events:
        coord.buffer.push(c)

    evs = coord.associator.associate_and_normalize(coord.buffer.drain_all())
    assert len(evs) == 3
    # 3rd flow has 3 total flows in the 2s window
    assert evs[2].ml_features.numerical["count_2s"] == 3.0


def test_zeek_streaming(tmp_path):
    zeek_dir = str(tmp_path / "zeek")
    os.makedirs(zeek_dir, exist_ok=True)
    dns_log = os.path.join(zeek_dir, "dns.log")

    dns_json = json.dumps({
        "ts": 1759233000.05,
        "uid": "CdNs01",
        "id.orig_h": "10.0.0.5",
        "id.orig_p": 55111,
        "id.resp_h": "10.0.0.53",
        "id.resp_p": 53,
        "proto": "udp",
        "query": "victim.corp",
        "qtype_name": "A",
        "rcode_name": "NOERROR",
        "answers": ["10.0.0.80"]
    })
    with open(dns_log, "w", encoding="utf-8") as f:
        f.write(dns_json + "\n")

    ingestor = ZeekStreamIngestor(zeek_dir=zeek_dir)
    recs = ingestor.poll_new_records()
    assert len(recs["dns"]) == 1
    assert recs["dns"][0]["query"] == "victim.corp"


def test_suricata_streaming(tmp_path):
    eve_file = str(tmp_path / "eve.json")
    alert_json = json.dumps({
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
    })
    with open(eve_file, "w", encoding="utf-8") as f:
        f.write(alert_json + "\n")

    ingestor = SuricataStreamIngestor(eve_path=eve_file)
    recs = ingestor.poll_new_records()
    assert len(recs) == 1
    assert recs[0]["alert"]["signature_id"] == 2001219


def test_streaming_offline_simulation(tmp_path):
    """
    Task 12: Offline streaming simulation appending records gradually to logs,
    demonstrating incremental processing, Community ID fusion, and standardized events.
    """
    zeek_dir = str(tmp_path / "zeek")
    eve_file = str(tmp_path / "eve.json")
    os.makedirs(zeek_dir, exist_ok=True)

    conn_log = os.path.join(zeek_dir, "conn.log")
    coord = StreamingCoordinator(zeek_dir=zeek_dir, suricata_eve=eve_file)

    # Tick 1: Append Benign HTTP conn flow
    with open(conn_log, "w", encoding="utf-8") as f:
        f.write(json.dumps({
            "ts": 1759233000.1,
            "uid": "C_SIM_1",
            "id.orig_h": "10.0.0.5",
            "id.orig_p": 51234,
            "id.resp_h": "10.0.0.80",
            "id.resp_p": 80,
            "proto": "tcp",
            "conn_state": "SF"
        }) + "\n")

    events_tick1 = coord.poll_and_process(drain_all=True)
    assert len(events_tick1) == 1
    assert events_tick1[0].envelope.pipeline_mode == "live_stream" or events_tick1[0].envelope.schema_version == "1.0.0"

    # Tick 2: Append PortScan probe + matching Suricata alert
    with open(conn_log, "a", encoding="utf-8") as f:
        f.write(json.dumps({
            "ts": 1759233001.0,
            "uid": "C_SIM_2",
            "id.orig_h": "192.168.1.200",
            "id.orig_p": 60101,
            "id.resp_h": "10.0.0.80",
            "id.resp_p": 21,
            "proto": "tcp",
            "conn_state": "S0"
        }) + "\n")

    with open(eve_file, "a", encoding="utf-8") as f:
        f.write(json.dumps({
            "timestamp": "2025-09-30T11:50:01.000000+0000",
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
                "signature": "ET SCAN FTP Probe",
                "severity": 1
            }
        }) + "\n")

    events_tick2 = coord.poll_and_process(drain_all=True)
    assert len(events_tick2) == 1
    fused_event = events_tick2[0]
    assert fused_event.correlation_context.zeek_uid == "C_SIM_2"
    assert len(fused_event.correlation_context.suricata_alerts) == 1
    assert fused_event.ml_features.numerical["suricata_alert_present"] == 1.0


def test_milestone1_regression(tmp_path):
    _test_milestone1(tmp_path)


def test_milestone2_regression(tmp_path):
    _test_dns(tmp_path)
    _test_http(tmp_path)
    _test_ssl(tmp_path)


def test_milestone3_regression(tmp_path):
    _test_suricata(tmp_path)
    _test_zeek_suricata()


def test_milestone4_regression():
    _test_cicids_loading()
    _test_label_norm()
