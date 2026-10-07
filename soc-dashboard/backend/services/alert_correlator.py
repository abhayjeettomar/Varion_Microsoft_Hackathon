"""
services/alert_correlator.py
----------------------------
Milestone 6 — Correlation & Deduplication Service

WHY CORRELATION & DEDUPLICATION ARE CRITICAL IN A SOC:
------------------------------------------------------
In high-volume network security environments, NIDS and detection sensors
frequently generate hundreds of alerts for the same event (e.g. repeated
packet transmissions, retries, or multiple sensor triggers). Additionally,
individual alerts often form part of a broader attack campaign (e.g. multi-stage
intrusions or distributed denial-of-service floods).

This service provides:
1. Deterministic Deduplication: Identifies and separates exact/temporal duplicates
   based strictly on network identity fields (5-tuple + attack type + timestamp).
2. Explainable Correlation: Groups related non-duplicate alerts sharing verified
   attack patterns (host pairs, same source campaigns, targeted campaigns)
   within a configurable time window.
3. Structured Group Representation: Identifies the primary alert (highest risk score),
   tracks duplicates, and provides human-readable SOC explanations.

PIPELINE POSITION:
------------------
    Incoming Alert
          ↓
    M2 — Pydantic Validation (AlertCreate)
          ↓
    M3 — Alert Normalization (NormalizedAlert)
          ↓
    M4 — Severity Classification (SeverityClassificationResult)
          ↓
    M5 — Explainable Risk Scoring (RiskScoreResult)
          ↓
    M6 — Correlation & Deduplication (ProcessedAlert / CorrelatedAlertGroup)

WHAT THIS MODULE DOES:
----------------------
- Consumes alerts along with their M4 severity and M5 risk score.
- Detects duplicates using only actual fields in the repository schema.
- Clusters related alerts into CorrelatedAlertGroup instances.
- Assigns the primary alert based on highest M5 risk score.
- Produces auditable explanations for every correlation group.

WHAT THIS MODULE DELIBERATELY DOES NOT DO:
------------------------------------------
- Does NOT alter M3 normalization values.
- Does NOT recalculate or modify M4 severity or M5 risk scores.
- Does NOT invent fields that do not exist in the schema.
- Does NOT group alerts solely because they share an attack_type without network linkage.
"""

from dataclasses import dataclass, field
from datetime import datetime, timezone
import hashlib
from typing import Any, Optional, Union
import uuid

from models.alert import AlertCreate
from services.alert_normalizer import NormalizedAlert, normalize_alert
from services.severity_classifier import SeverityClassificationResult, classify_severity
from services.risk_scorer import RiskScoreResult, calculate_risk_score


# ---------------------------------------------------------------------------
# CORRELATION RULE IDENTIFIERS
# ---------------------------------------------------------------------------
RULE_EXACT_DUPLICATE = "DEDUPLICATION_EXACT_MATCH"
RULE_WINDOWED_DUPLICATE = "DEDUPLICATION_TIME_WINDOW_MATCH"

RULE_SINGLE_ALERT = "CORRELATION_SINGLE_ALERT"
RULE_HOST_PAIR = "CORRELATION_HOST_PAIR"
RULE_SAME_SOURCE_ATTACK = "CORRELATION_SAME_SOURCE_ATTACK"
RULE_SAME_TARGET_ATTACK = "CORRELATION_SAME_TARGET_ATTACK"


# ---------------------------------------------------------------------------
# PROCESSED ALERT CONTAINER
# ---------------------------------------------------------------------------

@dataclass
class ProcessedAlert:
    """
    An alert that has progressed through M2, M3, M4, and M5.
    Provides convenient attribute access to all fields while preserving
    references to the original normalization, classification, and risk results.
    """
    alert: NormalizedAlert
    classification: SeverityClassificationResult
    risk_assessment: RiskScoreResult

    # Delegated properties
    @property
    def alert_id(self) -> uuid.UUID:
        return self.alert.alert_id

    @property
    def timestamp(self) -> datetime:
        return self.alert.timestamp

    @property
    def source_ip(self) -> str:
        return self.alert.source_ip

    @property
    def destination_ip(self) -> str:
        return self.alert.destination_ip

    @property
    def source_port(self) -> Optional[int]:
        return self.alert.source_port

    @property
    def destination_port(self) -> Optional[int]:
        return self.alert.destination_port

    @property
    def protocol(self) -> str:
        return self.alert.protocol

    @property
    def attack_type(self) -> str:
        return self.alert.attack_type

    @property
    def confidence(self) -> float:
        return self.alert.confidence

    @property
    def severity(self) -> str:
        return self.classification.severity

    @property
    def risk_score(self) -> float:
        return self.risk_assessment.risk_score

    @property
    def risk_level(self) -> str:
        return self.risk_assessment.risk_level

    @property
    def description(self) -> str:
        return self.alert.description

    @property
    def status(self) -> str:
        return self.alert.status


