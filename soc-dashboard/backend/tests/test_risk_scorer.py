"""
tests/test_risk_scorer.py
-------------------------
Milestone 5 — Explainable Risk Scorer Tests

This is a standalone test suite using Python's built-in `unittest` framework.
It tests the deterministic, explainable risk-scoring engine for the SOC layer.

Run from backend directory:
    .\\venv\\Scripts\\python tests/test_risk_scorer.py

TEST CASES COVERED:
-------------------
1.  Example 1 from specification:
    DDoS (10) + CRITICAL (40) + conf 0.97 (48.5) -> risk_score = 98.5 (CRITICAL)
2.  Example 2 from specification:
    Brute Force (8) + HIGH (25) + conf 0.89 (44.5) -> risk_score = 77.5 (CRITICAL)
3.  Example 3 from specification:
    DNS Tunneling (0) + MEDIUM (15) + conf 0.75 (37.5) -> risk_score = 52.5 (HIGH)
4.  Confidence component formula (conf * 50):
    1.00 -> 50, 0.80 -> 40, 0.50 -> 25, 0.00 -> 0
5.  Severity component values:
    LOW = 5, MEDIUM = 15, HIGH = 25, CRITICAL = 40
6.  Attack component values:
    DDoS = 10, Malware = 10, Brute Force = 8, Port Scan = 5, Other = 0
7.  Score clamping:
    Enforces strict 0–100 boundaries.
8.  Risk level thresholds:
    0–24.99 -> LOW, 25–49.99 -> MEDIUM, 50–74.99 -> HIGH, 75–100 -> CRITICAL
9.  Rounding precision:
    Internal calculation accurate, displayed risk_score rounded to 2 d.p.
10. Score components breakdown dictionary and attribute access.
11. Reproducibility & determinism:
    Same inputs always produce identical results.
12. Integration with Milestone 4:
    Consumes NormalizedAlert and SeverityClassificationResult directly.
13. Human-readable explanation contains auditable component details.
14. Polymorphic inputs:
    NormalizedAlert, dictionary, keyword arguments.
"""

import os
import sys
import unittest
import uuid
from datetime import datetime, timezone

# Ensure backend package can be imported from any working directory
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from services.alert_normalizer import NormalizedAlert
from services.severity_classifier import classify_severity
from services.risk_scorer import (
    calculate_risk_score,
    score_risk,
    RiskScoreResult,
    ScoreComponents,
    SEVERITY_WEIGHTS,
    ATTACK_TYPE_WEIGHTS,
)


def make_test_alert(
    attack_type: str = "DDoS",
    confidence: float = 0.97,
    severity: str = "CRITICAL",
) -> NormalizedAlert:
    """Helper to create a NormalizedAlert for risk scoring tests."""
    return NormalizedAlert(
        alert_id=uuid.uuid4(),
        timestamp=datetime.now(timezone.utc),
        source_ip="198.51.100.23",
        destination_ip="192.0.2.10",
        source_port=53201,
        destination_port=80,
        protocol="UDP",
        attack_type=attack_type,
        confidence=confidence,
        severity=severity,
        description="Simulated network alert for risk scoring testing.",
        status="NEW",
    )


