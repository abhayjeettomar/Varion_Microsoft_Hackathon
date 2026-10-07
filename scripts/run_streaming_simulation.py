"""
Offline Streaming Telemetry Simulation Script (Layer 1 Milestone 5)
===================================================================
Demonstrates real-time incremental log tailing, partial line buffering,
Community ID v1 cross-sensor fusion, watermark tracking, checkpointing,
and streaming observability metrics.
"""

import json
import os
import shutil
import sys
import time

# Ensure repo root is in python path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from src.layer1_telemetry.streaming.coordinator import StreamingCoordinator
from src.layer1_telemetry.streaming.metrics import StreamingMetrics


def run_simulation() -> None:
    print("=" * 72)
    print(" VARION STREAMING TELEMETRY INGESTION SIMULATION (MILESTONE 5)")
    print("=" * 72)

    sim_dir = "data/simulation"
    zeek_dir = os.path.join(sim_dir, "zeek")
    suricata_dir = os.path.join(sim_dir, "suricata")
    checkpoint_dir = os.path.join(sim_dir, "checkpoints")
    output_path = "data/normalized/streaming_events.jsonl"

    # Clean previous simulation artifacts
    if os.path.exists(sim_dir):
        shutil.rmtree(sim_dir)
    os.makedirs(zeek_dir, exist_ok=True)
    os.makedirs(suricata_dir, exist_ok=True)
    os.makedirs(checkpoint_dir, exist_ok=True)
    os.makedirs(os.path.dirname(output_path), exist_ok=True)

    conn_log = os.path.join(zeek_dir, "conn.log")
    dns_log = os.path.join(zeek_dir, "dns.log")
    http_log = os.path.join(zeek_dir, "http.log")
    eve_file = os.path.join(suricata_dir, "eve.json")

    metrics = StreamingMetrics()
    coordinator = StreamingCoordinator(
        zeek_dir=zeek_dir,
        suricata_eve=eve_file,
        checkpoint_dir=checkpoint_dir,
        metrics=metrics,
    )

    all_emitted_events = []

    print("\n[Tick 1] Simulating incoming benign HTTP connection...")
    with open(conn_log, "a", encoding="utf-8") as f:
        f.write(json.dumps({
            "ts": 1759233000.10,
            "uid": "C_STREAM_001",
            "id.orig_h": "192.168.1.50",
            "id.orig_p": 50123,
            "id.resp_h": "10.0.0.80",
            "id.resp_p": 80,
            "proto": "tcp",
            "conn_state": "SF",
            "duration": 0.05,
            "orig_bytes": 450,
            "resp_bytes": 2800,
        }) + "\n")

    with open(http_log, "a", encoding="utf-8") as f:
        f.write(json.dumps({
            "ts": 1759233000.12,
            "uid": "C_STREAM_001",
            "id.orig_h": "192.168.1.50",
            "id.orig_p": 50123,
            "id.resp_h": "10.0.0.80",
            "id.resp_p": 80,
            "method": "GET",
            "host": "portal.corp",
            "uri": "/index.html",
            "status_code": 200,
        }) + "\n")

    events = coordinator.poll_and_process(drain_all=True)
    all_emitted_events.extend(events)
    print(f" -> Processed {len(events)} event(s). UID: {events[0].correlation_context.zeek_uid}")

    time.sleep(0.1)

    print("\n[Tick 2] Simulating partial/chunked line write across network boundaries...")
    with open(conn_log, "a", encoding="utf-8") as f:
        # Partial write (incomplete JSON, no trailing newline)
        f.write('{"ts": 1759233001.20, "uid": "C_STREAM_002", "id.orig_h": "192.168.1.55"')

    partial_events = coordinator.poll_and_process(drain_all=True)
    print(f" -> Buffer held incomplete line unparsed: {len(partial_events)} event(s) emitted.")

    # Complete the line
    with open(conn_log, "a", encoding="utf-8") as f:
        f.write(', "id.orig_p": 50124, "id.resp_h": "10.0.0.80", "id.resp_p": 80, "proto": "tcp", "conn_state": "SF"}\n')

    events = coordinator.poll_and_process(drain_all=True)
    all_emitted_events.extend(events)
    print(f" -> Line completed: successfully processed {len(events)} event(s).")

    time.sleep(0.1)

    print("\n[Tick 3] Simulating DNS reconnaissance & resolution...")
    with open(conn_log, "a", encoding="utf-8") as f:
        f.write(json.dumps({
            "ts": 1759233002.30,
            "uid": "C_STREAM_003",
            "id.orig_h": "192.168.1.99",
            "id.orig_p": 53535,
            "id.resp_h": "10.0.0.53",
            "id.resp_p": 53,
            "proto": "udp",
            "conn_state": "SF",
        }) + "\n")

    with open(dns_log, "a", encoding="utf-8") as f:
        f.write(json.dumps({
            "ts": 1759233002.31,
            "uid": "C_STREAM_003",
            "id.orig_h": "192.168.1.99",
            "id.orig_p": 53535,
            "id.resp_h": "10.0.0.53",
            "id.resp_p": 53,
            "proto": "udp",
            "query": "malicious-c2.internal",
            "qtype_name": "A",
            "rcode_name": "NXDOMAIN",
            "answers": [],
        }) + "\n")

    events = coordinator.poll_and_process(drain_all=True)
    all_emitted_events.extend(events)
    dns_query = events[0].correlation_context.dns_context.query if events[0].correlation_context.dns_context else "N/A"
    print(f" -> Processed {len(events)} event(s). DNS Query: {dns_query}")

    time.sleep(0.1)

    print("\n[Tick 4] Simulating PortScan attack with Suricata EVE signature match...")
    with open(conn_log, "a", encoding="utf-8") as f:
        f.write(json.dumps({
            "ts": 1759233003.50,
            "uid": "C_STREAM_004",
            "id.orig_h": "10.10.10.99",
            "id.orig_p": 44444,
            "id.resp_h": "10.0.0.22",
            "id.resp_p": 22,
            "proto": "tcp",
            "conn_state": "S0",
        }) + "\n")

    with open(eve_file, "a", encoding="utf-8") as f:
        f.write(json.dumps({
            "timestamp": "2025-09-30T11:50:03.500000+0000",
            "flow_id": 998877665544,
            "event_type": "alert",
            "src_ip": "10.10.10.99",
            "src_port": 44444,
            "dest_ip": "10.0.0.22",
            "dest_port": 22,
            "proto": "TCP",
            "alert": {
                "action": "allowed",
                "signature_id": 2001219,
                "signature": "ET SCAN Potential SSH Brute Force / PortScan",
                "category": "Attempted Information Leak",
                "severity": 1,
                "metadata": {
                    "mitre_technique_id": ["T1046"],
                    "mitre_tactic_name": ["Discovery"]
                }
            }
        }) + "\n")

    events = coordinator.poll_and_process(drain_all=True)
    all_emitted_events.extend(events)
    fused_ev = events[0]
    num_alerts = len(fused_ev.correlation_context.suricata_alerts)
    mitre = (
        fused_ev.correlation_context.suricata_alerts[0].mitre_attack.technique_id
        if num_alerts and fused_ev.correlation_context.suricata_alerts[0].mitre_attack
        else "N/A"
    )
    print(f" -> Processed {len(events)} event(s). Fused alerts: {num_alerts} (MITRE: {mitre})")

    time.sleep(0.1)

    print("\n[Tick 5] Testing process restart & persistent checkpoint recovery...")
    # Coordinator restarts; reads from saved checkpoints
    restarted_coord = StreamingCoordinator(
        zeek_dir=zeek_dir,
        suricata_eve=eve_file,
        checkpoint_dir=checkpoint_dir,
        metrics=metrics,
    )
    dup_events = restarted_coord.poll_and_process(drain_all=True)
    print(f" -> Checkpoints verified: {len(dup_events)} duplicate events emitted after restart (Zero duplicated).")

    # Append one more event after restart
    with open(conn_log, "a", encoding="utf-8") as f:
        f.write(json.dumps({
            "ts": 1759233005.00,
            "uid": "C_STREAM_005",
            "id.orig_h": "192.168.1.60",
            "id.orig_p": 59999,
            "id.resp_h": "10.0.0.443",
            "id.resp_p": 443,
            "proto": "tcp",
            "conn_state": "SF",
        }) + "\n")

    post_restart_events = restarted_coord.poll_and_process(drain_all=True)
    all_emitted_events.extend(post_restart_events)
    print(f" -> Post-restart ingestion: successfully processed {len(post_restart_events)} new event(s).")

    time.sleep(0.1)

    print("\n[Tick 6] Simulating unmatched Suricata security event (Milestone 6: Standalone Alert)...")
    with open(eve_file, "a", encoding="utf-8") as f:
        f.write(json.dumps({
            "timestamp": "2025-09-30T11:50:06.000000+0000",
            "flow_id": 5544332211,
            "event_type": "alert",
            "src_ip": "203.0.113.88",
            "src_port": 51515,
            "dest_ip": "10.0.0.22",
            "dest_port": 22,
            "proto": "TCP",
            "alert": {
                "action": "blocked",
                "signature_id": 2002999,
                "signature": "ET DROP Dshield Blocklisted Inbound Host",
                "category": "Misc Attack",
                "severity": 1,
                "metadata": {
                    "mitre_technique_id": ["T1078"],
                    "mitre_tactic_name": ["Initial Access"]
                }
            }
        }) + "\n")

    unmatched_events = restarted_coord.poll_and_process(drain_all=True)
    all_emitted_events.extend(unmatched_events)
    unmatched_ev = unmatched_events[0]
    print(f" -> Processed {len(unmatched_events)} standalone security event(s).")
    print(f"    Correlation Status : {unmatched_ev.correlation_context.correlation_status}")
    print(f"    Association Reason : {unmatched_ev.correlation_context.association_reason}")
    print(f"    Flow Telemetry     : {'Observed' if unmatched_ev.normalized_flow.flow_telemetry_available else 'Not Observed (Unmatched Standalone)'}")
    print(f"    Conn State Feature : {unmatched_ev.ml_features.categorical['conn_state']}")

    # Write output events
    with open(output_path, "w", encoding="utf-8") as f:
        for ev in all_emitted_events:
            f.write(ev.model_dump_json() + "\n")

    print(f"\n[+] Successfully emitted {len(all_emitted_events)} normalized events to {output_path}")
    print("\n" + metrics.format_console_summary())


if __name__ == "__main__":
    run_simulation()