# ---------------------------------------------------------------------------
# CORRELATION RESULT STRUCTURES
# ---------------------------------------------------------------------------

@dataclass
class CorrelatedAlertGroup:
    """
    Represents a correlated group of security alerts belonging to the same activity.

    Attributes:
    -----------
    group_id : str
        Unique deterministic or assigned identifier for this correlation group.
    primary_alert : Any
        The alert representing the group (selected by highest M5 risk score).
    alerts : list[Any]
        All distinct (non-duplicate) alerts in this correlation group.
    duplicate_alerts : list[Any]
        Alerts identified as duplicates of alerts in this group.
    correlation_reason : str
        Human-readable explanation of why these alerts were grouped.
    correlation_rule : str
        Identifier of the primary rule that caused this grouping.
    alert_count : int
        Total number of alerts (distinct alerts + duplicate alerts).
    duplicate_count : int
        Total number of duplicate alerts in this group.
    """
    group_id: str
    primary_alert: Any
    alerts: list[Any] = field(default_factory=list)
    duplicate_alerts: list[Any] = field(default_factory=list)
    correlation_reason: str = ""
    correlation_rule: str = RULE_SINGLE_ALERT

    @property
    def alert_count(self) -> int:
        return len(self.alerts) + len(self.duplicate_alerts)

    @property
    def duplicate_count(self) -> int:
        return len(self.duplicate_alerts)

    def to_dict(self) -> dict[str, Any]:
        """Convert group to dictionary representation."""
        return {
            "group_id": self.group_id,
            "primary_alert_id": str(getattr(self.primary_alert, "alert_id", "")),
            "correlation_reason": self.correlation_reason,
            "correlation_rule": self.correlation_rule,
            "alert_count": self.alert_count,
            "duplicate_count": self.duplicate_count,
            "unique_alert_count": len(self.alerts),
        }


@dataclass
class CorrelationResult:
    """
    Top-level summary of a correlation and deduplication run.
    """
    groups: list[CorrelatedAlertGroup] = field(default_factory=list)
    total_alerts_processed: int = 0
    total_duplicates_detected: int = 0
    total_groups_formed: int = 0

    def to_dict(self) -> dict[str, Any]:
        return {
            "total_alerts_processed": self.total_alerts_processed,
            "total_duplicates_detected": self.total_duplicates_detected,
            "total_groups_formed": self.total_groups_formed,
            "groups": [g.to_dict() for g in self.groups],
        }


# ---------------------------------------------------------------------------
# FIELD EXTRACTION HELPER
# ---------------------------------------------------------------------------

def _extract_alert_data(alert: Any) -> tuple[str, str, Optional[int], Optional[int], str, str, datetime, float]:
    """
    Defensively extract identity and event fields from any alert representation
    (ProcessedAlert, NormalizedAlert, AlertModel, dict).
    """
    if isinstance(alert, dict):
        src_ip = str(alert.get("source_ip", "")).strip()
        dst_ip = str(alert.get("destination_ip", "")).strip()
        src_port = alert.get("source_port")
        dst_port = alert.get("destination_port")
        proto = str(alert.get("protocol", "")).strip().upper()
        attack = str(alert.get("attack_type", "")).strip()
        ts = alert.get("timestamp")
        risk = float(alert.get("risk_score", 0.0))
    else:
        src_ip = str(getattr(alert, "source_ip", "")).strip()
        dst_ip = str(getattr(alert, "destination_ip", "")).strip()
        src_port = getattr(alert, "source_port", None)
        dst_port = getattr(alert, "destination_port", None)
        proto = str(getattr(alert, "protocol", "")).strip().upper()
        attack = str(getattr(alert, "attack_type", "")).strip()
        ts = getattr(alert, "timestamp", None)
        risk = float(getattr(alert, "risk_score", 0.0))

    if ts is None:
        ts = datetime.now(timezone.utc)
    elif isinstance(ts, str):
        try:
            ts = datetime.fromisoformat(ts.replace("Z", "+00:00"))
        except ValueError:
            ts = datetime.now(timezone.utc)
    if ts.tzinfo is None:
        ts = ts.replace(tzinfo=timezone.utc)

    return src_ip, dst_ip, src_port, dst_port, proto, attack, ts, risk


