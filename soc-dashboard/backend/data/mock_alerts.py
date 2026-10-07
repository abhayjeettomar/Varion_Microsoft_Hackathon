"""
data/mock_alerts.py
-------------------
⚠️  IMPORTANT: This file contains MOCK (fake) test data ONLY.
    These are NOT real network alerts or real IP addresses.
    They are used exclusively for testing and development purposes.
    Do NOT use this data to represent real network traffic.

PURPOSE:
  - Test that the AlertCreate schema validates correctly.
  - Simulate realistic alerts from different attack categories.
  - Use with the /api/v1/alerts/ingest endpoint for manual testing.

HOW TO USE:
  Run this file directly:
      cd backend
      python data/mock_alerts.py

  It will print each mock alert as JSON and show any validation errors.
"""

import json
from datetime import datetime, timezone
from enum import Enum
from typing import Optional
import ipaddress

from pydantic import BaseModel, Field, field_validator, ValidationError


# ---------------------------------------------------------------------------
# Inline schema definitions — mirrors models/alert.py
# This lets us run validation WITHOUT needing SQLAlchemy or PostgreSQL.
# ---------------------------------------------------------------------------

class SeverityLevel(str, Enum):
    LOW      = "LOW"
    MEDIUM   = "MEDIUM"
    HIGH     = "HIGH"
    CRITICAL = "CRITICAL"

class AlertStatus(str, Enum):
    NEW           = "NEW"
    ACKNOWLEDGED  = "ACKNOWLEDGED"
    INVESTIGATING = "INVESTIGATING"
    RESOLVED      = "RESOLVED"

class Protocol(str, Enum):
    TCP   = "TCP"
    UDP   = "UDP"
    ICMP  = "ICMP"
    HTTP  = "HTTP"
    HTTPS = "HTTPS"
    DNS   = "DNS"
    OTHER = "OTHER"

class AlertCreate(BaseModel):
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    source_ip: str = Field(...)
    destination_ip: str = Field(...)
    source_port: Optional[int] = Field(None, ge=0, le=65535)
    destination_port: Optional[int] = Field(None, ge=0, le=65535)
    protocol: Protocol = Field(...)
    attack_type: str = Field(..., min_length=2, max_length=100)
    confidence: float = Field(..., ge=0.0, le=1.0)
    severity: SeverityLevel = Field(...)
    description: str = Field(..., min_length=10, max_length=1000)

    @field_validator("source_ip", "destination_ip")
    @classmethod
    def validate_ip_format(cls, v: str) -> str:
        try:
            ipaddress.ip_address(v)
        except ValueError:
            raise ValueError(f"'{v}' is not a valid IP address.")
        return v

    @field_validator("attack_type")
    @classmethod
    def normalize_attack_type(cls, v: str) -> str:
        return v.strip().title()


# ---------------------------------------------------------------------------
# MOCK ALERT DATA — 5 realistic but entirely fictional test alerts
# ---------------------------------------------------------------------------

MOCK_ALERTS_RAW = [
    # ------------------------------------------------------------------
    # Alert 1: DDoS Attack — CRITICAL severity, high confidence, UDP
    # ------------------------------------------------------------------
    {
        "timestamp": "2024-11-15T08:32:10Z",
        "source_ip": "198.51.100.23",        # TEST-NET-3 (RFC 5737, not real)
        "destination_ip": "192.0.2.10",       # TEST-NET-1 (RFC 5737, not real)
        "source_port": 53201,
        "destination_port": 80,
        "protocol": "UDP",
        "attack_type": "DDoS",
        "confidence": 0.97,
        "severity": "CRITICAL",
        "description": (
            "[MOCK] Distributed Denial of Service attack detected. "
            "Extremely high UDP packet rate (850,000 pps) from 198.51.100.23 "
            "targeting web server on port 80. Bandwidth consumption exceeds 9 Gbps."
        ),
    },

    # ------------------------------------------------------------------
    # Alert 2: Port Scan — LOW severity, medium confidence, TCP
    # ------------------------------------------------------------------
    {
        "timestamp": "2024-11-15T09:10:45Z",
        "source_ip": "203.0.113.77",          # TEST-NET-3 (RFC 5737, not real)
        "destination_ip": "192.0.2.55",        # TEST-NET-1 (RFC 5737, not real)
        "source_port": 61000,
        "destination_port": 22,
        "protocol": "TCP",
        "attack_type": "Port Scan",
        "confidence": 0.61,
        "severity": "LOW",
        "description": (
            "[MOCK] Sequential port scanning activity detected from 203.0.113.77. "
            "Source scanned 1,024 ports in under 30 seconds using SYN packets. "
            "Possible reconnaissance prior to targeted attack."
        ),
    },

    # ------------------------------------------------------------------
    # Alert 3: Brute Force — HIGH severity, high confidence, TCP
    # ------------------------------------------------------------------
    {
        "timestamp": "2024-11-15T11:47:22Z",
        "source_ip": "198.51.100.102",         # TEST-NET-3 (RFC 5737, not real)
        "destination_ip": "192.0.2.200",        # TEST-NET-1 (RFC 5737, not real)
        "source_port": 49152,
        "destination_port": 22,
        "protocol": "TCP",
        "attack_type": "Brute Force",
        "confidence": 0.89,
        "severity": "HIGH",
        "description": (
            "[MOCK] SSH brute-force attack detected. "
            "Over 3,200 failed login attempts recorded from 198.51.100.102 "
            "against SSH service on port 22 within a 10-minute window. "
            "Credential stuffing pattern identified."
        ),
    },

    # ------------------------------------------------------------------
    # Alert 4: Malware C2 Beacon — CRITICAL severity, very high confidence, HTTPS
    # ------------------------------------------------------------------
    {
        "timestamp": "2024-11-15T14:05:59Z",
        "source_ip": "192.0.2.88",             # TEST-NET-1 (RFC 5737, not real — internal)
        "destination_ip": "203.0.113.200",      # TEST-NET-3 (RFC 5737, not real — external C2)
        "source_port": 51234,
        "destination_port": 443,
        "protocol": "HTTPS",
        "attack_type": "Malware",
        "confidence": 0.94,
        "severity": "CRITICAL",
        "description": (
            "[MOCK] Suspected malware command-and-control (C2) beaconing detected. "
            "Internal host 192.0.2.88 is sending periodic HTTPS requests to known "
            "suspicious external IP 203.0.113.200 every 60 seconds. "
            "Consistent with Trojan callback behaviour."
        ),
    },

    # ------------------------------------------------------------------
    # Alert 5: DNS Tunneling — MEDIUM severity, moderate confidence, DNS/UDP
    # ------------------------------------------------------------------
    {
        "timestamp": "2024-11-15T16:33:00Z",
        "source_ip": "192.0.2.45",             # TEST-NET-1 (RFC 5737, not real — internal)
        "destination_ip": "198.51.100.1",       # TEST-NET-3 (RFC 5737, not real — DNS server)
        "source_port": None,                    # ICMP/DNS often has no source port
        "destination_port": 53,
        "protocol": "DNS",
        "attack_type": "DNS Tunneling",
        "confidence": 0.73,
        "severity": "MEDIUM",
        "description": (
            "[MOCK] DNS tunneling activity suspected. "
            "Unusually large DNS TXT query responses detected from internal host 192.0.2.45 "
            "to external resolver 198.51.100.1. Data exfiltration via DNS protocol is suspected. "
            "Average query payload size: 480 bytes (normal is < 60 bytes)."
        ),
    },
]