class TestRiskScorer(unittest.TestCase):

    # ------------------------------------------------------------------
    # TEST 1: Specification Example 1
    # DDoS + CRITICAL + conf 0.97 -> 98.5 (CRITICAL)
    # ------------------------------------------------------------------
    def test_01_example_one_ddos_critical(self):
        """Spec Example 1: conf 0.97, CRITICAL, DDoS -> score 98.5 (CRITICAL)."""
        result = calculate_risk_score(confidence=0.97, severity="CRITICAL", attack_type="DDoS")

        self.assertEqual(result.risk_score, 98.5)
        self.assertEqual(result.risk_level, "CRITICAL")
        self.assertEqual(result.score_components.confidence_component, 48.5)
        self.assertEqual(result.score_components.severity_component, 40.0)
        self.assertEqual(result.score_components.attack_component, 10.0)

    # ------------------------------------------------------------------
    # TEST 2: Specification Example 2
    # Brute Force + HIGH + conf 0.89 -> 77.5 (CRITICAL)
    # ------------------------------------------------------------------
    def test_02_example_two_brute_force_high(self):
        """Spec Example 2: conf 0.89, HIGH, Brute Force -> score 77.5 (CRITICAL)."""
        result = calculate_risk_score(confidence=0.89, severity="HIGH", attack_type="Brute Force")

        self.assertEqual(result.risk_score, 77.5)
        self.assertEqual(result.risk_level, "CRITICAL")
        self.assertEqual(result.score_components.confidence_component, 44.5)
        self.assertEqual(result.score_components.severity_component, 25.0)
        self.assertEqual(result.score_components.attack_component, 8.0)

    # ------------------------------------------------------------------
    # TEST 3: Specification Example 3
    # DNS Tunneling + MEDIUM + conf 0.75 -> 52.5 (HIGH)
    # ------------------------------------------------------------------
    def test_03_example_three_dns_tunneling_medium(self):
        """Spec Example 3: conf 0.75, MEDIUM, DNS Tunneling -> score 52.5 (HIGH)."""
        result = calculate_risk_score(confidence=0.75, severity="MEDIUM", attack_type="DNS Tunneling")

        self.assertEqual(result.risk_score, 52.5)
        self.assertEqual(result.risk_level, "HIGH")
        self.assertEqual(result.score_components.confidence_component, 37.5)
        self.assertEqual(result.score_components.severity_component, 15.0)
        self.assertEqual(result.score_components.attack_component, 0.0)

    # ------------------------------------------------------------------
    # TEST 4: Confidence Component Formula (confidence * 50)
    # ------------------------------------------------------------------
    def test_04_confidence_component_scaling(self):
        """Confidence component must scale linearly: confidence * 50."""
        cases = [
            (1.00, 50.0),
            (0.80, 40.0),
            (0.50, 25.0),
            (0.00, 0.0),
        ]
        for conf, expected_conf_comp in cases:
            with self.subTest(conf=conf):
                res = calculate_risk_score(confidence=conf, severity="LOW", attack_type="Other")
                self.assertAlmostEqual(res.score_components.confidence_component, expected_conf_comp, places=2)

    # ------------------------------------------------------------------
    # TEST 5: Severity Component Exact Values
    # LOW = 5, MEDIUM = 15, HIGH = 25, CRITICAL = 40
    # ------------------------------------------------------------------
    def test_05_severity_component_exact_weights(self):
        """Severity component must match exact project weights: LOW=5, MED=15, HIGH=25, CRIT=40."""
        expected = {
            "LOW": 5.0,
            "MEDIUM": 15.0,
            "HIGH": 25.0,
            "CRITICAL": 40.0,
        }
        for sev, weight in expected.items():
            with self.subTest(severity=sev):
                res = calculate_risk_score(confidence=0.0, severity=sev, attack_type="Other")
                self.assertEqual(res.score_components.severity_component, weight)
                self.assertEqual(res.risk_score, weight)

    # ------------------------------------------------------------------
    # TEST 6: Attack Component Exact Values
    # DDoS = 10, Malware = 10, Brute Force = 8, Port Scan = 5, Other = 0
    # ------------------------------------------------------------------
    def test_06_attack_component_exact_weights(self):
        """Attack component must match exact project weights: DDoS/Malware=10, BF=8, PS=5, Other=0."""
        expected = [
            ("DDoS", 10.0),
            ("ddos", 10.0),
            ("Malware", 10.0),
            ("malware", 10.0),
            ("Brute Force", 8.0),
            ("brute force", 8.0),
            ("Port Scan", 5.0),
            ("port scan", 5.0),
            ("DNS Tunneling", 0.0),
            ("SQL Injection", 0.0),
            ("Unknown", 0.0),
        ]
        for attack, weight in expected:
            with self.subTest(attack_type=attack):
                res = calculate_risk_score(confidence=0.0, severity="LOW", attack_type=attack)
                self.assertEqual(res.score_components.attack_component, weight)
                # LOW severity = 5, conf = 0 -> total = 5 + weight
                self.assertEqual(res.risk_score, 5.0 + weight)

    # ------------------------------------------------------------------
    # TEST 7: Clamping to 0–100 Range
    # ------------------------------------------------------------------
    def test_07_score_clamping(self):
        """Risk score must never exceed 100 or fall below 0."""
        # Maximum possible valid score: conf 1.0 (50) + CRITICAL (40) + DDoS (10) = 100.0
        res_max = calculate_risk_score(confidence=1.0, severity="CRITICAL", attack_type="DDoS")
        self.assertEqual(res_max.risk_score, 100.0)

        # Theoretical overflow clamp test
        res_overflow = calculate_risk_score(confidence=1.2, severity="CRITICAL", attack_type="DDoS")
        self.assertEqual(res_overflow.risk_score, 100.0)

        # Minimum possible valid score: conf 0.0 (0) + LOW (5) + Other (0) = 5.0
        res_min = calculate_risk_score(confidence=0.0, severity="LOW", attack_type="Other")
        self.assertEqual(res_min.risk_score, 5.0)

    # ------------------------------------------------------------------
    # TEST 8: Risk Level Thresholds
    # 0–24.99 -> LOW, 25–49.99 -> MEDIUM, 50–74.99 -> HIGH, 75–100 -> CRITICAL
    # ------------------------------------------------------------------
    def test_08_risk_level_thresholds(self):
        """Verify strict risk level transitions at 25, 50, and 75."""
        # 1. LOW: 0 - 24.99
        # conf 0.20 (10) + LOW (5) + Port Scan (5) = 20.0
        res_low = calculate_risk_score(confidence=0.20, severity="LOW", attack_type="Port Scan")
        self.assertEqual(res_low.risk_score, 20.0)
        self.assertEqual(res_low.risk_level, "LOW")

        # 2. MEDIUM: 25 - 49.99
        # conf 0.40 (20) + LOW (5) + Other (0) = 25.0 (boundary check)
        res_med_boundary = calculate_risk_score(confidence=0.40, severity="LOW", attack_type="Other")
        self.assertEqual(res_med_boundary.risk_score, 25.0)
        self.assertEqual(res_med_boundary.risk_level, "MEDIUM")

        # 3. HIGH: 50 - 74.99
        # conf 0.70 (35) + MEDIUM (15) + Other (0) = 50.0 (boundary check)
        res_high_boundary = calculate_risk_score(confidence=0.70, severity="MEDIUM", attack_type="Other")
        self.assertEqual(res_high_boundary.risk_score, 50.0)
        self.assertEqual(res_high_boundary.risk_level, "HIGH")

        # 4. CRITICAL: 75 - 100
        # conf 0.80 (40) + HIGH (25) + DDoS (10) = 75.0 (boundary check)
        res_crit_boundary = calculate_risk_score(confidence=0.80, severity="HIGH", attack_type="DDoS")
        self.assertEqual(res_crit_boundary.risk_score, 75.0)
        self.assertEqual(res_crit_boundary.risk_level, "CRITICAL")

    # ------------------------------------------------------------------
    # TEST 9: Rounding & Unrounded Internal Precision
    # ------------------------------------------------------------------
    def test_09_rounding_precision(self):
        """Keep internal calculation unrounded; round final displayed score to 2 d.p."""
        raw_conf = 0.899999999
        # conf_comp = 0.899999999 * 50 = 44.99999995
        # sev_comp = 25 (HIGH)
        # att_comp = 8 (Brute Force)
        # raw_score = 44.99999995 + 25 + 8 = 77.99999995
        # final_score = round(77.99999995, 2) = 78.0
        res = calculate_risk_score(confidence=raw_conf, severity="HIGH", attack_type="Brute Force")

        self.assertEqual(res.risk_score, 78.0)
        self.assertEqual(res.risk_level, "CRITICAL")

    # ------------------------------------------------------------------
    # TEST 10: Score Components Breakdown Dictionary & Attributes
    # ------------------------------------------------------------------
    def test_10_score_components_structure(self):
        """Verify components can be accessed via keys, attributes, and serialized to dict."""
        res = calculate_risk_score(confidence=0.97, severity="CRITICAL", attack_type="DDoS")

        comp = res.score_components
        # Key access
        self.assertEqual(comp["confidence_component"], 48.5)
        self.assertEqual(comp["severity_component"], 40.0)
        self.assertEqual(comp["attack_component"], 10.0)
        # Attribute access
        self.assertEqual(comp.confidence_component, 48.5)
        self.assertEqual(comp.severity_component, 40.0)
        self.assertEqual(comp.attack_component, 10.0)
        # Friendly aliases
        self.assertEqual(comp.confidence, 48.5)
        self.assertEqual(comp.severity, 40.0)
        self.assertEqual(comp.attack, 10.0)
        # Dict inheritance
        self.assertIsInstance(comp, dict)

    # ------------------------------------------------------------------
    # TEST 11: Reproducibility & Determinism
    # ------------------------------------------------------------------
    def test_11_reproducibility(self):
        """Same input must always yield identical scores."""
        scores = [
            calculate_risk_score(confidence=0.92, severity="CRITICAL", attack_type="Malware").risk_score
            for _ in range(10)
        ]
        self.assertTrue(all(s == scores[0] for s in scores))

    # ------------------------------------------------------------------
    # TEST 12: Pipeline Integration with Milestone 4
    # ------------------------------------------------------------------
    def test_12_milestone_4_integration(self):
        """Milestone 5 must seamlessly consume NormalizedAlert and SeverityClassificationResult."""
        alert = make_test_alert(attack_type="Brute Force", confidence=0.85, severity="LOW")

        # Milestone 4 classifier
        classification = classify_severity(alert)
        self.assertEqual(classification.severity, "HIGH")

        # Milestone 5 scorer consumes M4 result
        risk = calculate_risk_score(alert, severity=classification)

        # Expected: conf 0.85 (42.5) + HIGH (25) + Brute Force (8) = 75.5
        self.assertEqual(risk.risk_score, 75.5)
        self.assertEqual(risk.risk_level, "CRITICAL")

    # ------------------------------------------------------------------
    # TEST 13: Human-Readable Explanation
    # ------------------------------------------------------------------
    def test_13_explanation_content(self):
        """Explanation must clearly detail the score, level, and component breakdown."""
        res = calculate_risk_score(confidence=0.75, severity="MEDIUM", attack_type="DNS Tunneling")

        self.assertIn("52.50", res.explanation)
        self.assertIn("HIGH", res.explanation)
        self.assertIn("confidence component", res.explanation)
        self.assertIn("severity component", res.explanation)
        self.assertIn("attack component", res.explanation)

    # ------------------------------------------------------------------
    # TEST 14: Polymorphic Inputs & Unpacking
    # ------------------------------------------------------------------
    def test_14_polymorphic_inputs_and_unpacking(self):
        """Supports dict inputs and tuple-style unpacking."""
        dict_alert = {
            "confidence": 0.60,
            "severity": "LOW",
            "attack_type": "Port Scan",
        }
        res = score_risk(dict_alert)

        score, level, explanation, comp = res
        # 0.60 * 50 = 30 + LOW (5) + Port Scan (5) = 40.0
        self.assertEqual(score, 40.0)
        self.assertEqual(level, "MEDIUM")
        self.assertIsInstance(explanation, str)
        self.assertIsInstance(comp, dict)


if __name__ == "__main__":
    print("=" * 70)
    print("  MILESTONE 5 — Explainable Risk Scorer Tests")
    print("=" * 70)
    suite = unittest.TestLoader().loadTestsFromTestCase(TestRiskScorer)
    runner = unittest.TextTestRunner(verbosity=2)
    result = runner.run(suite)
    print("\n" + "=" * 70)
    print(f"  Tests run    : {result.testsRun}")
    print(f"  Passed       : {result.testsRun - len(result.failures) - len(result.errors)}")
    print(f"  Failures     : {len(result.failures)}")
    print(f"  Errors       : {len(result.errors)}")
    print("=" * 70)
    sys.exit(0 if result.wasSuccessful() else 1)
