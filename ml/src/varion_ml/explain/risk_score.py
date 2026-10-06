"""
Operational Risk Rating Computation Module (Phase 11).
Computes deterministic 0-100 composite risk rating:
risk_score = round(0.55 * attack_prob * 100 + 0.25 * anomaly_score * 100 + 0.20 * family_severity)
Unit-tested for monotonicity, strict bounds [0, 100], and deterministic repeatability.
"""

from typing import Any, Dict
from varion_ml.data.taxonomy import TaxonomyMapper


def compute_risk_score(
    attack_prob: float,
    anomaly_score: float,
    attack_family: str = "benign",
    is_normal: bool = False,
) -> int:
    """
    Compute operational risk score (integer 0 to 100).
    Formula:
      Weight 1: Calibrated Attack Probability (55%)
      Weight 2: Unsupervised Anomaly/Novelty Score (25%)
      Weight 3: Attack Family Inherent Severity Weight (20%)
    """
    mapper = TaxonomyMapper()
    severity = mapper.get_severity(attack_family) if attack_family else 50

    p_clamped = min(max(float(attack_prob), 0.0), 1.0)
    a_clamped = min(max(float(anomaly_score), 0.0), 1.0)
    s_clamped = min(max(int(severity), 0), 100)

    if is_normal:
        # For traffic classified as normal, risk is proportional strictly to residual probability and anomaly
        raw_risk = (0.70 * p_clamped * 100.0) + (0.30 * a_clamped * 100.0)
        risk_int = int(round(raw_risk * 0.35))  # scaled down for benign traffic
    else:
        raw_risk = (0.55 * p_clamped * 100.0) + (0.25 * a_clamped * 100.0) + (0.20 * s_clamped)
        risk_int = int(round(raw_risk))

    return int(min(max(risk_int, 0), 100))
