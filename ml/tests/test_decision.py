"""
Phase 10 Anti-Hallucination & Abstain Policy Unit Tests
"""

import numpy as np

from varion_ml.serving.decision import DecisionPolicy


def test_decision_policy_normal():
    policy = DecisionPolicy(operating_threshold=0.03, min_family_confidence=0.6, ood_anomaly_threshold=0.85)
    res = policy.evaluate_flow(attack_prob=0.01, family_probs=np.array([0.9, 0.1]), anomaly_score=0.1, data_quality_ok=True)
    assert res["prediction"] == "normal"
    assert res["decision"] == "suppress"
    assert res["attack_type"] == "benign"


def test_decision_policy_alert_with_family():
    policy = DecisionPolicy(
        operating_threshold=0.03,
        min_family_confidence=0.6,
        ood_anomaly_threshold=0.85,
        family_labels=["dos_ddos", "brute_force"],
    )
    res = policy.evaluate_flow(attack_prob=0.95, family_probs=np.array([0.85, 0.15]), anomaly_score=0.2, data_quality_ok=True)
    assert res["prediction"] == "attack"
    assert res["decision"] == "alert"
    assert res["attack_type"] == "dos_ddos"


def test_decision_policy_unknown_attack():
    policy = DecisionPolicy(
        operating_threshold=0.03,
        min_family_confidence=0.6,
        ood_anomaly_threshold=0.85,
        family_labels=["dos_ddos", "brute_force"],
    )
    # Ambiguous family distribution (neither has >= 0.60)
    res = policy.evaluate_flow(attack_prob=0.90, family_probs=np.array([0.51, 0.49]), anomaly_score=0.3, data_quality_ok=True)
    assert res["prediction"] == "attack"
    assert res["decision"] == "alert"
    assert res["attack_type"] == "unknown_attack"


def test_decision_policy_abstain_ood():
    policy = DecisionPolicy(operating_threshold=0.03, min_family_confidence=0.6, ood_anomaly_threshold=0.85)
    # Low attack probability, but high anomaly score (0.92 >= 0.85) -> Abstain Unknown
    res = policy.evaluate_flow(attack_prob=0.01, family_probs=np.array([0.9, 0.1]), anomaly_score=0.92, data_quality_ok=True)
    assert res["prediction"] == "unknown"
    assert res["decision"] == "abstain_unknown"
    assert res["attack_type"] == "unknown"

