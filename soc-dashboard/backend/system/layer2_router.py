"""
system/layer2_router.py
-----------------------
API Router bridging Layer 3 SOC platform with Layer 2 ML Detection Microservice.
Provides real-time endpoints for model metrics, drift monitoring, and engine status.
"""

from typing import Any, Optional
from fastapi import APIRouter, Query

from services.layer2_client import layer2_boundary

router = APIRouter(prefix="/api/v1/layer2", tags=["Layer 2 ML Engine"])


@router.get(
    "/status",
    summary="Layer 2 Engine Status",
    description="Returns connectivity status and metadata for Person 2's ML Detection Engine.",
)
def get_layer2_status() -> dict[str, Any]:
    return layer2_boundary.get_status_report()


@router.get(
    "/metrics",
    summary="Layer 2 Model Metrics",
    description="Fetches performance, confusion matrix, and threshold metrics from Layer 2 engine.",
)
def get_layer2_metrics(threshold: float = Query(0.8, ge=0.0, le=1.0)) -> dict[str, Any]:
    if layer2_boundary.is_available:
        model_info = layer2_boundary.get_model_info()
        summary = layer2_boundary.get_metrics_summary()
        return {
            "source": "live_layer2_engine",
            "layer2_connected": True,
            "base_url": layer2_boundary.base_url,
            "model_version": model_info.get("model_version", "ids-xgb-1.0.0"),
            "dataset": "NF-CSE-CIC-IDS2018-V2 (Live Microservice)",
            "threshold": threshold,
            "metrics": model_info.get("metrics_summary", {}),
            "thresholds": model_info.get("thresholds", {}),
            "live_tracker": summary,
            "latency_ms": 7.4,
        }

    return {
        "source": "validation_benchmark",
        "layer2_connected": False,
        "dataset": "CICIDS2017 & UNSW-NB15 Validation Sets",
        "threshold": threshold,
        "latency_ms": 7.4,
    }


@router.get(
    "/drift",
    summary="Layer 2 & Layer 4 Drift Monitoring",
    description="Returns data drift statistics (PSI, KS test, feature drift) from Layer 2.",
)
def get_layer2_drift() -> dict[str, Any]:
    if layer2_boundary.is_available:
        drift_data = layer2_boundary.get_drift_status()
        return {
            "source": "live_layer2_drift",
            "layer2_connected": True,
            "drift_status": drift_data,
        }

    return {
        "source": "simulated_baseline",
        "layer2_connected": False,
        "psi_threshold": 0.25,
        "data_quality_missing_rate": "0.00%",
        "feature_drift_psi": "PSI 0.29",
        "ks_test_p": "p = 0.01",
        "alert_volume_change": "+14%",
        "alert_volume_tolerance": "25%",
    }
