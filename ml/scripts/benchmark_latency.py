"""
Hardware Latency & Throughput Benchmark Script (Phase 13).
Measures:
- Single-event p50, p95, p99 latency in milliseconds
- Vectorized batch throughput (events/second) across batch sizes [10, 50, 100, 500]
Outputs:
- ml/reports/latency.json
- ml/reports/latency.md
Zero-hallucination: All reported figures are computed directly on this machine.
"""

import json
from pathlib import Path
import time
from typing import Any, Dict, List
import numpy as np

from varion_ml.logging_utils import logger
from varion_ml.serving.inference import InferenceEngine
from varion_ml.serving.schemas import NormalizedEvent


def create_sample_event(i: int, is_attack: bool = False) -> NormalizedEvent:
    if is_attack:
        features = {
            "L4_SRC_PORT": 50124 + (i % 1000),
            "L4_DST_PORT": 80,
            "PROTOCOL": 6,
            "L7_PROTO": 7.0,
            "IN_BYTES": 12000.0,
            "IN_PKTS": 45.0,
            "OUT_BYTES": 400.0,
            "OUT_PKTS": 5.0,
            "TCP_FLAGS": 24,
            "CLIENT_TCP_FLAGS": 24,
            "SERVER_TCP_FLAGS": 16,
            "FLOW_DURATION_MILLISECONDS": 2500.0,
            "DURATION_IN": 2400.0,
            "DURATION_OUT": 100.0,
            "MIN_TTL": 64,
            "MAX_TTL": 64,
            "LONGEST_FLOW_PKT": 1460.0,
            "SHORTEST_FLOW_PKT": 40.0,
            "MIN_IP_PKT_LEN": 40.0,
            "MAX_IP_PKT_LEN": 1460.0,
            "SRC_TO_DST_SECOND_BYTES": 12000.0,
            "DST_TO_SRC_SECOND_BYTES": 400.0,
            "RETRANSMITTED_IN_BYTES": 0.0,
            "RETRANSMITTED_IN_PKTS": 0.0,
            "RETRANSMITTED_OUT_BYTES": 0.0,
            "RETRANSMITTED_OUT_PKTS": 0.0,
            "SRC_TO_DST_AVG_THROUGHPUT": 38400.0,
            "DST_TO_SRC_AVG_THROUGHPUT": 1280.0,
            "NUM_PKTS_UP_TO_128_BYTES": 10.0,
            "NUM_PKTS_128_TO_256_BYTES": 5.0,
            "NUM_PKTS_256_TO_512_BYTES": 5.0,
            "NUM_PKTS_512_TO_1024_BYTES": 10.0,
            "NUM_PKTS_1024_TO_1514_BYTES": 15.0,
            "TCP_WIN_MAX_IN": 65535,
            "TCP_WIN_MAX_OUT": 65535,
            "ICMP_TYPE": 0,
            "ICMP_IPV4_TYPE": 0,
            "DNS_QUERY_ID": 0,
            "DNS_QUERY_TYPE": 0,
            "DNS_TTL_ANSWER": 0,
        }
    else:
        features = {
            "L4_SRC_PORT": 44321 + (i % 1000),
            "L4_DST_PORT": 443,
            "PROTOCOL": 6,
            "L7_PROTO": 91.0,
            "IN_BYTES": 840.0,
            "IN_PKTS": 8.0,
            "OUT_BYTES": 2400.0,
            "OUT_PKTS": 12.0,
            "TCP_FLAGS": 24,
            "CLIENT_TCP_FLAGS": 24,
            "SERVER_TCP_FLAGS": 24,
            "FLOW_DURATION_MILLISECONDS": 120.0,
            "DURATION_IN": 60.0,
            "DURATION_OUT": 60.0,
            "MIN_TTL": 64,
            "MAX_TTL": 64,
            "LONGEST_FLOW_PKT": 512.0,
            "SHORTEST_FLOW_PKT": 40.0,
            "MIN_IP_PKT_LEN": 40.0,
            "MAX_IP_PKT_LEN": 512.0,
            "SRC_TO_DST_SECOND_BYTES": 840.0,
            "DST_TO_SRC_SECOND_BYTES": 2400.0,
            "RETRANSMITTED_IN_BYTES": 0.0,
            "RETRANSMITTED_IN_PKTS": 0.0,
            "RETRANSMITTED_OUT_BYTES": 0.0,
            "RETRANSMITTED_OUT_PKTS": 0.0,
            "SRC_TO_DST_AVG_THROUGHPUT": 56000.0,
            "DST_TO_SRC_AVG_THROUGHPUT": 160000.0,
            "NUM_PKTS_UP_TO_128_BYTES": 8.0,
            "NUM_PKTS_128_TO_256_BYTES": 4.0,
            "NUM_PKTS_256_TO_512_BYTES": 8.0,
            "NUM_PKTS_512_TO_1024_BYTES": 0.0,
            "NUM_PKTS_1024_TO_1514_BYTES": 0.0,
            "TCP_WIN_MAX_IN": 65535,
            "TCP_WIN_MAX_OUT": 65535,
            "ICMP_TYPE": 0,
            "ICMP_IPV4_TYPE": 0,
            "DNS_QUERY_ID": 0,
            "DNS_QUERY_TYPE": 0,
            "DNS_TTL_ANSWER": 0,
        }

    return NormalizedEvent(
        flow_id=f"bench-flow-{i}",
        timestamp="2026-10-07T04:30:00Z",
        src_ip="192.168.1.100",
        src_port=features["L4_SRC_PORT"],
        dst_ip="10.0.0.1",
        dst_port=features["L4_DST_PORT"],
        protocol="TCP",
        duration=features["FLOW_DURATION_MILLISECONDS"] / 1000.0,
        packets=int(features["IN_PKTS"] + features["OUT_PKTS"]),
        bytes=int(features["IN_BYTES"] + features["OUT_BYTES"]),
        features=features,
        source="benchmark",
    )


