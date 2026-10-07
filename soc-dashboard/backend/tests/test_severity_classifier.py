"""
tests/test_severity_classifier.py
---------------------------------
Milestone 4 — Severity Classifier Tests

This is a standalone test script using Python's built-in `unittest` framework.
It tests the deterministic, rule-based severity classifier for the SOC layer.

Run from backend directory:
    .\\venv\\Scripts\\python tests/test_severity_classifier.py

TEST CASES COVERED:
-------------------
1.  DDoS -> CRITICAL (Rule: CRITICAL_DDOS)
2.  Malware + confidence 0.94 -> CRITICAL (Rule: CRITICAL_MALWARE_HIGH_CONFIDENCE)
3.  Malware + confidence below 0.90 -> Follows remaining rules:
    - 3a: Malware + conf 0.85 (incoming LOW) -> MEDIUM (Rule: MEDIUM_CONFIDENCE)
    - 3b: Malware + conf 0.65 (incoming LOW) -> LOW (Rule: LOW_DEFAULT)
    - 3c: Malware + conf 0.85 (incoming HIGH) -> HIGH (Rule: HIGH_INPUT_SEVERITY)
    - 3d: Malware + conf 0.65 (incoming MEDIUM) -> MEDIUM (Rule: MEDIUM_INPUT_SEVERITY)
4.  Brute Force + confidence 0.89 -> HIGH (Rule: HIGH_BRUTE_FORCE)
5.  Port Scan + confidence 0.90 -> HIGH (Rule: HIGH_PORT_SCAN)
6.  Unknown attack type + confidence 0.75 -> MEDIUM (Rule: MEDIUM_CONFIDENCE)
7.  Low-confidence unknown attack -> LOW (Rule: LOW_DEFAULT)
8.  Incoming LOW severity + DDoS -> CRITICAL (Rule: CRITICAL_DDOS, conflict resolved)
9.  Incoming HIGH severity + confidence >= 0.80 -> HIGH (Rule: HIGH_INPUT_SEVERITY)
10. Confidence value is NEVER modified (exact float preservation).
11. Correct rule identifiers are returned across all rules.
12. Every classification contains a non-empty human-readable explanation.
13. Incoming CRITICAL severity + confidence >= 0.90 -> CRITICAL (Rule: CRITICAL_INPUT_HIGH_CONFIDENCE)
14. Brute Force with confidence below 0.80 falls through.
15. Port Scan with confidence below 0.90 falls through.
16. Unpacking and dictionary conversion interfaces.
"""

import os
import sys
import unittest
import uuid
from datetime import datetime, timezone

# Ensure backend package can be imported from any working directory
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from services.alert_normalizer import NormalizedAlert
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


def make_mock_alert(
    attack_type: str = "DDoS",
    confidence: float = 0.95,
    severity: str = "LOW",
    source_ip: str = "198.51.100.10",
    destination_ip: str = "192.0.2.20",
    protocol: str = "TCP",
    source_port: int = 45678,
    destination_port: int = 80,
    description: str = "Simulated security alert for testing.",
    status: str = "NEW",
) -> NormalizedAlert:
    """Helper to generate a NormalizedAlert for classifier tests."""
    return NormalizedAlert(
        alert_id=uuid.uuid4(),
        timestamp=datetime.now(timezone.utc),
        source_ip=source_ip,
        destination_ip=destination_ip,
        source_port=source_port,
        destination_port=destination_port,
        protocol=protocol,
        attack_type=attack_type,
        confidence=confidence,
        severity=severity,
        description=description,
        status=status,
    )


