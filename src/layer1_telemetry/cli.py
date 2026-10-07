"""
Varion Layer 1 CLI Runner (Milestone 3)
=======================================
Multi-Protocol Zeek & Suricata Cross-Sensor Telemetry Pipeline:
  Zeek (conn, dns, http, ssl) + Suricata (eve.json)
        ↓
  Parsers with Independent Dead-Letter Queues (DLQ)
        ↓
  MultiLogEventAssociator (Community ID v1 Cross-Sensor Fusion)
        ↓
  StandardizedNetworkEventV1 (JSONL)
        ↓
  Telemetry Quality Metrics & Cross-Sensor Scorecard
"""

import argparse
import json
import os
import sys

from scripts.generate_sample_pcap import (
    generate_suricata_logs,
    generate_zeek_logs,
    write_sample_pcap,
)
from src.layer1_telemetry.normalizers.multi_log_associator import MultiLogEventAssociator
from src.layer1_telemetry.parsers.dns_parser import ZeekDnsParser
from src.layer1_telemetry.parsers.http_parser import ZeekHttpParser
from src.layer1_telemetry.parsers.ssl_parser import ZeekSslParser
from src.layer1_telemetry.parsers.suricata_parser import SuricataEveParser
from src.layer1_telemetry.parsers.zeek_parser import ZeekJsonParser
from src.layer1_telemetry.validation.quality_metrics import TelemetryQualityReporter


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Varion Layer 1 Telemetry Pipeline (Milestone 3: Zeek + Suricata Fusion)"
    )
    parser.add_argument(
        "--pcap",
        default="data/pcaps/sample.pcap",
        help="Path to offline PCAP file",
    )
    parser.add_argument(
        "--zeek-log",
        dest="conn_log",
        default="data/raw/zeek/conn.log",
        help="Path to Zeek JSON conn.log",
    )
    parser.add_argument(
        "--dns-log",
        default="data/raw/zeek/dns.log",
        help="Path to Zeek JSON dns.log",
    )
    parser.add_argument(
        "--http-log",
        default="data/raw/zeek/http.log",
        help="Path to Zeek JSON http.log",
    )
    parser.add_argument(
        "--ssl-log",
        default="data/raw/zeek/ssl.log",
        help="Path to Zeek JSON ssl.log",
    )
    parser.add_argument(
        "--suricata-eve",
        default="data/raw/suricata/eve.json",
        help="Path to Suricata EVE JSON file (eve.json)",
    )
    parser.add_argument(
        "--output",
        default="data/normalized/normalized_events.jsonl",
        help="Path to output normalized JSONL events",
    )
    parser.add_argument(
        "--quality-report",
        default="data/normalized/quality_report.json",
        help="Path to export machine-readable data quality report",
    )
    args = parser.parse_args()

    print("=" * 72)
    print(" VARION LAYER 1 TELEMETRY PIPELINE (MILESTONE 3: ZEEK + SURICATA FUSION)")
    print("=" * 72)

    reporter = TelemetryQualityReporter()

    # Step 1: Ensure offline PCAP & logs exist
    if not os.path.exists(args.pcap):
        print(f"[*] Generating synthetic offline PCAP at {args.pcap}...")
        write_sample_pcap(args.pcap)

    zeek_dir = os.path.dirname(args.conn_log)
    print(f"[1/6] Ensuring Zeek multi-log extraction from {args.pcap} -> {zeek_dir}...")
    generate_zeek_logs(args.pcap, zeek_dir)

    print(f"[2/6] Ensuring Suricata EVE extraction -> {args.suricata_eve}...")
    if not os.path.exists(args.suricata_eve):
        generate_suricata_logs(args.suricata_eve)

    # Step 3: Parse Zeek protocol telemetry
    print(f"[3/6] Parsing Zeek protocol telemetry...")
    conn_parser = ZeekJsonParser(dlq_path="data/dlq/conn_dlq.jsonl")
    conn_records = conn_parser.parse_file(args.conn_log) if os.path.exists(args.conn_log) else []
    reporter.record_parsed("conn", conn_parser.parsed_count)
    if conn_parser.rejected_count > 0:
        reporter.record_dlq("conn", "validation_or_syntax_error", conn_parser.rejected_count)
    print(f"      -> conn.log: {conn_parser.parsed_count} parsed | {conn_parser.rejected_count} DLQ")

    dns_records = []
    if os.path.exists(args.dns_log):
        dns_parser = ZeekDnsParser(dlq_path="data/dlq/dns_dlq.jsonl")
        dns_records = dns_parser.parse_file(args.dns_log)
        reporter.record_parsed("dns", dns_parser.parsed_count)
        if dns_parser.rejected_count > 0:
            reporter.record_dlq("dns", "validation_or_syntax_error", dns_parser.rejected_count)
        print(f"      -> dns.log : {dns_parser.parsed_count} parsed | {dns_parser.rejected_count} DLQ")

    http_records = []
    if os.path.exists(args.http_log):
        http_parser = ZeekHttpParser(dlq_path="data/dlq/http_dlq.jsonl")
        http_records = http_parser.parse_file(args.http_log)
        reporter.record_parsed("http", http_parser.parsed_count)
        if http_parser.rejected_count > 0:
            reporter.record_dlq("http", "validation_or_syntax_error", http_parser.rejected_count)
        print(f"      -> http.log: {http_parser.parsed_count} parsed | {http_parser.rejected_count} DLQ")

    ssl_records = []
    if os.path.exists(args.ssl_log):
        ssl_parser = ZeekSslParser(dlq_path="data/dlq/ssl_dlq.jsonl")
        ssl_records = ssl_parser.parse_file(args.ssl_log)
        reporter.record_parsed("ssl", ssl_parser.parsed_count)
        if ssl_parser.rejected_count > 0:
            reporter.record_dlq("ssl", "validation_or_syntax_error", ssl_parser.rejected_count)
        print(f"      -> ssl.log : {ssl_parser.parsed_count} parsed | {ssl_parser.rejected_count} DLQ")

    # Step 4: Parse Suricata EVE telemetry
    print(f"[4/6] Parsing Suricata EVE telemetry...")
    suricata_records = []
    suricata_parser = SuricataEveParser(dlq_path="data/dlq/suricata_dlq.jsonl")
    if os.path.exists(args.suricata_eve):
        suricata_records = suricata_parser.parse_file(args.suricata_eve)
        reporter.record_parsed("suricata", suricata_parser.parsed_count)
        if suricata_parser.rejected_count > 0:
            reporter.record_dlq("suricata", "malformed_or_missing_keys", suricata_parser.rejected_count)
    print(f"      -> eve.json: {suricata_parser.parsed_count} parsed ({suricata_parser.alert_count} alerts, {suricata_parser.flow_count} flows) | {suricata_parser.rejected_count} DLQ")

    # Step 5: Cross-Sensor Association (Community ID v1) & Normalization
    print(f"[5/6] Associating multi-sensor telemetry -> {args.output}...")
    associator = MultiLogEventAssociator(window_seconds=2.0)
    events = associator.associate_and_normalize(
        conn_records=conn_records,
        dns_records=dns_records,
        http_records=http_records,
        ssl_records=ssl_records,
        suricata_records=suricata_records,
        output_jsonl=args.output,
    )
    print(f"      -> Emitted {len(events)} StandardizedNetworkEventV1 records.")
    print(f"      -> Cross-Sensor Matches: {associator.matched_suricata_count} | Unmatched: {associator.unmatched_suricata_count} (Standalone Emitted: {associator.unmatched_emitted_count})")

    # Record Suricata stats in quality reporter
    reporter.record_suricata_telemetry(
        raw_count=suricata_parser.parsed_count + suricata_parser.rejected_count,
        parsed_count=suricata_parser.parsed_count,
        dlq_count=suricata_parser.rejected_count,
        alert_count=suricata_parser.alert_count,
        flow_count=suricata_parser.flow_count,
        matched_count=associator.matched_suricata_count,
        unmatched_count=associator.unmatched_suricata_count,
    )
    reporter.record_correlation_counts(unmatched_emitted=associator.unmatched_emitted_count)

    # Step 6: Data quality audit
    print(f"[6/6] Running Telemetry Quality Audit...")
    reporter.audit_events(events)
    if args.quality_report:
        reporter.export_json(args.quality_report)

    print("\n" + reporter.format_console_summary())

    # Find sample event that has both Zeek and Suricata alerts
    alert_event = next(
        (ev for ev in events if ev.correlation_context.suricata_alerts),
        events[0] if events else None,
    )
    if alert_event:
        print("\nSample Standardized Event with Suricata Alert Fusion:")
        print(json.dumps(json.loads(alert_event.model_dump_json()), indent=2))
    print("=" * 72)


if __name__ == "__main__":
    main()
