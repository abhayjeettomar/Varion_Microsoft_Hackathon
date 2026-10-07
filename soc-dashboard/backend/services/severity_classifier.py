"""
services/severity_classifier.py
-------------------------------
Milestone 4 — Rule-Based Severity Classification Service

WHY DETERMINISTIC RULE-BASED CLASSIFICATION IS CRITICAL IN A SOC:
-----------------------------------------------------------------
In a Security Operations Center (SOC), security analysts need to know
EXACTLY why an alert received a given severity rating. Black-box or opaque
heuristics make it difficult to defend incident response decisions during
security audits, forensics investigations, or regulatory compliance reviews.

This service implements a transparent, deterministic, rule-based classification
engine that evaluates normalized alerts against an explicit priority hierarchy.

RULE EVALUATION ORDER & PRIORITIES:
-----------------------------------
Rules are evaluated in strict priority order (CRITICAL -> HIGH -> MEDIUM -> LOW):

1. CRITICAL:
   A. attack_type == "DDoS"                      -> Rule: CRITICAL_DDOS
   B. attack_type == "Malware" and conf >= 0.90   -> Rule: CRITICAL_MALWARE_HIGH_CONFIDENCE
   C. incoming_sev == "CRITICAL" and conf >= 0.90 -> Rule: CRITICAL_INPUT_HIGH_CONFIDENCE

2. HIGH:
   A. attack_type == "Brute Force" and conf >= 0.80 -> Rule: HIGH_BRUTE_FORCE
   B. attack_type == "Port Scan" and conf >= 0.90   -> Rule: HIGH_PORT_SCAN
   C. incoming_sev == "HIGH" and conf >= 0.80       -> Rule: HIGH_INPUT_SEVERITY

3. MEDIUM:
   A. conf >= 0.70                                  -> Rule: MEDIUM_CONFIDENCE
   B. incoming_sev == "MEDIUM"                      -> Rule: MEDIUM_INPUT_SEVERITY

4. LOW:
   Default fallback when no higher rule matches     -> Rule: LOW_DEFAULT

WHAT THIS MODULE DOES:
----------------------
- Accepts a normalized alert (NormalizedAlert, AlertCreate, or dict-like object).
- Determines the SOC severity level deterministically.
- Returns an auditable result object with severity, human-readable reason, and rule ID.
- Identifies if the assigned severity overrides an upstream incoming severity.

WHAT THIS MODULE DELIBERATELY DOES NOT DO:
------------------------------------------
- Does NOT calculate risk scores (reserved for Milestone 5).
- Does NOT alter or re-round confidence values (confidence remains untouched).
- Does NOT mutate the input alert.
- Does NOT train or run ML models.
- Does NOT perform database migrations or schema alterations.
"""

from dataclasses import dataclass
from typing import Any, Optional, Union

# ---------------------------------------------------------------------------
# RULE IDENTIFIER CONSTANTS
# ---------------------------------------------------------------------------
RULE_CRITICAL_DDOS = "CRITICAL_DDOS"
RULE_CRITICAL_MALWARE_HIGH_CONFIDENCE = "CRITICAL_MALWARE_HIGH_CONFIDENCE"
RULE_CRITICAL_INPUT_HIGH_CONFIDENCE = "CRITICAL_INPUT_HIGH_CONFIDENCE"

RULE_HIGH_BRUTE_FORCE = "HIGH_BRUTE_FORCE"
RULE_HIGH_PORT_SCAN = "HIGH_PORT_SCAN"
RULE_HIGH_INPUT_SEVERITY = "HIGH_INPUT_SEVERITY"

RULE_MEDIUM_CONFIDENCE = "MEDIUM_CONFIDENCE"
RULE_MEDIUM_INPUT_SEVERITY = "MEDIUM_INPUT_SEVERITY"

RULE_LOW_DEFAULT = "LOW_DEFAULT"


# ---------------------------------------------------------------------------
# OUTPUT DATA STRUCTURE
# ---------------------------------------------------------------------------

