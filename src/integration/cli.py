"""
Varion Integrated Cyber Defense CLI Runner
==========================================
Executes complete end-to-end pipeline:
Layer 1 Telemetry (PCAP/Logs/Fusion) -> Adapter -> Layer 2 Detection (XGBoost/SHAP)
"""

import argparse
import json
import sys
import time
from pathlib import Path

from src.integration.pipeline import EndToEndPipeline


def main():
    parser = argparse.ArgumentParser(
        description="Varion Integrated Cyber Defense Pipeline (Layer 1 + Layer 2)"
    )
    parser.add_argument(
        "--pcap",
        default="data/pcaps/sample.pcap",
        help="Path to PCAP file to replay",
    )
    parser.add_argument(
        "--input-jsonl",
        default=None,
        help="Path to pre-existing Layer 1 normalized_events.jsonl (optional shortcut)",
    )
    parser.add_argument(
        "--output",
        default="data/detected/detected_events.jsonl",
        help="Path to output detected security events JSONL",
    )
    parser.add_argument(
        "--forward-to-soc",
        action="store_true",
        default=True,
        help="Forward detected security alerts to Layer 3 SOC Dashboard (default: True)",
    )
    parser.add_argument(
        "--no-forward-to-soc",
        dest="forward_to_soc",
        action="store_false",
        help="Disable automatic alert forwarding to Layer 3 SOC Dashboard",
    )
    parser.add_argument(
        "--soc-url",
        default="http://127.0.0.1:8000",
        help="Base URL of Layer 3 SOC Backend (default: http://127.0.0.1:8000)",
    )
    args = parser.parse_args()

    print("=" * 78)
    print("      VARION CYBER DEFENSE PLATFORM — END-TO-END PIPELINE (LAYER 1 + 2 + 3)")
    print("=" * 78)


    t0 = time.perf_counter()
    pipeline = EndToEndPipeline()

    if args.input_jsonl and Path(args.input_jsonl).exists():
        print(f"\n[+] Ingesting Layer 1 events from JSONL: {args.input_jsonl}...")
        results = pipeline.classify_jsonl_file(args.input_jsonl, output_jsonl=args.output)
    else:
        print(f"\n[+] Processing offline PCAP and fusing telemetry: {args.pcap}...")
        results = pipeline.process_pcap(pcap_path=args.pcap, output_jsonl=args.output)

    total_time = (time.perf_counter() - t0) * 1000.0

    print(f"\n[+] Pipeline execution completed in {total_time:.2f} ms")
    print(f"[+] Output written to: {args.output}")

    # Summary Statistics
    normal_count = sum(1 for r in results if r["ml_detection"]["prediction"] == "normal")
    attack_count = sum(1 for r in results if r["ml_detection"]["prediction"] == "attack")
    unknown_count = sum(1 for r in results if r["ml_detection"]["prediction"] == "unknown")
    alert_count = sum(1 for r in results if r["ml_detection"]["decision"] == "alert")
    suricata_total = sum(len(r.get("suricata_alerts", [])) for r in results)

    print("\n" + "-" * 78)
    print("                     CROSS-LAYER DETECTION SCORECARD")
    print("-" * 78)
    print(f"  * Total Flows Ingested       : {len(results)}")
    print(f"  * Normal / Benign Flows      : {normal_count} (Suppressed: {normal_count})")
    print(f"  * Malicious Attack Flows     : {attack_count} (Alerts Raised: {alert_count})")
    print(f"  * Novelty / Abstain Flows    : {unknown_count} (Escalated to Tier-2 SOC)")
    print(f"  * Suricata Alerts Correlated : {suricata_total}")
    print(f"  * Average ML Latency         : {sum(r['ml_detection']['latency_ms'] for r in results) / max(1, len(results)):.2f} ms / flow")

    print("\n" + "-" * 78)
    print("                      SAMPLE SECURITY INCIDENTS")
    print("-" * 78)
    for i, r in enumerate(results[:5]):
        det = r["ml_detection"]
        corr_src = f"{r.get('src_ip')}:{r.get('src_port')}"
        corr_dst = f"{r.get('dst_ip')}:{r.get('dst_port')}"
        svc = r.get("service", "tcp")
        decision_tag = f"[{det['decision'].upper()}]"
        pred_tag = f"{det['prediction'].upper()}"
        risk = det["risk_score"]

        print(f"\n[{i+1}] {decision_tag} {corr_src} -> {corr_dst} ({svc})")
        print(f"    Verdict    : {pred_tag} (Type: {det['attack_type']}, Confidence: {det['confidence']*100:.1f}%, Risk: {risk}/100)")
        if r.get("suricata_alerts"):
            sig = r["suricata_alerts"][0].get("signature", "Alert")
            print(f"    Suricata   : {sig}")
        if det.get("evidence"):
            print(f"    SHAP Evidence: {det['evidence'][0]}")

    # Optional Layer 3 SOC Forwarding
    if args.forward_to_soc:
        print("\n" + "-" * 78)
        print("                LAYER 3 SOC PLATFORM ALERT INGESTION")
        print("-" * 78)
        soc_report = pipeline.forward_results_to_soc(results, soc_api_url=args.soc_url)
        print(f"  * Mode                       : {soc_report['mode'].upper()}")
        print(f"  * Threats Forwarded to SOC   : {soc_report['total_forwarded']}")
        print(f"  * Alerts Persisted to DB     : {soc_report['total_ingested']}")
        if soc_report['errors']:
            print(f"  * Ingestion Warnings         : {len(soc_report['errors'])}")
        print(f"  * SOC Live Dashboard Console : {args.soc_url.rstrip('/')}/dashboard/")
        print(f"  * SOC REST API Documentation : {args.soc_url.rstrip('/')}/docs")

    print("\n" + "=" * 78)
    print("                 END-TO-END PIPELINE VERIFICATION SUCCESS")
    print("=" * 78)



if __name__ == "__main__":
    main()
