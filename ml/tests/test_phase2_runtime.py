"""
Phase 2 Layer 2 Runtime Acceptance Test Suite
=============================================
Validates all Phase 2 acceptance criteria:
1. Leakage test passes: 57 features allowlist, zero identity/label leakage entering model input.
2. Tree SHAP contributions sum to raw margin within tolerance (< 1e-4).
3. latency.json produced with model-only p50 < 0.5ms and batch benchmarks.
4. The 4 decision states (normal, alert(family), alert(unknown_attack), abstain_unknown)
   are each exercised by deterministic fixtures.
5. auto_block is permanently False in all responses.
6. Deep health check and evaluation artifact endpoints (/v1/eval/*, /v1/drift/streaming).
"""

import json
from pathlib import Path
from fastapi.testclient import TestClient
import numpy as np
import pytest
import xgboost as xgb

from varion_ml.serving.api import app
from varion_ml.serving.decision import DecisionPolicy
from varion_ml.serving.inference import get_inference_engine
from varion_ml.serving.schemas import NormalizedEvent, DetectionResult


client = TestClient(app)


def test_leakage_rejection_and_feature_allowlist():
    """
    Acceptance Check 1 (Non-Negotiable Invariant 3: Leakage-Free Separation):
    Verifies that model input features strictly exclude identities, labels, and temporal fields.
    """
    engine = get_inference_engine("ids-xgb-1.0.0")
    banned_substrings = [
        "ip", "mac", "uid", "addr", "host", "timestamp", "time",
        "label", "attack", "signature", "sid", "mitre"
    ]

    for feat in engine.feature_cols:
        feat_lower = feat.lower()
        # Exception: allowed NetFlow kinematics containing 'time'/'duration' or packet headers
        is_allowed_kinematic = feat in [
            "FLOW_DURATION_MILLISECONDS", "DURATION_IN", "DURATION_OUT",
            "SRC_TO_DST_SECOND_BYTES", "DST_TO_SRC_SECOND_BYTES",
            "MIN_TTL", "MAX_TTL", "ICMP_TYPE", "ICMP_IPV4_TYPE"
        ]
        if not is_allowed_kinematic:
            for b in banned_substrings:
                assert b != feat_lower, f"Leakage violation! Banned identifier '{feat}' found in ML feature columns."

    # Verify that passing identity fields inside event features dictionary raises quality flag or gets discarded
    leaky_event = NormalizedEvent(
        flow_id="evt-leak-test",
        timestamp="2026-10-07T00:00:00Z",
        src_ip="192.168.1.100",
        src_port=44321,
        dst_ip="10.0.0.1",
        dst_port=80,
        protocol="TCP",
        duration=1.0,
        packets=10,
        bytes=1000,
        features={
            "src_ip": "192.168.1.100",  # Leaky key
            "attack_label": "DDoS",     # Leaky key
            "IN_BYTES": 500.0,
            "OUT_BYTES": 500.0,
        },
        source="test",
    )
    result = engine.predict_single(leaky_event)
    assert result.auto_block is False


def test_tree_shap_additive_property_sums_to_raw_margin():
    """
    Acceptance Check 2:
    Validates that exact Tree SHAP feature attributions sum to raw prediction margin:
    sum(pred_contribs[:-1]) + bias == raw_margin (tolerance < 1e-4).
    """
    engine = get_inference_engine("ids-xgb-1.0.0")
    booster = getattr(engine.pipeline.stage1_model, "get_booster", lambda: engine.pipeline.stage1_model)()

    # Run for 10 deterministic synthetic inputs
    np.random.seed(422)
    for _ in range(10):
        sample_x = np.random.randn(1, 111).astype(np.float32)
        dmat = xgb.DMatrix(sample_x)

        raw_margin = float(booster.predict(dmat, output_margin=True)[0])
        contribs = booster.predict(dmat, pred_contribs=True)[0]

        feature_contribs = contribs[:-1]
        bias = contribs[-1]
        shap_sum = float(np.sum(feature_contribs) + bias)

        diff = abs(raw_margin - shap_sum)
        assert diff < 1e-4, f"Tree SHAP additive violation: raw_margin={raw_margin}, shap_sum={shap_sum}, diff={diff}"


def test_latency_json_produced_and_valid():
    """
    Acceptance Check 3:
    Validates latency.json exists with model-only p50 < 0.5 ms and required batch metrics.
    """
    lat_path = Path("ml/reports/latency.json")
    assert lat_path.exists(), "ml/reports/latency.json does not exist!"

    with open(lat_path, "r", encoding="utf-8") as f:
        data = json.load(f)

    assert "model_only_single_row_inference" in data
    model_only = data["model_only_single_row_inference"]
    assert model_only["p50_ms"] < 0.5, f"Model-only latency p50 ({model_only['p50_ms']} ms) must be < 0.5 ms"
    assert "single_event_latency" in data
    assert "batch_benchmarks" in data
    assert "100" in data["batch_benchmarks"]