@dataclass(frozen=True)
class SeverityClassificationResult:
    """
    Result object returned by classify_severity().

    Fields:
    -------
    severity : str
        Assigned SOC severity: "CRITICAL", "HIGH", "MEDIUM", or "LOW".
    reason : str
        Human-readable explanation of why this severity was assigned.
    rule_id : str
        Identifier of the explicit deterministic rule that triggered.
    incoming_severity : Optional[str]
        The upstream severity received with the alert before classification.
    severity_changed : bool
        True if the classified severity differs from the incoming severity.
    """

    severity: str
    reason: str
    rule_id: str
    incoming_severity: Optional[str] = None
    severity_changed: bool = False

    @property
    def explanation(self) -> str:
        """Alias for reason (SOC analyst explanation)."""
        return self.reason

    @property
    def classification_rule(self) -> str:
        """Alias for rule_id."""
        return self.rule_id

    def __iter__(self):
        """Allows unpacking: severity, reason, rule_id = classify_severity(alert)."""
        return iter((self.severity, self.reason, self.rule_id))

    def to_dict(self) -> dict[str, Any]:
        """Convert result to standard dictionary."""
        return {
            "severity": self.severity,
            "reason": self.reason,
            "rule_id": self.rule_id,
            "classification_rule": self.rule_id,
            "incoming_severity": self.incoming_severity,
            "severity_changed": self.severity_changed,
        }


# ---------------------------------------------------------------------------
# HELPER: EXTRACT FIELDS DEFENSIVELY
# ---------------------------------------------------------------------------

def _extract_alert_fields(alert: Any) -> tuple[str, float, str]:
    """
    Extract attack_type, confidence, and incoming severity from various
    alert shapes (NormalizedAlert, AlertCreate, AlertModel, dict).

    The original alert object is never modified.
    Confidence value is preserved exactly as passed.
    """
    if isinstance(alert, dict):
        raw_attack = alert.get("attack_type", "")
        raw_conf = alert.get("confidence", 0.0)
        raw_sev = alert.get("severity", "")
    else:
        raw_attack = getattr(alert, "attack_type", "")
        raw_conf = getattr(alert, "confidence", 0.0)
        raw_sev = getattr(alert, "severity", "")

    # Clean attack_type string
    attack_type = str(raw_attack or "").strip()

    # Extract confidence as float without modifying its value
    try:
        confidence = float(raw_conf)
    except (ValueError, TypeError):
        confidence = 0.0

    # Extract incoming severity enum value or uppercase string
    if hasattr(raw_sev, "value"):
        incoming_sev = str(raw_sev.value).strip().upper()
    elif raw_sev is not None:
        incoming_sev = str(raw_sev).strip().upper()
    else:
        incoming_sev = ""

    return attack_type, confidence, incoming_sev


# ---------------------------------------------------------------------------
# CLASSIFIER FUNCTION
# ---------------------------------------------------------------------------