# ---------------------------------------------------------------------------
# STEP 2: DEDUPLICATION LOGIC
# ---------------------------------------------------------------------------

def get_alert_dedup_signature(alert: Any) -> str:
    """
    Generate a deterministic event signature for an alert based on actual
    network identity fields: (source_ip, destination_ip, source_port, destination_port, protocol, attack_type).
    """
    src_ip, dst_ip, src_port, dst_port, proto, attack, _, _ = _extract_alert_data(alert)
    raw_sig = f"{src_ip}|{dst_ip}|{src_port}|{dst_port}|{proto}|{attack.lower()}"
    return hashlib.sha256(raw_sig.encode("utf-8")).hexdigest()[:16]


def is_duplicate(alert_a: Any, alert_b: Any, time_window_seconds: int = 0) -> bool:
    """
    Deterministically test whether alert_b is a duplicate of alert_a.

    Two alerts are duplicates if and only if they share:
      - same source_ip
      - same destination_ip
      - same source_port
      - same destination_port
      - same protocol
      - same attack_type (case-insensitive)
      - timestamp matching within time_window_seconds (default 0 = exact timestamp)
    """
    src_a, dst_a, sport_a, dport_a, proto_a, attack_a, ts_a, _ = _extract_alert_data(alert_a)
    src_b, dst_b, sport_b, dport_b, proto_b, attack_b, ts_b, _ = _extract_alert_data(alert_b)

    # 1. Compare network identity fields
    if src_a != src_b or dst_a != dst_b:
        return False
    if sport_a != sport_b or dport_a != dport_b:
        return False
    if proto_a != proto_b:
        return False
    if attack_a.lower() != attack_b.lower():
        return False

    # 2. Compare timestamp within window
    time_diff = abs((ts_a - ts_b).total_seconds())
    return time_diff <= time_window_seconds


def deduplicate_alerts(
    alerts: list[Any],
    time_window_seconds: int = 0,
) -> tuple[list[Any], list[tuple[Any, Any]]]:
    """
    Partition an alert list into unique alerts and duplicate alerts.

    Parameters:
    -----------
    alerts : list[Any]
        List of alerts to inspect.
    time_window_seconds : int
        Maximum time difference (in seconds) between two identical event
        payloads to be considered duplicates. Default is 0 (exact timestamp).

    Returns:
    --------
    tuple[list[Any], list[tuple[Any, Any]]]
        - unique_alerts: List of distinct alerts.
        - duplicates: List of (duplicate_alert, primary_matched_alert) pairs.
    """
    unique_alerts: list[Any] = []
    duplicates: list[tuple[Any, Any]] = []

    for alert in alerts:
        matched_primary = None
        for existing in unique_alerts:
            if is_duplicate(existing, alert, time_window_seconds=time_window_seconds):
                matched_primary = existing
                break

        if matched_primary is not None:
            duplicates.append((alert, matched_primary))
        else:
            unique_alerts.append(alert)

    return unique_alerts, duplicates


# ---------------------------------------------------------------------------
# STEP 3: CORRELATION SIGNALS
# ---------------------------------------------------------------------------

