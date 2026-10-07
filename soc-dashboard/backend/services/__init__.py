"""
services/__init__.py
--------------------
Makes the services folder a Python package.
Services contain pure business logic — no HTTP, no database, no framework.
They can be imported and tested independently.

Exported services:
  - Milestone 3: normalize_alert, NormalizedAlert
  - Milestone 4: classify_severity, SeverityClassificationResult
  - Milestone 5: calculate_risk_score, score_risk, RiskScoreResult, ScoreComponents
  - Milestone 6: correlate_alerts, deduplicate_alerts, is_duplicate, process_alert_pipeline,
                 ProcessedAlert, CorrelatedAlertGroup, CorrelationResult
  - Milestone 7: create_incident_from_correlation_group, create_incident, get_incident,
                 list_incidents, update_incident_status, add_alerts_to_incident
"""

from services.alert_normalizer import normalize_alert, NormalizedAlert
from services.severity_classifier import (
    classify_severity,
    SeverityClassificationResult,
    RULE_CRITICAL_DDOS,
    RULE_CRITICAL_MALWARE_HIGH_CONFIDENCE,
    RULE_CRITICAL_INPUT_HIGH_CONFIDENCE,
    RULE_HIGH_BRUTE_FORCE,
    RULE_HIGH_PORT_SCAN,
    RULE_HIGH_INPUT_SEVERITY,
    RULE_MEDIUM_CONFIDENCE,
    RULE_MEDIUM_INPUT_SEVERITY,
    RULE_LOW_DEFAULT,
)
from services.risk_scorer import (
    calculate_risk_score,
    score_risk,
    calculate_risk,
    RiskScoreResult,
    ScoreComponents,
    SEVERITY_WEIGHTS,
    ATTACK_TYPE_WEIGHTS,
)
from services.alert_correlator import (
    correlate_alerts,
    deduplicate_alerts,
    is_duplicate,
    check_correlation_signal,
    process_alert_pipeline,
    ProcessedAlert,
    CorrelatedAlertGroup,
    CorrelationResult,
    RULE_EXACT_DUPLICATE,
    RULE_WINDOWED_DUPLICATE,
    RULE_SINGLE_ALERT,
    RULE_HOST_PAIR,
    RULE_SAME_SOURCE_ATTACK,
    RULE_SAME_TARGET_ATTACK,
)
from services.incident_manager import (
    create_incident_from_correlation_group,
    create_incident,
    get_incident,
    list_incidents,
    update_incident_status,
    add_alerts_to_incident,
)
from services.dashboard_service import get_dashboard_summary

__all__ = [
    "normalize_alert",
    "NormalizedAlert",
    "classify_severity",
    "SeverityClassificationResult",
    "RULE_CRITICAL_DDOS",
    "RULE_CRITICAL_MALWARE_HIGH_CONFIDENCE",
    "RULE_CRITICAL_INPUT_HIGH_CONFIDENCE",
    "RULE_HIGH_BRUTE_FORCE",
    "RULE_HIGH_PORT_SCAN",
    "RULE_HIGH_INPUT_SEVERITY",
    "RULE_MEDIUM_CONFIDENCE",
    "RULE_MEDIUM_INPUT_SEVERITY",
    "RULE_LOW_DEFAULT",
    "calculate_risk_score",
    "score_risk",
    "calculate_risk",
    "RiskScoreResult",
    "ScoreComponents",
    "SEVERITY_WEIGHTS",
    "ATTACK_TYPE_WEIGHTS",
    "correlate_alerts",
    "deduplicate_alerts",
    "is_duplicate",
    "check_correlation_signal",
    "process_alert_pipeline",
    "ProcessedAlert",
    "CorrelatedAlertGroup",
    "CorrelationResult",
    "RULE_EXACT_DUPLICATE",
    "RULE_WINDOWED_DUPLICATE",
    "RULE_SINGLE_ALERT",
    "RULE_HOST_PAIR",
    "RULE_SAME_SOURCE_ATTACK",
    "RULE_SAME_TARGET_ATTACK",
    "create_incident_from_correlation_group",
    "create_incident",
    "get_incident",
    "list_incidents",
    "update_incident_status",
    "add_alerts_to_incident",
    "get_dashboard_summary",
]

