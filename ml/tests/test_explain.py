"""
Phase 11 Explainability & Risk Rating Unit Tests
"""

import numpy as np
import pytest
import xgboost as xgb

from varion_ml.explain.risk_score import compute_risk_score
from varion_ml.explain.shap_evidence import EvidenceExplainer


def test_risk_score_bounds_and_monotonicity():
    # Test strict bounds
    for p in np.linspace(0.0, 1.0, 20):
        for a in np.linspace(0.0, 1.0, 10):
            score = compute_risk_score(attack_prob=p, anomaly_score=a, attack_family="dos_ddos")
            assert 0 <= score <= 100, f"Risk score out of range: {score}"

    # Test monotonicity on probability
    prev_score = -1
    for p in np.linspace(0.0, 1.0, 20):
        cur_score = compute_risk_score(attack_prob=p, anomaly_score=0.5, attack_family="brute_force")
        assert cur_score >= prev_score, "Higher attack probability must not lower risk score"
        prev_score = cur_score


def test_shap_evidence_generation():
    # Train dummy booster
    X = np.array([[100.0, 2.0], [50000.0, 500.0], [10.0, 1.0], [80000.0, 900.0]])
    y = np.array([0, 1, 0, 1])
    dmat = xgb.DMatrix(X, label=y)
    param = {"max_depth": 2, "tree_method": "hist", "device": "cpu"}
    bst = xgb.train(param, dmat, num_boost_round=5)

    explainer = EvidenceExplainer()
    evidence, top_feats = explainer.explain_instance(
        booster=bst,
        transformed_row=np.array([60000.0, 600.0]),
        feature_names=["IN_BYTES", "IN_PKTS"],
        raw_feature_values={"IN_BYTES": 60000.0, "IN_PKTS": 600.0},
        top_k=2,
    )

    assert isinstance(evidence, list)
    assert len(evidence) >= 1
    assert isinstance(top_feats, list)
    assert len(top_feats) >= 1
    assert "feature" in top_feats[0]
    assert "shap" in top_feats[0]
    assert "value" in top_feats[0]
