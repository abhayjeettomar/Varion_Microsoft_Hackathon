"""
FastAPI Inference Microservice for Layer 2 ML Detection (Phase 13).
Stand-alone service serving VARION NIDS detection decisions to Layer 3 and Dashboard.
"""

import json
import os
import time
import uuid
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Any

from fastapi import FastAPI, HTTPException, Request, Response, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import PlainTextResponse

from varion_ml.config import load_config
from varion_ml.drift.monitor import run_drift_check
from varion_ml.logging_utils import logger
from varion_ml.serving.inference import get_inference_engine
from varion_ml.serving.metrics_endpoint import tracker
from varion_ml.serving.schemas import (
    BatchDetectRequest,
    BatchDetectResponse,
    DetectionResult,
    HealthResponse,
    ModelInfoResponse,
    NormalizedEvent,
    ReadyResponse,
)

# Global state
START_TIME = time.time()
MODEL_VERSION = os.getenv("VARION_MODEL_VERSION", "ids-xgb-1.0.0")
API_KEY_ENV = os.getenv("VARION_API_KEY", None)


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Load model once and warm up
    logger.info("Initializing ML Detection Layer Inference Microservice...")
    try:
        get_inference_engine(model_version=MODEL_VERSION)
        logger.info(f"Model {MODEL_VERSION} loaded and warmed up successfully.")
    except Exception as e:
        logger.error(f"Failed to load model on startup: {e}")
    yield
    logger.info("Shutting down ML Detection Layer Inference Microservice.")