def check_correlation_signal(
    alert_a: Any,
    alert_b: Any,
    correlation_window_seconds: int = 3600,
) -> tuple[bool, Optional[str], Optional[str]]:
    """
    Determine if alert_a and alert_b are related by a deterministic correlation signal.

    Signals evaluated:
    1. Host Pair: Same source_ip and same destination_ip within time window.
    2. Same Source Attack: Same source_ip and same attack_type across destinations.
    3. Same Target Attack: Same destination_ip and same attack_type across sources.

    Returns:
    --------
    (is_correlated, rule_id, human_readable_reason)
    """
    src_a, dst_a, _, _, _, attack_a, ts_a, _ = _extract_alert_data(alert_a)
    src_b, dst_b, _, _, _, attack_b, ts_b, _ = _extract_alert_data(alert_b)

    # Must be within correlation time window
    time_delta = abs((ts_a - ts_b).total_seconds())
    if time_delta > correlation_window_seconds:
        return False, None, None

    # Signal 1: Host Pair (same source host & same target host)
    if src_a == src_b and dst_a == dst_b:
        reason = (
            f"Correlated activity between source {src_a} and destination {dst_a} "
            f"within {int(time_delta)}s (attacks: '{attack_a}', '{attack_b}')."
        )
        return True, RULE_HOST_PAIR, reason

    # Signal 2: Same Source Attacker Campaign (same attacker, same attack type)
    if src_a == src_b and attack_a.lower() == attack_b.lower():
        reason = (
            f"Coordinated {attack_a} campaign originating from attacker source {src_a} "
            f"targeting multiple endpoints ({dst_a}, {dst_b})."
        )
        return True, RULE_SAME_SOURCE_ATTACK, reason

    # Signal 3: Targeted Campaign (same destination target, same attack type)
    if dst_a == dst_b and attack_a.lower() == attack_b.lower():
        reason = (
            f"Distributed {attack_a} attack targeting destination {dst_a} "
            f"from multiple sources ({src_a}, {src_b})."
        )
        return True, RULE_SAME_TARGET_ATTACK, reason

    return False, None, None


# ---------------------------------------------------------------------------
# STEP 4 & 5: CORRELATION SERVICE & GROUPING
# ---------------------------------------------------------------------------

def _select_primary_alert(alerts: list[Any]) -> Any:
    """
    Select the primary representation alert for a group deterministically.
    Priority: Highest M5 risk_score -> Highest confidence -> Earliest timestamp.
    """
    if not alerts:
        return None

    def sort_key(item: Any):
        _, _, _, _, _, _, ts, risk = _extract_alert_data(item)
        conf = float(getattr(item, "confidence", 0.0))
        # Negative risk and conf for descending sort, positive timestamp for earliest first
        return (-risk, -conf, ts.timestamp())

    sorted_alerts = sorted(alerts, key=sort_key)
    return sorted_alerts[0]


