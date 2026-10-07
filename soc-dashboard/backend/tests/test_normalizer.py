"""
tests/test_normalizer.py
------------------------
Milestone 3 — Normalizer Tests

This is a standalone test script. It uses Python's built-in `unittest`
framework so it runs with NO extra packages beyond pydantic.

Run from the backend directory:
    .\\venv\\Scripts\\python tests/test_normalizer.py

Each test method starts with "test_" and covers one specific scenario.
At the end, a summary shows how many passed and failed.

TEST CASES
----------
A. Normal valid TCP alert        → happy path, no transformation needed
B. Mixed-case / whitespace input → attack_type and protocol canonical form
C. Missing optional ports        → None preserved, not filled in
D. Confidence precision          → float rounded to 4 d.p.
E. Invalid alert rejected        → Pydantic ValidationError, normalizer never called
F. IPv6 addresses                → canonical compressed form applied
G. Non-UTC aware timestamp       → converted to UTC, time value preserved
H. Naive timestamp               → UTC tzinfo attached, time value preserved
"""

import sys
import os
import unittest
from datetime import datetime, timezone, timedelta

# ---------------------------------------------------------------------------
# Make sure Python can find the backend modules (models, services, etc.)
# when this file is run from any directory.
# ---------------------------------------------------------------------------
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from pydantic import ValidationError
from models.alert import AlertCreate, SeverityLevel, Protocol
from services.alert_normalizer import normalize_alert, NormalizedAlert


# ---------------------------------------------------------------------------
# HELPER — build a minimal valid AlertCreate without touching the DB
# ---------------------------------------------------------------------------

def make_alert(**overrides) -> AlertCreate:
    """
    Return a valid AlertCreate with sensible defaults.
    Pass keyword arguments to override any specific field.
    """
    defaults = {
        "source_ip":        "198.51.100.10",
        "destination_ip":   "192.0.2.20",
        "source_port":      45678,
        "destination_port": 80,
        "protocol":         Protocol.TCP,
        "attack_type":      "Brute Force",
        "confidence":       0.85,
        "severity":         SeverityLevel.HIGH,
        "description":      "Repeated failed login attempts detected from external host.",
    }
    defaults.update(overrides)
    return AlertCreate(**defaults)


# ---------------------------------------------------------------------------
# TEST CASES
# ---------------------------------------------------------------------------

