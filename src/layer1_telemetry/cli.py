"""
Varion Layer 1 CLI Runner (Milestone 1)
=======================================
Executes:
  sample.pcap -> Zeek -> conn.log (JSON) -> ZeekJsonParser -> ZeekNormalizer -> normalized_events.jsonl
"""

import argparse
import json
import os
import sys

from scripts.generate_sample_pcap import generate_zeek_conn_log, write_sample_pcap
from src.layer1_telemetry.normalizers.zeek_normalizer import ZeekNormalizer
from src.layer1_telemetry.parsers.zeek_parser import ZeekJsonParser


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Varion Layer 1 Telemetry Pipeline (Milestone 1)"
    )
    parser.add_argument(
        "--pcap",
        default="data/pcaps/sample.pcap",
        help="Path to offline PCAP file",
    )
    parser.add_argument(
        "--zeek-log",
        default="data/raw/zeek/conn.log",
        help="Path to Zeek JSON conn.log",
    )
    parser.add_argument(
        "--output",
        default="data/normalized/normalized_events.jsonl",
        help="Path to output normalized JSONL events",
    )
    args = parser.parse_args()

    print("=" * 72)
    print(" VARION LAYER 1 TELEMETRY PIPELINE (MILESTONE 1)")
    print("=" * 72)

    if not os.path.exists(args.pcap):
        print(f"[*] Generating synthetic offline PCAP at {args.pcap}...")
        write_sample_pcap(args.pcap)

    print(f"[1/3] Running Zeek extraction on {args.pcap} -> {args.zeek_log}...")
    conn_log = generate_zeek_conn_log(args.pcap, os.path.dirname(args.zeek_log))

    print(f"[2/3] Parsing Zeek JSON telemetry from {conn_log}...")
    zeek_parser = ZeekJsonParser()
    raw_records = zeek_parser.parse_file(conn_log)
    print(
        f"      -> Parsed: {zeek_parser.parsed_count} valid records | "
        f"Rejected to DLQ: {zeek_parser.rejected_count}"
    )

    print(f"[3/3] Normalizing & building behavioral features -> {args.output}...")
    normalizer = ZeekNormalizer(window_seconds=2.0)
    events = normalizer.normalize_batch(raw_records, output_jsonl=args.output)
    print(f"      -> Emitted {len(events)} StandardizedNetworkEventV1 records.")
    print("-" * 72)
    if events:
        print("Sample Normalized Network Event (Record #1):")
        print(json.dumps(json.loads(events[0].model_dump_json()), indent=2))
    print("=" * 72)


if __name__ == "__main__":
    main()