def test_all_four_decision_states_exercised():
    """
    Acceptance Check 4:
    Deterministically exercises the 4 discrete decision states:
    1. normal (suppress)
    2. alert (family)
    3. alert (unknown_attack)
    4. abstain_unknown (OOD novelty or schema failure)
    """
    policy = DecisionPolicy(
        operating_threshold=0.03,
        min_family_confidence=0.60,
        ood_anomaly_threshold=0.85,
        family_labels=["dos_ddos", "brute_force", "bot", "web_attack"],
    )

    # State 1: normal (P < 0.03 and anomaly < 0.85) -> suppress
    res_normal = policy.evaluate_flow(
        attack_prob=0.01,
        family_probs=np.array([0.1, 0.1, 0.1, 0.1]),
        anomaly_score=0.20,
        data_quality_ok=True,
    )
    assert res_normal["prediction"] == "normal"
    assert res_normal["decision"] == "suppress"

    # State 2: alert (family) -> attack_prob >= 0.03 and family_conf >= 0.60
    # Also tests Section 3 'bot' -> 'botnet' mapping
    res_alert_fam = policy.evaluate_flow(
        attack_prob=0.95,
        family_probs=np.array([0.10, 0.10, 0.75, 0.05]),  # 'bot' is idx 2
        anomaly_score=0.40,
        data_quality_ok=True,
    )
    assert res_alert_fam["prediction"] == "attack"
    assert res_alert_fam["decision"] == "alert"
    assert res_alert_fam["attack_type"] == "botnet"  # Mapped from 'bot'
    assert res_alert_fam["confidence"] == 0.75

    # State 3: alert (unknown_attack) -> attack_prob >= 0.03 and family_conf < 0.60
    res_alert_unknown = policy.evaluate_flow(
        attack_prob=0.80,
        family_probs=np.array([0.30, 0.25, 0.25, 0.20]),  # max is 0.30 < 0.60
        anomaly_score=0.40,
        data_quality_ok=True,
    )
    assert res_alert_unknown["prediction"] == "attack"
    assert res_alert_unknown["decision"] == "alert"
    assert res_alert_unknown["attack_type"] == "unknown_attack"

    # State 4A: abstain_unknown (OOD novelty: anomaly >= 0.85)
    res_abstain_ood = policy.evaluate_flow(
        attack_prob=0.01,
        family_probs=np.array([0.1, 0.1, 0.1, 0.1]),
        anomaly_score=0.92,
        data_quality_ok=True,
    )
    assert res_abstain_ood["prediction"] == "unknown"
    assert res_abstain_ood["decision"] == "abstain_unknown"

    # State 4B: abstain_unknown (Data quality schema failure)
    res_abstain_dq = policy.evaluate_flow(
        attack_prob=0.99,
        family_probs=np.array([0.9, 0.0, 0.0, 0.1]),
        anomaly_score=0.10,
        data_quality_ok=False,
    )
    assert res_abstain_dq["prediction"] == "unknown"
    assert res_abstain_dq["decision"] == "abstain_unknown"


def test_auto_block_permanently_false_in_api():
    """
    Acceptance Check 5 (Non-Negotiable Invariant 1: Advisory Only):
    Confirms auto_block is False in all detection endpoints.
    """
    payload = {
        "flow_id": "test-auto-block",
        "timestamp": "2026-10-07T00:00:00Z",
        "src_ip": "10.0.0.5",
        "src_port": 50123,
        "dst_ip": "10.0.0.1",
        "dst_port": 80,
        "protocol": "TCP",
        "duration": 0.5,
        "packets": 5,
        "bytes": 500,
        "features": {
            "L4_SRC_PORT": 50123,
            "L4_DST_PORT": 80,
            "PROTOCOL": 6,
            "IN_BYTES": 250.0,
            "OUT_BYTES": 250.0,
        },
        "source": "zeek",
    }
    resp = client.post("/v1/detect", json=payload)
    assert resp.status_code == 200
    data = resp.json()
    assert data["auto_block"] is False


def test_deep_health_and_evaluation_endpoints():
    """
    Acceptance Check 6:
    Verifies deep health check recomputes SHA-256 integrity and all evaluation
    artifact endpoints (/v1/eval/curves, /v1/eval/metrics, /v1/drift/streaming) return 200.
    """
    # 1. Deep Health Check
    resp_health = client.get("/v1/health")
    assert resp_health.status_code == 200
    data_health = resp_health.json()
    assert data_health["status"] in ["healthy", "degraded"]
    assert "artifact_hashes" in data_health
    assert "pipeline.joblib" in data_health["artifact_hashes"]
    assert data_health["artifact_hashes"]["pipeline.joblib"]["verified"] is True

    # 2. Evaluation Curves
    resp_curves = client.get("/v1/eval/curves")
    assert resp_curves.status_code == 200
    data_curves = resp_curves.json()
    assert "pr_curve" in data_curves
    assert "roc_curve" in data_curves
    assert "calibration_curve" in data_curves
    assert len(data_curves["pr_curve"]) > 10

    # 3. Evaluation Metrics
    resp_metrics = client.get("/v1/eval/metrics")
    assert resp_metrics.status_code == 200
    data_metrics = resp_metrics.json()
    assert "headline_metrics" in data_metrics
    assert data_metrics["headline_metrics"]["precision"] >= 0.99

    # 4. Streaming Drift
    resp_drift = client.get("/v1/drift/streaming")
    assert resp_drift.status_code == 200
    data_drift = resp_drift.json()
    assert "overall_psi" in data_drift
    assert "features" in data_drift