class TestSeverityClassifier(unittest.TestCase):

    # ------------------------------------------------------------------
    # TEST 1: DDoS -> CRITICAL
    # ------------------------------------------------------------------
    def test_01_ddos_classified_as_critical(self):
        """Rule 1A: DDoS activity must always be classified as CRITICAL."""
        alert = make_mock_alert(attack_type="DDoS", confidence=0.70, severity="LOW")
        result = classify_severity(alert)

        self.assertEqual(result.severity, "CRITICAL")
        self.assertEqual(result.rule_id, RULE_CRITICAL_DDOS)
        self.assertEqual(result.reason, "DDoS activity classified as CRITICAL.")
        self.assertTrue(result.severity_changed)

    # ------------------------------------------------------------------
    # TEST 2: Malware + confidence 0.94 -> CRITICAL
    # ------------------------------------------------------------------
    def test_02_malware_high_confidence_classified_as_critical(self):
        """Rule 1B: Malware with confidence >= 0.90 must be classified as CRITICAL."""
        alert = make_mock_alert(attack_type="Malware", confidence=0.94, severity="MEDIUM")
        result = classify_severity(alert)

        self.assertEqual(result.severity, "CRITICAL")
        self.assertEqual(result.rule_id, RULE_CRITICAL_MALWARE_HIGH_CONFIDENCE)
        self.assertIn("Malware alert with confidence 0.94 classified as CRITICAL.", result.reason)
        self.assertTrue(result.severity_changed)

    # ------------------------------------------------------------------
    # TEST 3: Malware + confidence below 0.90 -> follow remaining rules
    # ------------------------------------------------------------------
    def test_03a_malware_below_90_conf_70_becomes_medium(self):
        """Malware with conf 0.85 (below 0.90) and incoming LOW triggers Rule 3A -> MEDIUM."""
        alert = make_mock_alert(attack_type="Malware", confidence=0.85, severity="LOW")
        result = classify_severity(alert)

        self.assertEqual(result.severity, "MEDIUM")
        self.assertEqual(result.rule_id, RULE_MEDIUM_CONFIDENCE)

    def test_03b_malware_below_90_conf_low_becomes_low(self):
        """Malware with conf 0.65 and incoming LOW triggers Rule 4 -> LOW."""
        alert = make_mock_alert(attack_type="Malware", confidence=0.65, severity="LOW")
        result = classify_severity(alert)

        self.assertEqual(result.severity, "LOW")
        self.assertEqual(result.rule_id, RULE_LOW_DEFAULT)

    def test_03c_malware_below_90_with_incoming_high(self):
        """Malware with conf 0.85 and incoming HIGH triggers Rule 2C -> HIGH."""
        alert = make_mock_alert(attack_type="Malware", confidence=0.85, severity="HIGH")
        result = classify_severity(alert)

        self.assertEqual(result.severity, "HIGH")
        self.assertEqual(result.rule_id, RULE_HIGH_INPUT_SEVERITY)

    def test_03d_malware_below_90_with_incoming_medium(self):
        """Malware with conf 0.65 and incoming MEDIUM triggers Rule 3B -> MEDIUM."""
        alert = make_mock_alert(attack_type="Malware", confidence=0.65, severity="MEDIUM")
        result = classify_severity(alert)

        self.assertEqual(result.severity, "MEDIUM")
        self.assertEqual(result.rule_id, RULE_MEDIUM_INPUT_SEVERITY)

    # ------------------------------------------------------------------
    # TEST 4: Brute Force + confidence 0.89 -> HIGH
    # ------------------------------------------------------------------
    def test_04_brute_force_high_confidence_classified_as_high(self):
        """Rule 2A: Brute Force with confidence >= 0.80 must be classified as HIGH."""
        alert = make_mock_alert(attack_type="Brute Force", confidence=0.89, severity="LOW")
        result = classify_severity(alert)

        self.assertEqual(result.severity, "HIGH")
        self.assertEqual(result.rule_id, RULE_HIGH_BRUTE_FORCE)
        self.assertIn("Brute Force attack with confidence 0.89 classified as HIGH.", result.reason)

    # ------------------------------------------------------------------
    # TEST 5: Port Scan + confidence 0.90 -> HIGH
    # ------------------------------------------------------------------
    def test_05_port_scan_high_confidence_classified_as_high(self):
        """Rule 2B: Port Scan with confidence >= 0.90 must be classified as HIGH."""
        alert = make_mock_alert(attack_type="Port Scan", confidence=0.90, severity="LOW")
        result = classify_severity(alert)

        self.assertEqual(result.severity, "HIGH")
        self.assertEqual(result.rule_id, RULE_HIGH_PORT_SCAN)
        self.assertIn("Port Scan attack with confidence 0.9 classified as HIGH.", result.reason)

    # ------------------------------------------------------------------
    # TEST 6: Unknown attack type + confidence 0.75 -> MEDIUM
    # ------------------------------------------------------------------
    def test_06_unknown_attack_medium_confidence(self):
        """Rule 3A: Unknown attack (e.g. DNS Tunneling) with conf >= 0.70 becomes MEDIUM."""
        alert = make_mock_alert(attack_type="DNS Tunneling", confidence=0.75, severity="LOW")
        result = classify_severity(alert)

        self.assertEqual(result.severity, "MEDIUM")
        self.assertEqual(result.rule_id, RULE_MEDIUM_CONFIDENCE)
        self.assertIn("No higher-priority attack rule matched; confidence 0.75 resulted in MEDIUM severity.", result.reason)

    # ------------------------------------------------------------------
    # TEST 7: Low-confidence unknown attack -> LOW
    # ------------------------------------------------------------------
    def test_07_low_confidence_unknown_attack_classified_as_low(self):
        """Rule 4: Low-confidence unknown attack without matching rule falls to LOW."""
        alert = make_mock_alert(attack_type="DNS Tunneling", confidence=0.50, severity="LOW")
        result = classify_severity(alert)

        self.assertEqual(result.severity, "LOW")
        self.assertEqual(result.rule_id, RULE_LOW_DEFAULT)
        self.assertIn("LOW", result.reason)

    # ------------------------------------------------------------------
    # TEST 8: Incoming LOW severity + DDoS -> CRITICAL
    # ------------------------------------------------------------------
    def test_08_incoming_low_severity_ddos_overridden_to_critical(self):
        """Conflict rule: Upstream LOW severity must be overridden to CRITICAL for DDoS."""
        alert = make_mock_alert(attack_type="DDoS", confidence=0.97, severity="LOW")
        result = classify_severity(alert)

        self.assertEqual(result.severity, "CRITICAL")
        self.assertEqual(result.rule_id, RULE_CRITICAL_DDOS)
        self.assertEqual(result.reason, "DDoS activity classified as CRITICAL.")
        self.assertEqual(result.incoming_severity, "LOW")
        self.assertTrue(result.severity_changed)

    # ------------------------------------------------------------------
    # TEST 9: Incoming HIGH severity + confidence >= 0.80 -> HIGH
    # ------------------------------------------------------------------
    def test_09_incoming_high_severity_with_confidence_retained(self):
        """Rule 2C: Incoming HIGH severity with confidence >= 0.80 retained as HIGH."""
        alert = make_mock_alert(attack_type="Custom Exploit", confidence=0.82, severity="HIGH")
        result = classify_severity(alert)

        self.assertEqual(result.severity, "HIGH")
        self.assertEqual(result.rule_id, RULE_HIGH_INPUT_SEVERITY)
        self.assertFalse(result.severity_changed)

    # ------------------------------------------------------------------
    # TEST 10: Verify confidence is not modified
    # ------------------------------------------------------------------
    def test_10_confidence_not_modified(self):
        """Classifier must never alter or manipulate the confidence value."""
        exact_confidence = 0.899999999
        alert = make_mock_alert(attack_type="Brute Force", confidence=exact_confidence, severity="LOW")

        result = classify_severity(alert)

        # Original alert object confidence is completely untouched
        self.assertEqual(alert.confidence, exact_confidence)
        # Result confirms HIGH because 0.899999999 >= 0.80
        self.assertEqual(result.severity, "HIGH")

    # ------------------------------------------------------------------
    # TEST 11: Verify correct rule identifier is returned for all rules
    # ------------------------------------------------------------------
    def test_11_all_rule_identifiers_covered(self):
        """Verify that all 9 deterministic rule identifiers can trigger."""
        cases = [
            # (attack_type, conf, incoming_sev, expected_rule, expected_sev)
            ("DDoS", 0.50, "LOW", RULE_CRITICAL_DDOS, "CRITICAL"),
            ("Malware", 0.95, "LOW", RULE_CRITICAL_MALWARE_HIGH_CONFIDENCE, "CRITICAL"),
            ("Custom Attack", 0.92, "CRITICAL", RULE_CRITICAL_INPUT_HIGH_CONFIDENCE, "CRITICAL"),
            ("Brute Force", 0.85, "LOW", RULE_HIGH_BRUTE_FORCE, "HIGH"),
            ("Port Scan", 0.92, "LOW", RULE_HIGH_PORT_SCAN, "HIGH"),
            ("Custom Attack", 0.81, "HIGH", RULE_HIGH_INPUT_SEVERITY, "HIGH"),
            ("Custom Attack", 0.72, "LOW", RULE_MEDIUM_CONFIDENCE, "MEDIUM"),
            ("Custom Attack", 0.50, "MEDIUM", RULE_MEDIUM_INPUT_SEVERITY, "MEDIUM"),
            ("Custom Attack", 0.40, "LOW", RULE_LOW_DEFAULT, "LOW"),
        ]

        for attack, conf, inc_sev, expected_rule, expected_sev in cases:
            with self.subTest(rule=expected_rule):
                alert = make_mock_alert(attack_type=attack, confidence=conf, severity=inc_sev)
                res = classify_severity(alert)
                self.assertEqual(res.rule_id, expected_rule)
                self.assertEqual(res.severity, expected_sev)

    # ------------------------------------------------------------------
    # TEST 12: Verify every result contains a human-readable explanation
    # ------------------------------------------------------------------
    def test_12_every_result_contains_human_readable_explanation(self):
        """Every classification must supply a descriptive, non-empty reason string."""
        sample_alerts = [
            make_mock_alert(attack_type="DDoS", confidence=0.99),
            make_mock_alert(attack_type="Malware", confidence=0.92),
            make_mock_alert(attack_type="Brute Force", confidence=0.88),
            make_mock_alert(attack_type="Port Scan", confidence=0.91),
            make_mock_alert(attack_type="SQLi", confidence=0.74),
            make_mock_alert(attack_type="Ping Sweep", confidence=0.30, severity="LOW"),
        ]

        for alert in sample_alerts:
            res = classify_severity(alert)
            self.assertIsInstance(res.reason, str)
            self.assertGreater(len(res.reason.strip()), 10)
            self.assertIn(res.severity, res.reason)

    # ------------------------------------------------------------------
    # TEST 13: Incoming CRITICAL + confidence >= 0.90 -> CRITICAL
    # ------------------------------------------------------------------
    def test_13_incoming_critical_with_high_confidence(self):
        """Rule 1C: Upstream CRITICAL with conf >= 0.90 triggers CRITICAL_INPUT_HIGH_CONFIDENCE."""
        alert = make_mock_alert(attack_type="Zero-Day", confidence=0.93, severity="CRITICAL")
        res = classify_severity(alert)

        self.assertEqual(res.severity, "CRITICAL")
        self.assertEqual(res.rule_id, RULE_CRITICAL_INPUT_HIGH_CONFIDENCE)
        self.assertFalse(res.severity_changed)

    # ------------------------------------------------------------------
    # TEST 14: Brute Force below 0.80 falls through
    # ------------------------------------------------------------------
    def test_14_brute_force_low_confidence_fallthrough(self):
        """Brute Force with conf 0.75 falls to MEDIUM (confidence rule)."""
        alert = make_mock_alert(attack_type="Brute Force", confidence=0.75, severity="LOW")
        res = classify_severity(alert)
        self.assertEqual(res.severity, "MEDIUM")
        self.assertEqual(res.rule_id, RULE_MEDIUM_CONFIDENCE)

        # Brute Force with conf 0.50 falls to LOW
        alert_low = make_mock_alert(attack_type="Brute Force", confidence=0.50, severity="LOW")
        res_low = classify_severity(alert_low)
        self.assertEqual(res_low.severity, "LOW")
        self.assertEqual(res_low.rule_id, RULE_LOW_DEFAULT)

    # ------------------------------------------------------------------
    # TEST 15: Port Scan below 0.90 falls through
    # ------------------------------------------------------------------
    def test_15_port_scan_lower_confidence_fallthrough(self):
        """Port Scan with conf 0.85 (below 0.90) falls to MEDIUM (conf >= 0.70)."""
        alert = make_mock_alert(attack_type="Port Scan", confidence=0.85, severity="LOW")
        res = classify_severity(alert)
        self.assertEqual(res.severity, "MEDIUM")
        self.assertEqual(res.rule_id, RULE_MEDIUM_CONFIDENCE)

        # Port Scan with conf 0.60 falls to LOW
        alert_low = make_mock_alert(attack_type="Port Scan", confidence=0.60, severity="LOW")
        res_low = classify_severity(alert_low)
        self.assertEqual(res_low.severity, "LOW")
        self.assertEqual(res_low.rule_id, RULE_LOW_DEFAULT)

    # ------------------------------------------------------------------
    # TEST 16: Result unpacking and dictionary support
    # ------------------------------------------------------------------
    def test_16_unpacking_and_to_dict(self):
        """Supports unpacking (sev, reason, rule = res) and .to_dict()."""
        alert = make_mock_alert(attack_type="DDoS")
        res = classify_severity(alert)

        sev, reason, rule = res
        self.assertEqual(sev, "CRITICAL")
        self.assertEqual(rule, RULE_CRITICAL_DDOS)
        self.assertEqual(reason, "DDoS activity classified as CRITICAL.")

        d = res.to_dict()
        self.assertEqual(d["severity"], "CRITICAL")
        self.assertEqual(d["rule_id"], RULE_CRITICAL_DDOS)
        self.assertEqual(d["classification_rule"], RULE_CRITICAL_DDOS)
        self.assertEqual(res.explanation, res.reason)
        self.assertEqual(res.classification_rule, res.rule_id)

    # ------------------------------------------------------------------
    # TEST 17: Dict input polymorphism
    # ------------------------------------------------------------------
    def test_17_dict_input_support(self):
        """Classifier correctly handles raw dictionary input."""
        raw = {
            "attack_type": "Malware",
            "confidence": 0.95,
            "severity": "LOW",
        }
        res = classify_severity(raw)
        self.assertEqual(res.severity, "CRITICAL")
        self.assertEqual(res.rule_id, RULE_CRITICAL_MALWARE_HIGH_CONFIDENCE)


if __name__ == "__main__":
    print("=" * 70)
    print("  MILESTONE 4 — Severity Classifier Tests")
    print("=" * 70)
    suite = unittest.TestLoader().loadTestsFromTestCase(TestSeverityClassifier)
    runner = unittest.TextTestRunner(verbosity=2)
    result = runner.run(suite)
    print("\n" + "=" * 70)
    print(f"  Tests run    : {result.testsRun}")
    print(f"  Passed       : {result.testsRun - len(result.failures) - len(result.errors)}")
    print(f"  Failures     : {len(result.failures)}")
    print(f"  Errors       : {len(result.errors)}")
    print("=" * 70)
    sys.exit(0 if result.wasSuccessful() else 1)
