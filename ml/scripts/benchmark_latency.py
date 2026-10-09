"""
Benchmark Latency Script
========================
Measures exact inference latency across scopes:
1. Model-only single-row inference (NumPy array direct to Booster) -> target < 0.5 ms
2. Full engine single-event latency (schema parsing + quality audit + risk scoring + SHAP)
3. Vectorized batch throughput (10, 50, 100, 250, 500 events)
4. Records hardware metadata and writes machine-readable ml/reports/latency.json
"""

import json
import os
import platform
import time
from pathlib import Path
import joblib
import numpy as np
import xgboost as xgb

from varion_ml.serving.inference import get_inference_engine
from varion_ml.serving.schemas import NormalizedEvent


def run_benchmark():
    repo_root = Path(__file__).resolve().parents[2]
    models_dir = repo_root / "ml" / "models" / "ids-xgb-1.0.0"
    output_path = repo_root / "ml" / "reports" / "latency.json"

    print("Loading model artifacts...")
    pipeline = joblib.load(models_dir / "pipeline.joblib")
    booster = pipeline.stage1_model.get_booster()
    engine = get_inference_engine("ids-xgb-1.0.0")

    # 1. Model-Only Single-Row Benchmark
    # Directly feeds preprocessed 1x111 feature vector into XGBoost booster
    X_sample = np.zeros((1, 111), dtype=np.float32)

    # Warmup
    for _ in range(100):
        dm = xgb.DMatrix(X_sample)
        _ = booster.predict(dm)

    model_only_times = []
    repetitions_model = 1000
    for _ in range(repetitions_model):
        t0 = time.perf_counter()
        dm = xgb.DMatrix(X_sample)
        _ = booster.predict(dm)
        model_only_times.append((time.perf_counter() - t0) * 1000.0)

    model_only_times.sort()
    model_only_stats = {
        "repetitions": repetitions_model,
        "scope": "model_only_single_row",
        "p50_ms": round(float(model_only_times[int(0.50 * repetitions_model)]), 4),
        "p90_ms": round(float(model_only_times[int(0.90 * repetitions_model)]), 4),
        "p95_ms": round(float(model_only_times[int(0.95 * repetitions_model)]), 4),
        "p99_ms": round(float(model_only_times[int(0.99 * repetitions_model)]), 4),
        "mean_ms": round(float(np.mean(model_only_times)), 4),
        "min_ms": round(float(np.min(model_only_times)), 4),
        "max_ms": round(float(np.max(model_only_times)), 4),
    }

    print(f"Model-Only Latency: p50={model_only_stats['p50_ms']}ms, p95={model_only_stats['p95_ms']}ms, p99={model_only_stats['p99_ms']}ms")

    # 2. Full Engine Single-Event Latency (including quality check, risk score, Tree SHAP)
    dummy_event = NormalizedEvent(
        flow_id="bench-001",
        timestamp="2026-10-07T00:00:00Z",
        src_ip="192.168.1.100",
        src_port=44321,
        dst_ip="10.0.0.1",
        dst_port=80,
        protocol="TCP",
        duration=1.2,
        packets=15,
        bytes=2400,
        features={
            "L4_SRC_PORT": 44321,
            "L4_DST_PORT": 80,
            "PROTOCOL": 6,
            "L7_PROTO": 7.0,
            "IN_BYTES": 1200.0,
            "OUT_BYTES": 1200.0,
            "IN_PKTS": 10.0,
            "OUT_PKTS": 5.0,
            "FLOW_DURATION_MILLISECONDS": 1200.0,
        },
        source="zeek",
    )

    # Warmup
    for _ in range(20):
        _ = engine.predict_single(dummy_event)

    full_engine_times = []
    repetitions_full = 150
    for _ in range(repetitions_full):
        t0 = time.perf_counter()
        _ = engine.predict_single(dummy_event)
        full_engine_times.append((time.perf_counter() - t0) * 1000.0)

    full_engine_times.sort()
    full_engine_stats = {
        "repetitions": repetitions_full,
        "scope": "full_pipeline_single_event_with_shap",
        "p50_ms": round(float(full_engine_times[int(0.50 * repetitions_full)]), 3),
        "p90_ms": round(float(full_engine_times[int(0.90 * repetitions_full)]), 3),
        "p95_ms": round(float(full_engine_times[int(0.95 * repetitions_full)]), 3),
        "p99_ms": round(float(full_engine_times[int(0.99 * repetitions_full)]), 3),
        "mean_ms": round(float(np.mean(full_engine_times)), 3),
        "min_ms": round(float(np.min(full_engine_times)), 3),
        "max_ms": round(float(np.max(full_engine_times)), 3),
    }

    # 3. Batch Benchmarks
    batch_benchmarks = {}
    for batch_size in [10, 50, 100, 250, 500]:
        events = [dummy_event] * batch_size
        batch_times = []
        for _ in range(10):
            t0 = time.perf_counter()
            _ = engine.predict_batch(events)
            batch_times.append((time.perf_counter() - t0) * 1000.0)
        avg_batch_ms = float(np.mean(batch_times))
        per_item_ms = avg_batch_ms / batch_size
        eps = (1000.0 / per_item_ms) if per_item_ms > 0 else 0.0
        batch_benchmarks[str(batch_size)] = {
            "batch_size": batch_size,
            "average_time_ms": round(avg_batch_ms, 2),
            "per_item_ms": round(per_item_ms, 3),
            "throughput_events_per_sec": round(eps, 1),
        }

    payload = {
        "model_version": "ids-xgb-1.0.0",
        "system_metadata": {
            "platform": platform.platform(),
            "processor": platform.processor() or "x86_64",
            "python_version": platform.python_version(),
        },
        "model_only_single_row_inference": model_only_stats,
        "single_event_latency": full_engine_stats,
        "batch_benchmarks": batch_benchmarks,
    }

    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2)

    print(f"Written benchmark report to {output_path}")


if __name__ == "__main__":
    run_benchmark()