# ---------------------------------------------------------------------------
# VALIDATION & DISPLAY
# ---------------------------------------------------------------------------

def validate_and_display(raw_alerts: list[dict]) -> list[AlertCreate]:
    """
    Validate each raw dict against the AlertCreate Pydantic schema.
    Prints success/failure for each alert and returns only the valid ones.
    """
    valid_alerts = []
    print("=" * 70)
    print("  MOCK ALERT VALIDATION -- Milestone 2 Test")
    print("  WARNING: All IPs and data below are FICTIONAL test data only.")
    print("=" * 70)

    for idx, raw in enumerate(raw_alerts, start=1):
        print(f"\n[Alert {idx}] Validating: attack_type='{raw.get('attack_type')}'")
        try:
            alert = AlertCreate(**raw)
            valid_alerts.append(alert)
            print(f"  [OK] VALID")
            print(f"  +-- Protocol  : {alert.protocol.value}")
            print(f"  +-- Severity  : {alert.severity.value}")
            print(f"  +-- Confidence: {alert.confidence}")
            print(f"  +-- Source IP : {alert.source_ip}")
            print(f"  +-- Dest IP   : {alert.destination_ip}")
        except ValidationError as e:
            print(f"  [FAIL] INVALID -- Validation errors:")
            for err in e.errors():
                print(f"     Field: {err['loc']} | Error: {err['msg']}")

    print("\n" + "=" * 70)
    print(f"  Result: {len(valid_alerts)}/{len(raw_alerts)} alerts passed validation.")
    print("=" * 70)
    return valid_alerts


def demonstrate_invalid_alert():
    """
    Deliberately test with an INVALID alert to show how validation catches errors.
    """
    print("\n\n" + "=" * 70)
    print("  INVALID ALERT TEST -- Expect validation errors below")
    print("=" * 70)

    invalid_raw = {
        "source_ip": "999.999.999.999",   # [BAD] Not a valid IP address
        "destination_ip": "192.0.2.10",
        "source_port": 99999,              # [BAD] Port out of range (max 65535)
        "destination_port": 80,
        "protocol": "FTTP",               # [BAD] Not a valid Protocol enum value
        "attack_type": "X",               # [BAD] Too short (min_length=2)
        "confidence": 1.5,                # [BAD] Exceeds maximum of 1.0
        "severity": "EXTREME",            # [BAD] Not a valid SeverityLevel
        "description": "Too short",       # [BAD] Less than 10 characters
    }

    try:
        bad_alert = AlertCreate(**invalid_raw)
        print("  [WARN] No errors -- this should not happen!")
    except ValidationError as e:
        print(f"\n  [CAUGHT] {e.error_count()} validation error(s):\n")
        for err in e.errors():
            field = " > ".join(str(f) for f in err["loc"])
            print(f"  * Field '{field}': {err['msg']}")


def print_example_json():
    """Print a single alert as formatted JSON for reference."""
    print("\n\n" + "=" * 70)
    print("  EXAMPLE ALERT JSON (for use with POST /api/v1/alerts/ingest)")
    print("=" * 70)
    example = {
        "source_ip": "203.0.113.45",
        "destination_ip": "192.0.2.5",
        "source_port": 54321,
        "destination_port": 443,
        "protocol": "TCP",
        "attack_type": "Brute Force",
        "confidence": 0.87,
        "severity": "HIGH",
        "description": (
            "[MOCK] Repeated failed SSH login attempts detected from "
            "external test IP 203.0.113.45 targeting internal test server."
        ),
    }
    print(json.dumps(example, indent=2))


# ---------------------------------------------------------------------------
# MAIN — run this file directly to see validation results
# ---------------------------------------------------------------------------

if __name__ == "__main__":
    # 1. Validate all 5 mock alerts
    valid = validate_and_display(MOCK_ALERTS_RAW)

    # 2. Demonstrate what happens with an invalid alert
    demonstrate_invalid_alert()

    # 3. Print the example JSON
    print_example_json()