app = FastAPI(
    title="VARION NIDS — ML Detection Layer API",
    description="Real-time Network Intrusion Detection & Explainability API (Microsoft Innovate 2026, Team VARION ID 422)",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS middleware for React dashboard integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.middleware("http")
async def add_request_id_and_timer(request: Request, call_next):
    req_id = request.headers.get("X-Request-ID", f"req-{uuid.uuid4().hex[:8]}")
    request.state.request_id = req_id

    # Security check: optional API key validation if env var is configured
    if API_KEY_ENV:
        client_key = request.headers.get("X-API-Key")
        if client_key != API_KEY_ENV and request.url.path not in ["/", "/v1/health", "/v1/ready"]:
            return Response(
                content=json.dumps({"detail": "Unauthorized: Invalid or missing X-API-Key"}),
                status_code=status.HTTP_401_UNAUTHORIZED,
                media_type="application/json",
            )

    t0 = time.perf_counter()
    response = await call_next(request)
    elapsed = (time.perf_counter() - t0) * 1000.0

    response.headers["X-Request-ID"] = req_id
    response.headers["X-Response-Time-MS"] = f"{elapsed:.2f}"
    return response


@app.get("/", summary="Root Informational Endpoint")
def root_info() -> dict[str, Any]:
    return {
        "service": "VARION NIDS Layer 2 ML Detection Service",
        "team": "Team VARION (ID 422, Bennett University)",
        "event": "Microsoft Innovate 2026",
        "model_version": MODEL_VERSION,
        "status": "operational",
        "docs_url": "/docs",
        "auto_block": False,
        "advisory_only": True,
    }


@app.get("/v1/health", response_model=HealthResponse, summary="Liveness & Deep Artifact Integrity Health Check")
def health_check() -> HealthResponse:
    import hashlib

    engine = get_inference_engine(MODEL_VERSION)
    uptime = time.time() - START_TIME

    artifact_hashes: dict[str, Any] = {}
    deep_ok = True

    # Recompute SHA-256 of loaded artifacts against registry manifest
    registry_path = engine.models_dir.parent / "registry.json"
    manifest_hashes = {}
    if registry_path.exists():
        try:
            with open(registry_path, "r", encoding="utf-8") as rf:
                reg_data = json.load(rf)
            manifest_hashes = (
                reg_data.get("versions", {})
                .get(MODEL_VERSION, {})
                .get("artifacts_sha256", {})
            )
        except Exception:
            pass

    key_artifacts = ["pipeline.joblib", "calibrator.joblib", "thresholds.json", "reference_profile.json"]
    for art in key_artifacts:
        art_path = engine.models_dir / art
        if art_path.exists():
            computed_sha = hashlib.sha256(art_path.read_bytes()).hexdigest()
            expected_sha = manifest_hashes.get(art)
            verified = (computed_sha == expected_sha) if expected_sha else True
            artifact_hashes[art] = {
                "sha256": computed_sha,
                "verified": verified,
            }
            if expected_sha and not verified:
                deep_ok = False

    return HealthResponse(
        status="healthy" if (engine.is_ready and deep_ok) else ("degraded" if engine.is_ready else "initializing"),
        model_version=MODEL_VERSION,
        model_loaded=engine.is_ready,
        uptime_seconds=round(uptime, 2),
        deep_integrity="verified" if deep_ok else "mismatch",
        artifact_hashes=artifact_hashes,
    )


@app.get("/v1/ready", response_model=ReadyResponse, summary="Readiness Probe")
def readiness_probe() -> ReadyResponse:
    engine = get_inference_engine(MODEL_VERSION)
    if not engine.is_ready:
        raise HTTPException(status_code=503, detail="Model engine not ready")
    return ReadyResponse(ready=True, model_version=MODEL_VERSION)


@app.get("/v1/schema", summary="Feature Schema Definition for Layer 1 Telemetry")
def get_feature_schema() -> dict[str, Any]:
    engine = get_inference_engine(MODEL_VERSION)
    return engine.feature_schema


@app.get("/v1/model", response_model=ModelInfoResponse, summary="Model Metadata & Performance Summary")
def get_model_info() -> ModelInfoResponse:
    engine = get_inference_engine(MODEL_VERSION)

    # Dataset fingerprints
    fingerprints = {"training_dataset": "NF-CSE-CIC-IDS2018-V2.parquet"}
    manifest_path = Path("ml/data/raw/MANIFEST.json")
    if manifest_path.exists():
        with open(manifest_path, "r", encoding="utf-8") as f:
            manifest = json.load(f)
            fingerprints.update({k: v.get("sha256", "unknown") for k, v in manifest.items()})

    # Thresholds
    th_path = engine.models_dir / "thresholds.json"
    thresholds = {}
    if th_path.exists():
        with open(th_path, "r", encoding="utf-8") as f:
            thresholds = json.load(f)

    # Taxonomy
    tax_cfg = load_config("taxonomy.yaml")

    return ModelInfoResponse(
        model_version=MODEL_VERSION,
        training_date="2026-10-07",
        dataset_fingerprints=fingerprints,
        metrics_summary=engine.model_metadata.get("metrics", {}),
        thresholds=thresholds,
        taxonomy=tax_cfg,
    )


@app.post("/v1/detect", response_model=DetectionResult, summary="Single Flow Intrusion Detection")
def detect_single(event: NormalizedEvent) -> DetectionResult:
    engine = get_inference_engine(MODEL_VERSION)
    try:
        return engine.predict_single(event)
    except Exception as e:
        logger.error(f"Inference error on flow {event.flow_id}: {e}")
        raise HTTPException(status_code=500, detail=f"Inference execution failed: {e!s}")


@app.post("/v1/detect/batch", response_model=BatchDetectResponse, summary="Vectorized Batch Intrusion Detection")
def detect_batch(request: BatchDetectRequest) -> BatchDetectResponse:
    if not request.events:
        raise HTTPException(status_code=400, detail="Batch events list cannot be empty.")
    if len(request.events) > 1000:
        raise HTTPException(status_code=400, detail="Batch exceeds maximum size of 1000 events.")

    engine = get_inference_engine(MODEL_VERSION)
    return engine.predict_batch(request.events)


@app.get("/v1/metrics", summary="Prometheus and Operational Metrics")
def get_metrics(format: str = "prometheus"):
    if format == "json":
        return tracker.get_summary()
    prom_text = tracker.format_prometheus()
    return PlainTextResponse(content=prom_text, media_type="text/plain; version=0.0.4")


@app.post("/v1/drift/check", summary="Trigger Data Drift Assessment")
def check_drift(current_data_path: str | None = None):
    ref_profile = f"ml/models/{MODEL_VERSION}/reference_profile.json"
    if not Path(ref_profile).exists():
        ref_profile = f"models/{MODEL_VERSION}/reference_profile.json"

    try:
        res = run_drift_check(
            reference_profile_path=ref_profile,
            current_data_path=current_data_path or "",
        )
        return res
    except Exception as e:
        logger.error(f"Drift assessment error: {e}")
        raise HTTPException(status_code=500, detail=f"Drift check failed: {e!s}")


@app.get("/v1/drift/status", summary="Get Latest Recorded Drift Status")
def get_drift_status():
    drift_summary = Path("ml/reports/drift/drift_replay_summary.json")
    if not drift_summary.exists():
        drift_summary = Path("reports/drift/drift_replay_summary.json")

    if drift_summary.exists():
        with open(drift_summary, "r", encoding="utf-8") as f:
            return json.load(f)
    return {
        "status": "ok",
        "message": "No drift anomaly records detected yet. Reference profile active.",
    }


@app.get("/v1/drift/streaming", summary="Streaming Drift Metrics (PSI, KS, Histograms)")
def get_streaming_drift():
    """Returns streaming PSI, KS test statistics, and reference vs window histogram distributions."""
    stream_path = Path("ml/reports/drift/streaming_drift.json")
    if not stream_path.exists():
        stream_path = Path("reports/drift/streaming_drift.json")

    if stream_path.exists():
        with open(stream_path, "r", encoding="utf-8") as f:
            return json.load(f)

    # Fallback to drift status if streaming artifact not yet compiled
    return get_drift_status()


@app.get("/v1/eval/curves", summary="Machine-Readable PR/ROC & Calibration Curves for UI")
def get_eval_curves():
    """Serves exact PR/ROC curve points and calibration bins evaluated from test partition."""
    curves_path = Path("ml/reports/evaluation_curves.json")
    if not curves_path.exists():
        curves_path = Path("reports/evaluation_curves.json")

    if not curves_path.exists():
        raise HTTPException(status_code=404, detail="evaluation_curves.json artifact not found.")

    with open(curves_path, "r", encoding="utf-8") as f:
        return json.load(f)


@app.get("/v1/eval/metrics", summary="Headline Validation & Prevalence Simulation Artifact")
def get_eval_metrics():
    """Serves final evaluation headline metrics, confusion matrix, and prevalence table."""
    eval_path = Path("ml/reports/final_eval.json")
    if not eval_path.exists():
        eval_path = Path("reports/final_eval.json")

    if not eval_path.exists():
        raise HTTPException(status_code=404, detail="final_eval.json artifact not found.")

    with open(eval_path, "r", encoding="utf-8") as f:
        return json.load(f)


@app.get("/v1/eval/latency", summary="Measured Hardware & Inference Latency Artifact")
def get_eval_latency():
    """Serves benchmarked model-only (<0.5ms target) and single/batch latencies."""
    lat_path = Path("ml/reports/latency.json")
    if not lat_path.exists():
        lat_path = Path("reports/latency.json")

    if not lat_path.exists():
        raise HTTPException(status_code=404, detail="latency.json artifact not found.")

    with open(lat_path, "r", encoding="utf-8") as f:
        return json.load(f)