class TestAlertNormalizer(unittest.TestCase):

    # ------------------------------------------------------------------
    # TEST A — Normal valid TCP alert (happy path)
    # ------------------------------------------------------------------
    def test_a_normal_valid_tcp_alert(self):
        """
        A clean, well-formed alert should pass through normalization
        with all values preserved in their canonical form.
        """
        alert = make_alert()
        result = normalize_alert(alert)

        self.assertIsInstance(result, NormalizedAlert)
        self.assertEqual(result.source_ip,        "198.51.100.10")
        self.assertEqual(result.destination_ip,   "192.0.2.20")
        self.assertEqual(result.source_port,      45678)
        self.assertEqual(result.destination_port, 80)
        self.assertEqual(result.protocol,         "TCP")
        self.assertEqual(result.attack_type,      "Brute Force")
        self.assertAlmostEqual(result.confidence, 0.85, places=4)
        self.assertEqual(result.severity,         "HIGH")
        self.assertEqual(result.status,           "NEW")
        self.assertIsNotNone(result.alert_id)
        # Timestamp must be UTC-aware
        self.assertIsNotNone(result.timestamp.tzinfo)
        print_result("A", "Normal valid TCP alert", alert, result)

    # ------------------------------------------------------------------
    # TEST B — Mixed-case attack_type (whitespace + casing)
    # ------------------------------------------------------------------
    def test_b_attack_type_normalisation(self):
        """
        attack_type with extra whitespace or inconsistent casing
        must be returned in consistent Title Case with no surrounding spaces.

        Note: The AlertCreate validator already applies .strip().title()
        so by the time the alert reaches the normaliser it is already
        clean. This test verifies the end-to-end guarantee holds.
        """
        # AlertCreate validator strips and title-cases, so " ddos attack "
        # becomes "Ddos Attack" after validation (Python title() behaviour).
        alert = make_alert(attack_type="  port scan  ")
        result = normalize_alert(alert)

        # Must be stripped and Title-cased
        self.assertEqual(result.attack_type, "Port Scan")
        self.assertFalse(result.attack_type.startswith(" "))
        self.assertFalse(result.attack_type.endswith(" "))
        print_result("B", "Mixed-case / whitespace attack_type", alert, result)

    # ------------------------------------------------------------------
    # TEST C — Missing optional ports (None preserved)
    # ------------------------------------------------------------------
    def test_c_missing_ports_preserved_as_none(self):
        """
        source_port and destination_port are optional.
        When they are not provided (e.g. for ICMP traffic),
        they must remain None after normalisation.
        The normaliser must NOT invent port numbers.
        """
        alert = make_alert(
            protocol         = Protocol.ICMP,
            source_port      = None,
            destination_port = None,
        )
        result = normalize_alert(alert)

        self.assertIsNone(result.source_port,      "source_port must remain None")
        self.assertIsNone(result.destination_port, "destination_port must remain None")
        print_result("C", "Missing optional ports", alert, result)

    # ------------------------------------------------------------------
    # TEST D — Confidence precision (float rounding)
    # ------------------------------------------------------------------
    def test_d_confidence_rounded_to_4_decimal_places(self):
        """
        Confidence values with many decimal places are rounded to 4 d.p.
        The ROUNDED value must still be between 0 and 1.
        The original meaning (approximately 0.9) must be preserved.
        """
        alert = make_alert(confidence=0.899999999)   # floating-point noise
        result = normalize_alert(alert)

        # After rounding to 4 d.p., 0.899999999 → 0.9000
        self.assertEqual(result.confidence, 0.9)
        self.assertGreaterEqual(result.confidence, 0.0)
        self.assertLessEqual(result.confidence, 1.0)
        print_result("D", "Confidence precision rounding", alert, result)

    # ------------------------------------------------------------------
    # TEST E — Invalid alert is rejected BEFORE normalisation
    # ------------------------------------------------------------------
    def test_e_invalid_alert_rejected_by_validation(self):
        """
        An alert with an invalid IP address must be rejected by the
        Pydantic validation layer (Milestone 2) BEFORE the normaliser
        is ever called.

        The normaliser must never receive invalid data.
        """
        with self.assertRaises(ValidationError) as ctx:
            bad_alert = AlertCreate(
                source_ip        = "999.999.999.999",  # invalid IP
                destination_ip   = "192.0.2.20",
                source_port      = 80,
                destination_port = 443,
                protocol         = Protocol.TCP,
                attack_type      = "Brute Force",
                confidence       = 0.85,
                severity         = SeverityLevel.HIGH,
                description      = "This alert has an invalid source IP and must be rejected.",
            )
            # If we somehow reach this line, the normaliser MUST NOT be called
            normalize_alert(bad_alert)  # pragma: no cover

        errors = ctx.exception.errors()
        fields = [e["loc"][0] for e in errors]
        self.assertIn("source_ip", fields)
        print(f"\n  [TEST E] Invalid alert rejected by validation layer")
        print(f"           Caught {len(errors)} error(s): {fields}")

    # ------------------------------------------------------------------
    # TEST F — IPv6 address canonicalisation
    # ------------------------------------------------------------------
    def test_f_ipv6_canonical_form(self):
        """
        Long-form IPv6 addresses must be compressed to canonical short form.
        e.g. "0:0:0:0:0:0:0:1" → "::1"
        This is handled by Python's ipaddress stdlib.
        """
        alert = make_alert(
            source_ip      = "0:0:0:0:0:0:0:1",    # long-form loopback
            destination_ip = "2001:0db8:0000:0000:0000:0000:0000:0001",  # long-form
        )
        result = normalize_alert(alert)

        self.assertEqual(result.source_ip,      "::1")
        self.assertEqual(result.destination_ip, "2001:db8::1")
        print_result("F", "IPv6 canonical form", alert, result)

    # ------------------------------------------------------------------
    # TEST G — Non-UTC aware timestamp is converted to UTC
    # ------------------------------------------------------------------
    def test_g_non_utc_timestamp_converted_to_utc(self):
        """
        A timezone-aware timestamp with a non-UTC offset (e.g. IST = UTC+5:30)
        must be converted to UTC. The absolute point in time must not change.
        """
        ist = timezone(timedelta(hours=5, minutes=30))
        ts_ist = datetime(2024, 11, 15, 14, 0, 0, tzinfo=ist)   # 14:00 IST
        expected_utc = datetime(2024, 11, 15, 8, 30, 0, tzinfo=timezone.utc)  # 08:30 UTC

        alert = make_alert(timestamp=ts_ist)
        result = normalize_alert(alert)

        self.assertEqual(result.timestamp.tzinfo, timezone.utc)
        self.assertEqual(result.timestamp, expected_utc)
        print_result("G", "Non-UTC timestamp converted to UTC", alert, result)

    # ------------------------------------------------------------------
    # TEST H — Naive timestamp gets UTC tzinfo attached
    # ------------------------------------------------------------------
    def test_h_naive_timestamp_gets_utc_attached(self):
        """
        A naive datetime (no timezone info) is assumed to be UTC
        and gets tzinfo=UTC attached. The time value must not change.
        """
        naive_ts = datetime(2024, 11, 15, 9, 0, 0)  # no tzinfo
        alert = make_alert(timestamp=naive_ts)
        result = normalize_alert(alert)

        self.assertIsNotNone(result.timestamp.tzinfo)
        self.assertEqual(result.timestamp.tzinfo, timezone.utc)
        # Time value preserved
        self.assertEqual(result.timestamp.hour,   9)
        self.assertEqual(result.timestamp.minute, 0)
        print_result("H", "Naive timestamp gets UTC attached", alert, result)


