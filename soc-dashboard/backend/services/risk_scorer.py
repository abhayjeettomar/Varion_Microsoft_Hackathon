"""
services/risk_scorer.py
-----------------------
Milestone 5 — Explainable Deterministic Risk Scoring Service

WHY DETERMINISTIC & EXPLAINABLE RISK SCORING IS CRITICAL IN A SOC:
------------------------------------------------------------------
In a Security Operations Center (SOC), prioritizing security alerts requires
a transparent, numerical risk score so that tier-1 and tier-2 analysts can
sort, filter, and escalate incidents objectively.

Rather than using an opaque black-box formula, this service implements an
explicit, reproducible, project-defined scoring mechanism:

    risk_score = confidence_component + severity_component + attack_component

Every score produced includes a full breakdown of its constituent components
and an audit-friendly human-readable explanation.

SCORING FORMULA SPECIFICATION:
------------------------------
1. Confidence Component (0–50 points):
   confidence_component = confidence * 50
   (confidence is the normalized float in [0.0, 1.0], never mutated)

2. Severity Component (5–40 points):
   - LOW      = 5
   - MEDIUM   = 15
   - HIGH     = 25
   - CRITICAL = 40

3. Attack Type Component (0–10 points):
   - DDoS          = 10
   - Malware       = 10
   - Brute Force   = 8
   - Port Scan     = 5
   - Other         = 0 (any attack type not explicitly listed)

4. Final Score & Clamping:
   Final score is clamped to the range [0.0, 100.0] and rounded to 2 decimal places.

5. Risk Level Classification:
   - 0.00 – 24.99  -> LOW
   - 25.00 – 49.99 -> MEDIUM
   - 50.00 – 74.99 -> HIGH
   - 75.00 – 100.0 -> CRITICAL

WHAT THIS MODULE DELIBERATELY DOES NOT DO:
------------------------------------------
- Does NOT train or run ML models.
- Does NOT invent additional weights or threat intelligence scores.
- Does NOT recalculate or classify severity (consumes Milestone 4 output).
- Does NOT mutate the input alert or confidence value.
"""

from dataclasses import dataclass
from typing import Any, Optional, Union

from services.severity_classifier import SeverityClassificationResult


# ---------------------------------------------------------------------------
# CONSTANTS: WEIGHTS & THRESHOLDS
# ---------------------------------------------------------------------------

# Severity component weights
SEVERITY_WEIGHTS: dict[str, float] = {
    "LOW": 5.0,
    "MEDIUM": 15.0,
    "HIGH": 25.0,
    "CRITICAL": 40.0,
}

# Attack type component weights
ATTACK_TYPE_WEIGHTS: dict[str, float] = {
    "ddos": 10.0,
    "malware": 10.0,
    "brute force": 8.0,
    "port scan": 5.0,
}


# ---------------------------------------------------------------------------
# DATA STRUCTURES
# ---------------------------------------------------------------------------

class ScoreComponents(dict):
    """
    Detailed breakdown of individual scoring components.
    Inherits from dict for serialization, while providing attribute access.
    """

    def __init__(
        self,
        confidence_component: float,
        severity_component: float,
        attack_component: float,
    ):
        rounded_conf = round(confidence_component, 2)
        rounded_sev = round(severity_component, 2)
        rounded_att = round(attack_component, 2)

        super().__init__(
            confidence_component=rounded_conf,
            severity_component=rounded_sev,
            attack_component=rounded_att,
        )
        self.confidence_component = rounded_conf
        self.severity_component = rounded_sev
        self.attack_component = rounded_att
        # Friendly aliases
        self.confidence = rounded_conf
        self.severity = rounded_sev
        self.attack = rounded_att

    def __getitem__(self, key: str) -> float:
        if key in ("confidence_component", "confidence"):
            return self.confidence_component
        if key in ("severity_component", "severity"):
            return self.severity_component
        if key in ("attack_component", "attack"):
            return self.attack_component
        return super().__getitem__(key)


@dataclass(frozen=True)
class RiskScoreResult:
    """
    Auditable result object produced by calculate_risk_score().

    Fields:
    -------
    risk_score : float
        Final numerical risk score in range 0.00–100.00 (rounded to 2 d.p.).
    risk_level : str
        Risk tier: "LOW", "MEDIUM", "HIGH", or "CRITICAL".
    explanation : str
        Human-readable audit breakdown of how the score was calculated.
    score_components : ScoreComponents
        Breakdown of confidence, severity, and attack components.
    """

    risk_score: float
    risk_level: str
    explanation: str
    score_components: ScoreComponents

    @property
    def reason(self) -> str:
        """Alias for explanation (for consistency with Milestone 4)."""
        return self.explanation

    def __iter__(self):
        """Allows unpacking: risk_score, risk_level, explanation, components = res."""
        return iter((self.risk_score, self.risk_level, self.explanation, self.score_components))

    def to_dict(self) -> dict[str, Any]:
        """Convert result to a standard dictionary."""
        return {
            "risk_score": self.risk_score,
            "risk_level": self.risk_level,
            "explanation": self.explanation,
            "score_components": dict(self.score_components),
        }


# ---------------------------------------------------------------------------
# HELPER EXTRACTION & RISK LEVEL DETERMINATION
# ---------------------------------------------------------------------------

