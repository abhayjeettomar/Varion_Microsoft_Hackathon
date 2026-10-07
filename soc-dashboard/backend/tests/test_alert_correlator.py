"""
tests/test_alert_correlator.py
------------------------------
Milestone 6 — Correlation & Deduplication Tests

Standalone unit test suite using Python's built-in `unittest` framework.
Tests deterministic duplicate detection, multi-signal correlation grouping,
primary alert selection, pipeline immutability, and end-to-end integration.

Run from backend directory:
    .\\venv\\Scripts\\python tests/test_alert_correlator.py

TEST CASES COVERED:
-------------------
1.  Two identical alerts are detected as duplicates.
2.  Two non-identical alerts are not incorrectly marked as duplicates.
3.  Related alerts can be grouped (e.g. host pair, same source campaign, target campaign).
4.  Unrelated alerts remain in separate correlation groups.
5.  Multiple alerts (> 2) can belong to the same correlation group.
6.  Duplicate handling is deterministic (reproducible ordering and partitioning).
7.  Correlation is deterministic (reproducible group clustering and primary selection).
8.  Empty input is handled safely without errors.
9.  A single alert is handled safely as a standalone group.
10. Existing M5 risk-score and M4 severity information remain unchanged.
11. Verification that all M3, M4, M5 outputs are preserved through M6.
12. Complete end-to-end regression test for the M2 -> M3 -> M4 -> M5 -> M6 pipeline.
"""

from datetime import datetime, timezone, timedelta
import os
import sys
import unittest
import uuid

# Ensure backend package can be imported from any working directory
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from models.alert import AlertCreate, Protocol, SeverityLevel
from services.alert_normalizer import NormalizedAlert, normalize_alert
from services.severity_classifier import classify_severity
from services.risk_scorer import calculate_risk_score
from services.alert_correlator import (
    ProcessedAlert,
    CorrelatedAlertGroup,
    CorrelationResult,
    is_duplicate,
    deduplicate_alerts,
    check_correlation_signal,
    correlate_alerts,
    process_alert_pipeline,
    RULE_EXACT_DUPLICATE,
    RULE_SINGLE_ALERT,
    RULE_HOST_PAIR,
    RULE_SAME_SOURCE_ATTACK,
    RULE_SAME_TARGET_ATTACK,
)


def make_pipeline_alert(
    source_ip: str = "198.51.100.23",
    destination_ip: str = "192.0.2.10",
    source_port: int = 53201,
    destination_port: int = 80,
    protocol: str = "UDP",
    attack_type: str = "DDoS",
    confidence: float = 0.97,
    severity: str = "CRITICAL",
    timestamp: datetime = None,
    description: str = "Test security event for correlation.",
) -> ProcessedAlert:
    """Helper creating a full ProcessedAlert through M2 -> M3 -> M4 -> M5."""
    if timestamp is None:
        timestamp = datetime(2026, 10, 6, 12, 0, 0, tzinfo=timezone.utc)

    normed = NormalizedAlert(
        alert_id=uuid.uuid4(),
        timestamp=timestamp,
        source_ip=source_ip,
        destination_ip=destination_ip,
        source_port=source_port,
        destination_port=destination_port,
        protocol=protocol,
        attack_type=attack_type,
        confidence=confidence,
        severity=severity,
        description=description,
        status="NEW",
    )
    classification = classify_severity(normed)
    risk_assessment = calculate_risk_score(normed, severity=classification.severity)

    return ProcessedAlert(
        alert=normed,
        classification=classification,
        risk_assessment=risk_assessment,
    )


