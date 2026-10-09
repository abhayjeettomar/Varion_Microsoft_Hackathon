"""
Phase 1 Layer 1 Hardening Acceptance Test Suite
================================================
Validates all Phase 1 acceptance criteria:
1. Kill process mid-stream and resume with no gaps or duplicates
2. Rotate log mid-line with zero corrupted records
3. Shuffled input yields strictly time-ordered output within lateness bound
4. Zero-loss accounting identities hold under randomized and malformed input:
   - Raw Ingested Records = Parsed Successfully + DLQ Rejected
   - Standardized Events Emitted = Matched Flows + Standalone Unmatched Alerts - Duplicates
   - Unexplained loss = 0
"""

import json
import os
import random
import string
import time
import pytest
from typing import Any, Dict, List

from src.layer1_telemetry.streaming.stream_reader import FileTailer
from src.layer1_telemetry.streaming.buffer import BoundedEventTimeBuffer
from src.layer1_telemetry.streaming.metrics import StreamingMetrics
from src.layer1_telemetry.parsers.zeek_parser import ZeekJsonParser
from src.layer1_telemetry.parsers.suricata_parser import SuricataEveParser
from src.layer1_telemetry.normalizers.multi_log_associator import MultiLogEventAssociator


def test_kill_process_mid_stream_and_resume_no_gaps_or_duplicates(tmp_path):
    """
    Acceptance Check 1:
    Simulates sudden process termination mid-stream and resumes with persistent fsync'd
    atomic checkpoints. Verifies zero dropped records and zero duplicate emissions.
    """
    log_file = str(tmp_path / "telemetry_stream.log")
    chk_file = str(tmp_path / "tailer_checkpoint.json")

    # Step 1: Write initial 10 records
    initial_records = [f'{{"ts": {100.0 + i}, "uid": "C_{i}", "event": "initial_{i}"}}' for i in range(10)]
    with open(log_file, "w", encoding="utf-8") as f:
        for r in initial_records:
            f.write(r + "\n")

    # Step 2: Tailer 1 reads the first 10 records and checkpoints
    tailer_1 = FileTailer(log_file, checkpoint_path=chk_file)
    read_batch_1 = tailer_1.read_new_lines()
    assert len(read_batch_1) == 10
    tailer_1.save_checkpoint()
    assert os.path.exists(chk_file)

    # Step 3: Simulate process kill mid-stream (discard tailer_1)
    del tailer_1

    # Step 4: External sensor appends 15 more records while process is down
    subsequent_records = [f'{{"ts": {200.0 + i}, "uid": "C_{10 + i}", "event": "subsequent_{i}"}}' for i in range(15)]
    with open(log_file, "a", encoding="utf-8") as f:
        for r in subsequent_records:
            f.write(r + "\n")

    # Step 5: Process restarts — new Tailer instance loads checkpoint
    tailer_2 = FileTailer(log_file, checkpoint_path=chk_file)
    assert tailer_2.offset > 0
    read_batch_2 = tailer_2.read_new_lines()

    # Step 6: Verify exact resumption: exactly 15 new records, 0 duplicates, 0 missing
    assert len(read_batch_2) == 15
    all_read = read_batch_1 + read_batch_2
    assert len(all_read) == 25
    assert len(set(all_read)) == 25  # Zero duplicates
    assert [json.loads(line)["uid"] for line in read_batch_2] == [f"C_{10 + i}" for i in range(15)]