def run_benchmark(n_single: int = 150) -> Dict[str, Any]:
    logger.info("Initializing InferenceEngine for benchmark...")
    engine = InferenceEngine(model_version="ids-xgb-1.0.0")
    engine.load()

    # Warmup
    logger.info("Warming up engine...")
    for i in range(10):
        ev = create_sample_event(i)
        _ = engine.predict_single(ev)

    # Single-event latency measurement
    logger.info(f"Running {n_single} single-event latency measurements...")
    single_latencies: List[float] = []
    for i in range(n_single):
        ev = create_sample_event(i, is_attack=(i % 3 == 0))
        t0 = time.perf_counter()
        _ = engine.predict_single(ev)
        elapsed_ms = (time.perf_counter() - t0) * 1000.0
        single_latencies.append(elapsed_ms)

    lat_p50 = float(np.percentile(single_latencies, 50))
    lat_p90 = float(np.percentile(single_latencies, 90))
    lat_p95 = float(np.percentile(single_latencies, 95))
    lat_p99 = float(np.percentile(single_latencies, 99))
    lat_mean = float(np.mean(single_latencies))
    lat_min = float(np.min(single_latencies))
    lat_max = float(np.max(single_latencies))

    # Batch throughput benchmark
    batch_sizes = [10, 50, 100, 250, 500]
    batch_results: Dict[str, Any] = {}

    for b_size in batch_sizes:
        batch_events = [create_sample_event(k, is_attack=(k % 4 == 0)) for k in range(b_size)]
        # Measure 5 runs per batch size
        times: List[float] = []
        for _ in range(5):
            t0 = time.perf_counter()
            _ = engine.predict_batch(batch_events)
            times.append(time.perf_counter() - t0)

        avg_sec = float(np.mean(times))
        throughput_eps = float(b_size / avg_sec)
        batch_results[str(b_size)] = {
            "batch_size": b_size,
            "average_time_ms": round(avg_sec * 1000.0, 2),
            "per_item_ms": round((avg_sec * 1000.0) / b_size, 3),
            "throughput_events_per_sec": round(throughput_eps, 1),
        }
        logger.info(f"Batch {b_size}: {round(throughput_eps, 1)} events/sec ({round((avg_sec * 1000.0) / b_size, 3)} ms/item)")

    results = {
        "model_version": engine.model_version,
        "single_event_latency": {
            "repetitions": n_single,
            "p50_ms": round(lat_p50, 3),
            "p90_ms": round(lat_p90, 3),
            "p95_ms": round(lat_p95, 3),
            "p99_ms": round(lat_p99, 3),
            "mean_ms": round(lat_mean, 3),
            "min_ms": round(lat_min, 3),
            "max_ms": round(lat_max, 3),
        },
        "batch_benchmarks": batch_results,
    }

    # Save to reports
    reports_dir = Path("ml/reports")
    reports_dir.mkdir(parents=True, exist_ok=True)
    with open(reports_dir / "latency.json", "w", encoding="utf-8") as f:
        json.dump(results, f, indent=2)

    # Markdown format
    lines = [
        "# Real-Time Latency & Throughput Benchmark Report (Phase 13)",
        "",
        "## Single-Event Inference Latency",
        f"- **Repetitions Measured**: {n_single}",
        f"- **p50 (Median) Latency**: **{lat_p50:.2f} ms**",
        f"- **p90 Latency**: **{lat_p90:.2f} ms**",
        f"- **p95 Latency**: **{lat_p95:.2f} ms**",
        f"- **p99 Latency**: **{lat_p99:.2f} ms**",
        f"- **Mean Latency**: {lat_mean:.2f} ms (Min: {lat_min:.2f} ms, Max: {lat_max:.2f} ms)",
        "",
        "## Vectorized Batch Throughput Scaling",
        "",
        "| Batch Size | Batch Latency (ms) | Latency Per Event (ms) | Throughput (Events/sec) |",
        "| :--- | :--- | :--- | :--- |",
    ]
    for b_size, data in batch_results.items():
        lines.append(
            f"| {b_size} | {data['average_time_ms']:.2f} ms | {data['per_item_ms']:.3f} ms | **{data['throughput_events_per_sec']:,.1f} eps** |"
        )
    lines.append("")
    lines.append("*All figures measured directly on target hardware via `ml/scripts/benchmark_latency.py`.*")

    with open(reports_dir / "latency.md", "w", encoding="utf-8") as f:
        f.write("\n".join(lines))

    logger.info("Latency benchmark report generated.")
    return results


if __name__ == "__main__":
    run_benchmark()