# ---------------------------------------------------------------------------
# PRETTY-PRINT HELPER — shows before/after for each test
# ---------------------------------------------------------------------------

def print_result(label: str, title: str, before: AlertCreate, after: NormalizedAlert):
    """Print a compact before/after comparison for a test case."""
    print(f"\n  [TEST {label}] {title}")
    print(f"    Source IP   : {before.source_ip!r:30s} -> {after.source_ip!r}")
    print(f"    Dest IP     : {before.destination_ip!r:30s} -> {after.destination_ip!r}")
    print(f"    Protocol    : {before.protocol.value!r:30s} -> {after.protocol!r}")
    print(f"    Attack Type : {before.attack_type!r:30s} -> {after.attack_type!r}")
    print(f"    Confidence  : {before.confidence!r:30s} -> {after.confidence!r}")
    print(f"    Severity    : {before.severity.value!r:30s} -> {after.severity!r}  [UNCHANGED]")
    print(f"    Src Port    : {str(before.source_port):30s} -> {after.source_port}")
    print(f"    Dst Port    : {str(before.destination_port):30s} -> {after.destination_port}")
    print(f"    Status      : (auto)                          -> {after.status!r}")
    print(f"    Timestamp   : {str(before.timestamp)[:30]:30s} -> {after.timestamp}")


# ---------------------------------------------------------------------------
# ENTRY POINT
# ---------------------------------------------------------------------------

if __name__ == "__main__":
    print("=" * 70)
    print("  MILESTONE 3 — Normalizer Tests")
    print("=" * 70)
    # verbosity=2 prints each test method name and PASS/FAIL
    runner = unittest.TextTestRunner(verbosity=2, stream=sys.stdout)
    loader = unittest.TestLoader()
    suite  = loader.loadTestsFromTestCase(TestAlertNormalizer)
    result = runner.run(suite)
    print("=" * 70)
    print(f"  Tests run    : {result.testsRun}")
    print(f"  Passed       : {result.testsRun - len(result.failures) - len(result.errors)}")
    print(f"  Failures     : {len(result.failures)}")
    print(f"  Errors       : {len(result.errors)}")
    print("=" * 70)
    sys.exit(0 if result.wasSuccessful() else 1)