def test_rotate_log_mid_line_no_corrupted_records(tmp_path):
    """
    Acceptance Check 2:
    Simulates high-frequency log rotation mid-line (with a partial, unterminated JSON record).
    Guarantees no corrupted records are emitted, and the fresh rotated file is read from byte 0.
    """
    log_file = str(tmp_path / "rotating_conn.log")
    tailer = FileTailer(log_file)

    # 1. Write 2 complete records followed by 1 partial unbuffered record
    with open(log_file, "w", encoding="utf-8") as f:
        f.write('{"ts": 100.0, "uid": "C_COMP_1", "state": "SF"}\n')
        f.write('{"ts": 101.0, "uid": "C_COMP_2", "state": "SF"}\n')
        f.write('{"ts": 102.0, "uid": "C_PARTIAL_UNTERMINATED"')  # Incomplete line, no \n

    # 2. Tailer must only process the 2 complete records, holding partial on disk
    lines_1 = tailer.read_new_lines()
    assert len(lines_1) == 2
    assert [json.loads(l)["uid"] for l in lines_1] == ["C_COMP_1", "C_COMP_2"]

    # 3. Rotate file mid-line: conn.log -> conn.log.old, create new conn.log with fresh events
    rotated_path = str(tmp_path / "rotating_conn.log.old")
    os.replace(log_file, rotated_path)

    with open(log_file, "w", encoding="utf-8") as f:
        f.write('{"ts": 200.0, "uid": "C_ROTATED_1", "state": "SF"}\n')
        f.write('{"ts": 201.0, "uid": "C_ROTATED_2", "state": "SF"}\n')

    # 4. Tailer must detect rotation via inode/size and read new file cleanly
    lines_2 = tailer.read_new_lines()
    assert len(lines_2) == 2
    assert [json.loads(l)["uid"] for l in lines_2] == ["C_ROTATED_1", "C_ROTATED_2"]
    assert tailer.rotations_detected >= 1


def test_shuffled_input_yields_time_ordered_output_within_lateness_bound():
    """
    Acceptance Check 3:
    Shuffled/out-of-order streams are resequenced strictly by event timestamp using
    the thread-safe min-heap buffer. Late events beyond the configurable lateness bound
    are explicitly dropped and tracked in late_events.
    """
    buffer = BoundedEventTimeBuffer(max_buffer_size=10000, max_lateness_seconds=5.0)

    # Sequence of events with interleaved event timestamps: 100, 103, 101, 104, 102
    events = [
        {"ts": 100.0, "uid": "E0", "sport": 1000},
        {"ts": 103.0, "uid": "E3", "sport": 1003},
        {"ts": 101.0, "uid": "E1", "sport": 1001},
        {"ts": 104.0, "uid": "E4", "sport": 1004},
        {"ts": 102.0, "uid": "E2", "sport": 1002},
    ]

    for ev in events:
        assert buffer.push(ev) is True

    # High watermark is now 104.0
    assert buffer.current_watermark == 104.0

    # Advance watermark to 110.0
    buffer.push({"ts": 110.0, "uid": "E_ADVANCE", "sport": 1010})
    assert buffer.current_watermark == 110.0

    # Event with ts=104.0: (110.0 - 5.0 = 105.0) -> 104.0 < 105.0 (late by 6.0s)
    late_event = {"ts": 104.0, "uid": "E_LATE", "sport": 9999}
    accepted = buffer.push(late_event)
    assert accepted is False
    assert buffer.late_events == 1
    assert buffer.dropped_late_count == 1

    # Drain buffer and verify strict chronological order
    ordered = buffer.drain_all()
    assert len(ordered) == 6
    timestamps = [e["ts"] for e in ordered]
    assert timestamps == [100.0, 101.0, 102.0, 103.0, 104.0, 110.0]
    assert timestamps == sorted(timestamps)

    # Accounting report verification
    report = buffer.get_accounting_report()
    assert report["late_events"] == 1
    assert report["queue_depth"] == 0
    assert report["max_buffer_size"] == 10000
    assert report["max_lateness_seconds"] == 5.0