class TestAlertCorrelator(unittest.TestCase):

    # ------------------------------------------------------------------
    # TEST 1: Two identical alerts detected as duplicates
    # ------------------------------------------------------------------
    def test_01_identical_alerts_detected_as_duplicates(self):
        """Two alerts with identical 5-tuple, attack_type, and timestamp must be duplicates."""
        fixed_time = datetime(2026, 10, 6, 14, 30, 0, tzinfo=timezone.utc)
        alert1 = make_pipeline_alert(source_ip="198.51.100.23", destination_ip="192.0.2.10", timestamp=fixed_time)
        alert2 = make_pipeline_alert(source_ip="198.51.100.23", destination_ip="192.0.2.10", timestamp=fixed_time)

        # 1. is_duplicate direct check
        self.assertTrue(is_duplicate(alert1, alert2))

        # 2. deduplicate_alerts partition
        unique, dups = deduplicate_alerts([alert1, alert2])
        self.assertEqual(len(unique), 1)
        self.assertEqual(len(dups), 1)
        self.assertEqual(dups[0][0], alert2)
        self.assertEqual(dups[0][1], alert1)

        # 3. correlate_alerts group tracking
        res = correlate_alerts([alert1, alert2])
        self.assertEqual(res.total_duplicates_detected, 1)
        self.assertEqual(res.total_groups_formed, 1)
        self.assertEqual(len(res.groups[0].duplicate_alerts), 1)

    # ------------------------------------------------------------------
    # TEST 2: Two non-identical alerts not marked as duplicates
    # ------------------------------------------------------------------
    def test_02_non_identical_alerts_not_duplicates(self):
        """Alerts differing in destination port, IP, attack type, or time are not duplicates."""
        base_time = datetime(2026, 10, 6, 14, 30, 0, tzinfo=timezone.utc)
        base = make_pipeline_alert(destination_port=80, timestamp=base_time)

        # Difference in destination port
        diff_port = make_pipeline_alert(destination_port=443, timestamp=base_time)
        self.assertFalse(is_duplicate(base, diff_port))

        # Difference in destination IP
        diff_dst = make_pipeline_alert(destination_ip="192.0.2.99", timestamp=base_time)
        self.assertFalse(is_duplicate(base, diff_dst))

        # Difference in attack type
        diff_attack = make_pipeline_alert(attack_type="Port Scan", timestamp=base_time)
        self.assertFalse(is_duplicate(base, diff_attack))

        # Difference in timestamp beyond window
        diff_time = make_pipeline_alert(timestamp=base_time + timedelta(seconds=120))
        self.assertFalse(is_duplicate(base, diff_time, time_window_seconds=0))

    # ------------------------------------------------------------------
    # TEST 3: Related alerts can be grouped
    # ------------------------------------------------------------------
    def test_03_related_alerts_grouped(self):
        """Related alerts (same host pair or same attacker campaign) must form a group."""
        t1 = datetime(2026, 10, 6, 14, 0, 0, tzinfo=timezone.utc)
        t2 = t1 + timedelta(minutes=5)

        # Host Pair activity: same source and destination, different ports
        alert1 = make_pipeline_alert(source_ip="198.51.100.50", destination_ip="192.0.2.10", source_port=1001, destination_port=80, attack_type="Port Scan", timestamp=t1)
        alert2 = make_pipeline_alert(source_ip="198.51.100.50", destination_ip="192.0.2.10", source_port=1002, destination_port=22, attack_type="Brute Force", timestamp=t2)

        res = correlate_alerts([alert1, alert2])
        self.assertEqual(res.total_groups_formed, 1)
        group = res.groups[0]
        self.assertEqual(len(group.alerts), 2)
        self.assertEqual(group.correlation_rule, RULE_HOST_PAIR)
        self.assertIn("Correlated activity between source 198.51.100.50 and destination 192.0.2.10", group.correlation_reason)

    # ------------------------------------------------------------------
    # TEST 4: Unrelated alerts remain separate
    # ------------------------------------------------------------------
    def test_04_unrelated_alerts_remain_separate(self):
        """Alerts with unrelated sources and targets must remain in distinct groups."""
        t = datetime(2026, 10, 6, 15, 0, 0, tzinfo=timezone.utc)
        alert_a = make_pipeline_alert(source_ip="198.51.100.10", destination_ip="192.0.2.10", attack_type="Port Scan", timestamp=t)
        alert_b = make_pipeline_alert(source_ip="203.0.113.88", destination_ip="192.0.2.99", attack_type="Brute Force", timestamp=t)

        res = correlate_alerts([alert_a, alert_b])
        self.assertEqual(res.total_groups_formed, 2)
        self.assertEqual(len(res.groups[0].alerts), 1)
        self.assertEqual(len(res.groups[1].alerts), 1)

    # ------------------------------------------------------------------
    # TEST 5: Multiple alerts belong to the same correlation group
    # ------------------------------------------------------------------
    def test_05_multiple_alerts_in_same_group(self):
        """Three or more alerts related by a coordinated campaign must form a single group."""
        base_t = datetime(2026, 10, 6, 16, 0, 0, tzinfo=timezone.utc)
        # Same source conducting Brute Force against multiple targets
        attacker = "198.51.100.77"
        a1 = make_pipeline_alert(source_ip=attacker, destination_ip="192.0.2.1", attack_type="Brute Force", confidence=0.85, timestamp=base_t)
        a2 = make_pipeline_alert(source_ip=attacker, destination_ip="192.0.2.2", attack_type="Brute Force", confidence=0.88, timestamp=base_t + timedelta(minutes=2))
        a3 = make_pipeline_alert(source_ip=attacker, destination_ip="192.0.2.3", attack_type="Brute Force", confidence=0.92, timestamp=base_t + timedelta(minutes=4))

        res = correlate_alerts([a1, a2, a3])
        self.assertEqual(res.total_groups_formed, 1)
        group = res.groups[0]
        self.assertEqual(len(group.alerts), 3)
        self.assertEqual(group.correlation_rule, RULE_SAME_SOURCE_ATTACK)
        # Primary alert should be a3 (highest confidence & risk score)
        self.assertEqual(group.primary_alert.alert_id, a3.alert_id)

    # ------------------------------------------------------------------
    # TEST 6: Duplicate handling is deterministic
    # ------------------------------------------------------------------
    def test_06_duplicate_handling_deterministic(self):
        """Repeated duplicate runs must produce identical partitions every time."""
        t = datetime(2026, 10, 6, 10, 0, 0, tzinfo=timezone.utc)
        a1 = make_pipeline_alert(source_ip="198.51.100.1", destination_ip="192.0.2.1", timestamp=t)
        a2 = make_pipeline_alert(source_ip="198.51.100.1", destination_ip="192.0.2.1", timestamp=t)
        a3 = make_pipeline_alert(source_ip="198.51.100.2", destination_ip="192.0.2.2", timestamp=t)

        for _ in range(5):
            unique, dups = deduplicate_alerts([a1, a2, a3])
            self.assertEqual(len(unique), 2)
            self.assertEqual(len(dups), 1)
            self.assertEqual(dups[0][0], a2)
            self.assertEqual(dups[0][1], a1)

    # ------------------------------------------------------------------
    # TEST 7: Correlation is deterministic
    # ------------------------------------------------------------------
    def test_07_correlation_deterministic(self):
        """Correlation results, group counts, and primary alerts must be completely reproducible."""
        t = datetime(2026, 10, 6, 11, 0, 0, tzinfo=timezone.utc)
        a1 = make_pipeline_alert(source_ip="198.51.100.1", destination_ip="192.0.2.1", confidence=0.70, timestamp=t)
        a2 = make_pipeline_alert(source_ip="198.51.100.1", destination_ip="192.0.2.1", confidence=0.95, timestamp=t + timedelta(minutes=1))

        res1 = correlate_alerts([a1, a2])
        res2 = correlate_alerts([a1, a2])

        self.assertEqual(res1.total_groups_formed, res2.total_groups_formed)
        self.assertEqual(res1.groups[0].primary_alert.alert_id, res2.groups[0].primary_alert.alert_id)
        self.assertEqual(res1.groups[0].correlation_rule, res2.groups[0].correlation_rule)

    # ------------------------------------------------------------------
    # TEST 8: Empty input handled safely
    # ------------------------------------------------------------------
    def test_08_empty_input_handled_safely(self):
        """Correlating an empty alert list must return 0 groups without errors."""
        res = correlate_alerts([])
        self.assertEqual(res.total_alerts_processed, 0)
        self.assertEqual(res.total_duplicates_detected, 0)
        self.assertEqual(res.total_groups_formed, 0)
        self.assertEqual(res.groups, [])

    # ------------------------------------------------------------------
    # TEST 9: Single alert handled safely
    # ------------------------------------------------------------------
    def test_09_single_alert_handled_safely(self):
        """A single alert must form 1 group with itself as primary and no duplicates."""
        alert = make_pipeline_alert()
        res = correlate_alerts([alert])

        self.assertEqual(res.total_alerts_processed, 1)
        self.assertEqual(res.total_duplicates_detected, 0)
        self.assertEqual(res.total_groups_formed, 1)
        group = res.groups[0]
        self.assertEqual(group.primary_alert, alert)
        self.assertEqual(len(group.alerts), 1)
        self.assertEqual(len(group.duplicate_alerts), 0)
        self.assertEqual(group.correlation_rule, RULE_SINGLE_ALERT)

    # ------------------------------------------------------------------
    # TEST 10: Existing M5 risk-score information remains unchanged
    # ------------------------------------------------------------------
    def test_10_m5_risk_score_unchanged(self):
        """Correlation must never mutate M5 risk scores or risk levels."""
        alert = make_pipeline_alert(attack_type="DDoS", confidence=0.97, severity="CRITICAL")
        expected_score = alert.risk_score
        expected_level = alert.risk_level

        res = correlate_alerts([alert])
        primary = res.groups[0].primary_alert

        self.assertEqual(primary.risk_score, expected_score)
        self.assertEqual(primary.risk_level, expected_level)
        self.assertEqual(primary.risk_score, 98.5)
        self.assertEqual(primary.risk_level, "CRITICAL")

    # ------------------------------------------------------------------
    # TEST 11: M3, M4, and M5 outputs preserved
    # ------------------------------------------------------------------
    def test_11_m3_m4_m5_outputs_preserved(self):
        """Underlying normalized IP, uppercase protocol, and classified severity are preserved."""
        alert = make_pipeline_alert(source_ip="198.51.100.23", protocol="UDP", severity="LOW", attack_type="DDoS")

        # In M4, DDoS overrides LOW to CRITICAL
        self.assertEqual(alert.severity, "CRITICAL")
        # In M3, protocol is UDP
        self.assertEqual(alert.protocol, "UDP")
        # In M5, risk score is 48.5 + 40 + 10 = 98.5
        self.assertEqual(alert.risk_score, 98.5)

        res = correlate_alerts([alert])
        out_alert = res.groups[0].alerts[0]

        self.assertEqual(out_alert.source_ip, "198.51.100.23")
        self.assertEqual(out_alert.protocol, "UDP")
        self.assertEqual(out_alert.severity, "CRITICAL")
        self.assertEqual(out_alert.risk_score, 98.5)

    # ------------------------------------------------------------------
    # TEST 12: End-to-end regression for M2 -> M3 -> M4 -> M5 -> M6
    # ------------------------------------------------------------------
    def test_12_end_to_end_pipeline_regression(self):
        """Verify full pipeline: AlertCreate -> Normalization -> Severity -> Risk -> Correlation."""
        raw_payload = {
            "source_ip": "198.51.100.102",
            "destination_ip": "192.0.2.200",
            "source_port": 49152,
            "destination_port": 22,
            "protocol": "TCP",
            "attack_type": "Brute Force",
            "confidence": 0.89,
            "severity": "HIGH",
            "description": "Mock SSH brute-force alert for regression testing.",
        }

        # Run complete pipeline helper
        processed, correlation_res = process_alert_pipeline(raw_payload)

        # M2: Pydantic validated
        self.assertEqual(processed.source_ip, "198.51.100.102")
        # M3: Normalized
        self.assertEqual(processed.protocol, "TCP")
        self.assertEqual(processed.attack_type, "Brute Force")
        # M4: Severity classified
        self.assertEqual(processed.severity, "HIGH")
        # M5: Risk scored (44.5 + 25 + 8 = 77.5)
        self.assertEqual(processed.risk_score, 77.5)
        self.assertEqual(processed.risk_level, "CRITICAL")
        # M6: Correlated group formed
        self.assertEqual(correlation_res.total_groups_formed, 1)
        self.assertEqual(correlation_res.groups[0].primary_alert.alert_id, processed.alert_id)


if __name__ == "__main__":
    print("=" * 70)
    print("  MILESTONE 6 — Correlation & Deduplication Tests")
    print("=" * 70)
    suite = unittest.TestLoader().loadTestsFromTestCase(TestAlertCorrelator)
    runner = unittest.TextTestRunner(verbosity=2)
    result = runner.run(suite)
    print("\n" + "=" * 70)
    print(f"  Tests run    : {result.testsRun}")
    print(f"  Passed       : {result.testsRun - len(result.failures) - len(result.errors)}")
    print(f"  Failures     : {len(result.failures)}")
    print(f"  Errors       : {len(result.errors)}")
    print("=" * 70)
    sys.exit(0 if result.wasSuccessful() else 1)