def correlate_alerts(
    alerts: list[Any],
    correlation_window_seconds: int = 3600,
    dedup_window_seconds: int = 0,
) -> CorrelationResult:
    """
    Execute deterministic deduplication and correlation over a collection of alerts.

    Steps:
    1. Deduplicate alerts using exact/windowed network identity matches.
    2. Cluster distinct alerts into correlated groups using graph connected components.
    3. Attach duplicates to the group containing their primary matched alert.
    4. Designate the primary alert for each group using highest M5 risk score.
    5. Formulate human-readable audit explanations.

    Parameters:
    -----------
    alerts : list[Any]
        List of alerts to process (ProcessedAlert, NormalizedAlert, etc.).
    correlation_window_seconds : int
        Maximum time delta (seconds) for two alerts to be correlated (default: 3600s).
    dedup_window_seconds : int
        Maximum time delta (seconds) for identical events to be duplicates (default: 0s).

    Returns:
    --------
    CorrelationResult
        Contains the formed CorrelatedAlertGroup instances and summary counts.
    """
    if not alerts:
        return CorrelationResult(
            groups=[],
            total_alerts_processed=0,
            total_duplicates_detected=0,
            total_groups_formed=0,
        )

    # 1. Deduplication stage
    unique_alerts, duplicate_pairs = deduplicate_alerts(
        alerts,
        time_window_seconds=dedup_window_seconds,
    )

    n_unique = len(unique_alerts)
    if n_unique == 0:
        return CorrelationResult(
            groups=[],
            total_alerts_processed=len(alerts),
            total_duplicates_detected=len(duplicate_pairs),
            total_groups_formed=0,
        )

    # 2. Build correlation graph adjacency for unique alerts
    adj: dict[int, list[tuple[int, str, str]]] = {i: [] for i in range(n_unique)}

    for i in range(n_unique):
        for j in range(i + 1, n_unique):
            is_corr, rule, reason = check_correlation_signal(
                unique_alerts[i],
                unique_alerts[j],
                correlation_window_seconds=correlation_window_seconds,
            )
            if is_corr:
                adj[i].append((j, rule or "", reason or ""))
                adj[j].append((i, rule or "", reason or ""))

    # 3. Find connected components deterministically
    visited = [False] * n_unique
    groups: list[CorrelatedAlertGroup] = []

    for i in range(n_unique):
        if visited[i]:
            continue

        # BFS / DFS traversal
        component_indices: list[int] = []
        queue = [i]
        visited[i] = True
        component_rules: list[str] = []
        component_reasons: list[str] = []

        while queue:
            curr = queue.pop(0)
            component_indices.append(curr)
            for neighbor, rule, reason in adj[curr]:
                if not visited[neighbor]:
                    visited[neighbor] = True
                    queue.append(neighbor)
                    if rule:
                        component_rules.append(rule)
                    if reason:
                        component_reasons.append(reason)

        group_distinct = [unique_alerts[idx] for idx in component_indices]
        primary = _select_primary_alert(group_distinct)

        # Generate deterministic group_id based on primary alert signature
        primary_id = getattr(primary, "alert_id", uuid.uuid4())
        group_id = f"GRP-{str(primary_id)[:8].upper()}"

        # Determine correlation rule and explanation
        if len(group_distinct) == 1:
            rule_id = RULE_SINGLE_ALERT
            reason_text = "Single alert group (no correlating network events detected)."
        else:
            rule_id = component_rules[0] if component_rules else RULE_HOST_PAIR
            # Combine unique reasons
            unique_reasons = list(dict.fromkeys(component_reasons))
            reason_text = " | ".join(unique_reasons) if unique_reasons else "Correlated security events."

        groups.append(
            CorrelatedAlertGroup(
                group_id=group_id,
                primary_alert=primary,
                alerts=group_distinct,
                duplicate_alerts=[],
                correlation_reason=reason_text,
                correlation_rule=rule_id,
            )
        )

    # 4. Attach duplicates to corresponding groups
    for dup_alert, matched_primary in duplicate_pairs:
        # Locate which group contains matched_primary
        attached = False
        for grp in groups:
            if matched_primary in grp.alerts:
                grp.duplicate_alerts.append(dup_alert)
                attached = True
                break
        if not attached and groups:
            groups[0].duplicate_alerts.append(dup_alert)

    # Sort groups deterministically by primary alert's risk_score descending
    def group_sort_key(grp: CorrelatedAlertGroup):
        _, _, _, _, _, _, _, risk = _extract_alert_data(grp.primary_alert)
        return -risk

    groups.sort(key=group_sort_key)

    return CorrelationResult(
        groups=groups,
        total_alerts_processed=len(alerts),
        total_duplicates_detected=len(duplicate_pairs),
        total_groups_formed=len(groups),
    )


# ---------------------------------------------------------------------------
# STEP 6: END-TO-END PIPELINE HELPER
# ---------------------------------------------------------------------------

def process_alert_pipeline(
    raw_data: Union[AlertCreate, dict],
    existing_alerts: Optional[list[Any]] = None,
) -> tuple[ProcessedAlert, CorrelationResult]:
    """
    Execute the complete end-to-end pipeline:
        M2 Validation -> M3 Normalization -> M4 Severity -> M5 Risk Score -> M6 Correlation

    Parameters:
    -----------
    raw_data : AlertCreate | dict
        Incoming alert payload.
    existing_alerts : list[Any] | None
        Previously ingested alerts to correlate against.

    Returns:
    --------
    tuple[ProcessedAlert, CorrelationResult]
        - ProcessedAlert: The fully processed, classified, and scored alert.
        - CorrelationResult: Correlation and deduplication result over the alert batch.
    """
    # M2: Pydantic Validation
    if isinstance(raw_data, dict):
        validated = AlertCreate(**raw_data)
    else:
        validated = raw_data

    # M3: Normalization
    normed = normalize_alert(validated)

    # M4: Severity Classification
    classification = classify_severity(normed)

    # M5: Risk Scoring
    risk_assessment = calculate_risk_score(normed, severity=classification.severity)

    # Construct ProcessedAlert
    processed = ProcessedAlert(
        alert=normed,
        classification=classification,
        risk_assessment=risk_assessment,
    )

    # M6: Correlation & Deduplication
    batch = list(existing_alerts) if existing_alerts else []
    batch.append(processed)

    correlation_res = correlate_alerts(batch)

    return processed, correlation_res