def _determine_risk_level(score: float) -> str:
    """
    Convert numerical risk score to risk level tier.
    Thresholds:
      0.00 – 24.99  -> LOW
      25.00 – 49.99 -> MEDIUM
      50.00 – 74.99 -> HIGH
      75.00 – 100.0 -> CRITICAL
    """
    if score < 25.0:
        return "LOW"
    elif score < 50.0:
        return "MEDIUM"
    elif score < 75.0:
        return "HIGH"
    else:
        return "CRITICAL"


def _extract_scoring_inputs(
    alert: Any = None,
    severity: Optional[Union[str, SeverityClassificationResult, Any]] = None,
    confidence: Optional[float] = None,
    attack_type: Optional[str] = None,
) -> tuple[float, str, str]:
    """
    Extract confidence, severity, and attack_type defensively from various
    pipeline artifacts without mutating any input object.
    """
    # 1. Resolve confidence
    final_conf: float
    if confidence is not None:
        final_conf = float(confidence)
    elif alert is not None:
        if isinstance(alert, dict):
            final_conf = float(alert.get("confidence", 0.0))
        else:
            final_conf = float(getattr(alert, "confidence", 0.0))
    else:
        final_conf = 0.0

    # 2. Resolve severity
    resolved_sev: str = ""
    if severity is not None:
        if isinstance(severity, SeverityClassificationResult):
            resolved_sev = severity.severity
        elif hasattr(severity, "value"):
            resolved_sev = str(severity.value)
        elif hasattr(severity, "severity"):
            resolved_sev = str(getattr(severity, "severity"))
        else:
            resolved_sev = str(severity)
    elif alert is not None:
        if isinstance(alert, dict):
            raw_sev = alert.get("severity", "LOW")
        else:
            raw_sev = getattr(alert, "severity", "LOW")
        if hasattr(raw_sev, "value"):
            resolved_sev = str(raw_sev.value)
        else:
            resolved_sev = str(raw_sev)
    else:
        resolved_sev = "LOW"

    final_sev = resolved_sev.strip().upper()

    # 3. Resolve attack_type
    final_attack: str = ""
    if attack_type is not None:
        final_attack = str(attack_type).strip()
    elif alert is not None:
        if isinstance(alert, dict):
            final_attack = str(alert.get("attack_type", "")).strip()
        else:
            final_attack = str(getattr(alert, "attack_type", "")).strip()

    return final_conf, final_sev, final_attack


# ---------------------------------------------------------------------------
# MAIN RISK SCORER FUNCTION
# ---------------------------------------------------------------------------

def calculate_risk_score(
    alert: Any = None,
    severity: Optional[Union[str, SeverityClassificationResult, Any]] = None,
    *,
    confidence: Optional[float] = None,
    attack_type: Optional[str] = None,
) -> RiskScoreResult:
    """
    Calculate the SOC risk score for an alert using deterministic scoring.

    Formula:
        risk_score = confidence_component + severity_component + attack_component

    Parameters
    ----------
    alert : NormalizedAlert | AlertCreate | AlertModel | dict | None
        Input alert object containing confidence, attack_type, and severity.
    severity : str | SeverityClassificationResult | None
        Severity determined by Milestone 4. If provided, overrides alert.severity.
    confidence : float | None
        Optional explicit confidence override.
    attack_type : str | None
        Optional explicit attack_type override.

    Returns
    -------
    RiskScoreResult
        Contains risk_score (0–100, 2 d.p.), risk_level, explanation, and score_components.
    """
    conf, sev, attack = _extract_scoring_inputs(
        alert=alert,
        severity=severity,
        confidence=confidence,
        attack_type=attack_type,
    )

    # 1. Confidence Component (confidence * 50)
    conf_comp = conf * 50.0

    # 2. Severity Component
    sev_comp = SEVERITY_WEIGHTS.get(sev, 5.0)

    # 3. Attack Type Component
    attack_norm = attack.lower()
    att_comp = ATTACK_TYPE_WEIGHTS.get(attack_norm, 0.0)

    # 4. Total calculation and clamping (0.0 to 100.0)
    raw_score = conf_comp + sev_comp + att_comp
    clamped_score = max(0.0, min(100.0, raw_score))
    final_score = round(clamped_score, 2)

    # 5. Risk Level
    risk_lvl = _determine_risk_level(final_score)

    # 6. Score Components breakdown
    components = ScoreComponents(
        confidence_component=conf_comp,
        severity_component=sev_comp,
        attack_component=att_comp,
    )

    # 7. Audit-ready Human-Readable Explanation
    explanation = (
        f"Risk score of {final_score:.2f} ({risk_lvl}) calculated from: "
        f"confidence component ({components.confidence_component:.2f} = {conf} x 50) + "
        f"severity component ({components.severity_component:.2f} for {sev}) + "
        f"attack component ({components.attack_component:.2f} for '{attack or 'Other'}')."
    )

    return RiskScoreResult(
        risk_score=final_score,
        risk_level=risk_lvl,
        explanation=explanation,
        score_components=components,
    )


# Function aliases for flexibility and semantic convenience
score_risk = calculate_risk_score
calculate_risk = calculate_risk_score