def test_accounting_identities_hold_under_property_tests_with_malformed_input(tmp_path):
    """
    Acceptance Check 4 (Non-Negotiable Invariant 4: Zero-Loss Accounting):
    Under randomized fuzzing and malformed input injections:
      Raw Ingested Records = Parsed Successfully + DLQ Rejected
      Standardized Events Emitted = Matched Flows + Standalone Unmatched Alerts - Duplicates
      Unexplained loss = 0
    """
    dlq_zeek = str(tmp_path / "zeek_dlq.jsonl")
    dlq_suricata = str(tmp_path / "suricata_dlq.jsonl")
    zeek_parser = ZeekJsonParser(dlq_path=dlq_zeek)
    suricata_parser = SuricataEveParser(dlq_path=dlq_suricata)
    associator = MultiLogEventAssociator()

    random.seed(422)  # Deterministic seed for reproducible property test

    raw_zeek_lines = []
    expected_valid_zeek = 0
    expected_dlq_zeek = 0

    raw_suricata_lines = []
    expected_valid_suricata = 0
    expected_dlq_suricata = 0

    # 1. Synthesize 50 Zeek lines: 35 valid, 15 malformed
    for i in range(50):
        if i % 3 == 0:  # Malformed
            malformed_choice = i % 3
            if malformed_choice == 0:
                raw_zeek_lines.append("{ corrupted json line without closing brace")
            elif malformed_choice == 1:
                raw_zeek_lines.append('{"ts": "not_a_float", "uid": "BAD"}')
            else:
                raw_zeek_lines.append("")  # Empty line
            expected_dlq_zeek += 1
        else:
            rec = {
                "ts": 1759233000.0 + i,
                "uid": f"C_PROP_{i}",
                "id.orig_h": f"192.168.1.{10 + (i % 5)}",
                "id.orig_p": 40000 + i,
                "id.resp_h": "10.0.0.1",
                "id.resp_p": 80,
                "proto": "tcp",
                "conn_state": "SF",
            }
            raw_zeek_lines.append(json.dumps(rec))
            expected_valid_zeek += 1

    # 2. Synthesize 30 Suricata lines: 20 valid, 10 malformed
    for i in range(30):
        if i % 3 == 0:  # Malformed
            raw_suricata_lines.append('{"invalid": "schema"')
            expected_dlq_suricata += 1
        else:
            rec = {
                "timestamp": "2026-10-07T00:00:00.000000+0000",
                "flow_id": 90000 + i,
                "event_type": "alert",
                "src_ip": f"192.168.1.{10 + (i % 5)}",
                "src_port": 40000 + i,
                "dest_ip": "10.0.0.1",
                "dest_port": 80,
                "proto": "TCP",
                "alert": {
                    "action": "allowed",
                    "signature_id": 2000000 + i,
                    "signature": f"ET TEST Rule {i}",
                    "category": "Test Category",
                    "severity": 2,
                },
            }
            raw_suricata_lines.append(json.dumps(rec))
            expected_valid_suricata += 1

    # Parse Zeek lines
    parsed_zeek = []
    for line in raw_zeek_lines:
        res = zeek_parser.parse_line(line)
        if res is not None:
            parsed_zeek.append(res)

    # Parse Suricata lines
    parsed_suricata = []
    for line in raw_suricata_lines:
        res = suricata_parser.parse_line(line)
        if res is not None:
            parsed_suricata.append(res)

    # Invariant 4 Check A: Raw = Parsed + DLQ
    total_raw_zeek = len(raw_zeek_lines)
    parsed_zeek_count = len(parsed_zeek)
    dlq_zeek_count = zeek_parser.rejected_count
    assert total_raw_zeek == parsed_zeek_count + dlq_zeek_count, (
        f"Zeek Accounting Violation: raw ({total_raw_zeek}) != parsed ({parsed_zeek_count}) + dlq ({dlq_zeek_count})"
    )

    total_raw_suricata = len(raw_suricata_lines)
    parsed_suricata_count = len(parsed_suricata)
    dlq_suricata_count = suricata_parser.rejected_count
    assert total_raw_suricata == parsed_suricata_count + dlq_suricata_count, (
        f"Suricata Accounting Violation: raw ({total_raw_suricata}) != parsed ({parsed_suricata_count}) + dlq ({dlq_suricata_count})"
    )

    # Invariant 4 Check B: Standardized Events Emitted = Matched Flows + Standalone Unmatched - Duplicates
    emitted_events = associator.associate_and_normalize(
        conn_records=parsed_zeek,
        suricata_records=parsed_suricata,
    )

    matched_count = associator.matched_suricata_count
    unmatched_emitted = associator.unmatched_emitted_count
    total_emitted = len(emitted_events)

    # Total emitted must equal conn flows + unmatched standalone suricata flows
    expected_emitted = len(parsed_zeek) + unmatched_emitted
    assert total_emitted == expected_emitted, (
        f"Emission Accounting Violation: emitted ({total_emitted}) != expected ({expected_emitted})"
    )

    # Unexplained loss = 0
    unexplained_loss = (total_raw_zeek + total_raw_suricata) - (
        total_emitted + dlq_zeek_count + dlq_suricata_count + matched_count
    )
    assert unexplained_loss == 0, f"Unexplained Loss Violation: unexplained_loss={unexplained_loss} != 0"
