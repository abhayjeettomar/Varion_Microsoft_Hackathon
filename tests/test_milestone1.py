"""
Unit & Integration Tests for Layer 1 Milestone 1:
  sample.pcap -> Zeek -> conn.log (JSON) -> ZeekJsonParser -> ZeekNormalizer
"""

import os
import json
from scripts.generate_sample_pcap import write_sample_pcap, generate_zeek_conn_log
from src.layer1_telemetry.parsers.zeek_parser import ZeekJsonParser
from src.layer1_telemetry.normalizers.zeek_normalizer import ZeekNormalizer


def test_end_to_end_milestone1(tmp_path):
    pcap_path = str(tmp_path / "sample.pcap")
    zeek_dir = str(tmp_path / "zeek")
    dlq_path = str(tmp_path / "dlq" / "zeek_dlq.jsonl")
    norm_path = str(tmp_path / "normalized" / "events.jsonl")

    # 1. Generate offline PCAP and Zeek JSON conn.log
    write_sample_pcap(pcap_path)
    assert os.path.exists(pcap_path)
    assert os.path.getsize(pcap_path) > 24

    conn_log = generate_zeek_conn_log(pcap_path, zeek_dir)
    assert os.path.exists(conn_log)

    # 2. Parse Zeek JSON conn.log
    parser = ZeekJsonParser(dlq_path=dlq_path)
    records = parser.parse_file(conn_log)
    assert len(records) == 5
    assert parser.rejected_count == 0

    # Test DLQ on malformed line
    bad = parser.parse_line("{bad json", line_no=99, source_file=conn_log)
    assert bad is None
    assert parser.rejected_count == 1
    assert os.path.exists(dlq_path)

    # 3. Normalize into StandardizedNetworkEventV1
    normalizer = ZeekNormalizer(window_seconds=2.0)
    events = normalizer.normalize_batch(records, output_jsonl=norm_path)
    assert len(events) == 5
    assert os.path.exists(norm_path)

    # Verify strict separation of Correlation Context vs ML Features
    first = events[0]
    assert first.envelope.schema_version == "1.0.0"
    assert first.correlation_context.src_ip == "10.0.0.5"
    assert first.correlation_context.community_id.startswith("1:")
    assert "src_ip" not in first.ml_features.numerical
    assert "src_ip" not in first.ml_features.categorical

    # Verify sliding-window behavioral features on the 5th flow (port scan to 10.0.0.80)
    last = events[-1]
    assert last.ml_features.numerical["count_2s"] == 5.0
    assert last.ml_features.numerical["serror_rate_2s"] == 0.8