def classify_severity(alert: Any) -> SeverityClassificationResult:
    """
    Classify the SOC severity of an alert using deterministic rules.

    Parameters
    ----------
    alert : NormalizedAlert | AlertCreate | AlertModel | dict
        An alert containing attack_type, confidence, and severity fields.
        The input alert is NEVER modified.

    Returns
    -------
    SeverityClassificationResult
        Data object containing:
          - severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW"
          - reason: Human-readable explanation
          - rule_id: Identifier of the matched rule
          - incoming_severity: Upstream severity for audit trail
          - severity_changed: Whether incoming severity was overridden
    """
    attack_type, confidence, incoming_sev = _extract_alert_fields(alert)
    attack_norm = attack_type.lower()

    # -----------------------------------------------------------------------
    # RULE 1 — CRITICAL
    # -----------------------------------------------------------------------
    # A. attack_type is "DDoS"
    if attack_norm == "ddos":
        return SeverityClassificationResult(
            severity="CRITICAL",
            reason="DDoS activity classified as CRITICAL.",
            rule_id=RULE_CRITICAL_DDOS,
            incoming_severity=incoming_sev,
            severity_changed=(incoming_sev != "CRITICAL"),
        )

    # B. attack_type is "Malware" AND confidence >= 0.90
    if attack_norm == "malware" and confidence >= 0.90:
        return SeverityClassificationResult(
            severity="CRITICAL",
            reason=f"Malware alert with confidence {confidence} classified as CRITICAL.",
            rule_id=RULE_CRITICAL_MALWARE_HIGH_CONFIDENCE,
            incoming_severity=incoming_sev,
            severity_changed=(incoming_sev != "CRITICAL"),
        )

    # C. incoming alert severity is already CRITICAL AND confidence >= 0.90
    if incoming_sev == "CRITICAL" and confidence >= 0.90:
        return SeverityClassificationResult(
            severity="CRITICAL",
            reason=f"Incoming alert severity is CRITICAL with confidence {confidence} >= 0.90 confirmed as CRITICAL.",
            rule_id=RULE_CRITICAL_INPUT_HIGH_CONFIDENCE,
            incoming_severity=incoming_sev,
            severity_changed=False,
        )

    # -----------------------------------------------------------------------
    # RULE 2 — HIGH
    # (Evaluated only if alert was not classified as CRITICAL)
    # -----------------------------------------------------------------------
    # A. attack_type is "Brute Force" AND confidence >= 0.80
    if attack_norm == "brute force" and confidence >= 0.80:
        return SeverityClassificationResult(
            severity="HIGH",
            reason=f"Brute Force attack with confidence {confidence} classified as HIGH.",
            rule_id=RULE_HIGH_BRUTE_FORCE,
            incoming_severity=incoming_sev,
            severity_changed=(incoming_sev != "HIGH"),
        )

    # B. attack_type is "Port Scan" AND confidence >= 0.90
    if attack_norm == "port scan" and confidence >= 0.90:
        return SeverityClassificationResult(
            severity="HIGH",
            reason=f"Port Scan attack with confidence {confidence} classified as HIGH.",
            rule_id=RULE_HIGH_PORT_SCAN,
            incoming_severity=incoming_sev,
            severity_changed=(incoming_sev != "HIGH"),
        )

    # C. incoming severity is HIGH AND confidence >= 0.80
    if incoming_sev == "HIGH" and confidence >= 0.80:
        return SeverityClassificationResult(
            severity="HIGH",
            reason=f"Incoming HIGH severity with confidence {confidence} >= 0.80 confirmed as HIGH.",
            rule_id=RULE_HIGH_INPUT_SEVERITY,
            incoming_severity=incoming_sev,
            severity_changed=False,
        )

    # -----------------------------------------------------------------------
    # RULE 3 — MEDIUM
    # (Evaluated only if alert was not classified as CRITICAL or HIGH)
    # -----------------------------------------------------------------------
    # A. confidence >= 0.70
    if confidence >= 0.70:
        return SeverityClassificationResult(
            severity="MEDIUM",
            reason=f"No higher-priority attack rule matched; confidence {confidence} resulted in MEDIUM severity.",
            rule_id=RULE_MEDIUM_CONFIDENCE,
            incoming_severity=incoming_sev,
            severity_changed=(incoming_sev != "MEDIUM"),
        )

    # B. incoming severity is MEDIUM
    if incoming_sev == "MEDIUM":
        return SeverityClassificationResult(
            severity="MEDIUM",
            reason="Incoming alert severity is MEDIUM; retained as MEDIUM.",
            rule_id=RULE_MEDIUM_INPUT_SEVERITY,
            incoming_severity=incoming_sev,
            severity_changed=False,
        )

    # -----------------------------------------------------------------------
    # RULE 4 — LOW (Default fallback)
    # -----------------------------------------------------------------------
    return SeverityClassificationResult(
        severity="LOW",
        reason=f"No higher-priority rule matched; default LOW severity assigned (confidence {confidence}).",
        rule_id=RULE_LOW_DEFAULT,
        incoming_severity=incoming_sev,
        severity_changed=(incoming_sev != "LOW"),
    )
