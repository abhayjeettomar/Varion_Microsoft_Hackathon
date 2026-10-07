"""
services/alert_normalizer.py
-----------------------------
Milestone 3 — Alert Normalization Service

WHY NORMALIZATION IS NEEDED
----------------------------
Alerts arrive from an external ML/NIDS detection component. That component may:
  - Send IPv6 addresses in different but equivalent text forms
    (e.g. "::1" vs "0:0:0:0:0:0:0:1")
  - Round floating-point confidence values with varying precision
    (e.g. 0.900000001 vs 0.9)
  - Send timestamps that are technically UTC but lack timezone info

If the SOC stores these inconsistencies as-is, two identical alerts could
look different in the database, breaking future correlation and deduplication.

Normalization ensures that semantically identical data is always stored and
compared in the same canonical form.

WHAT THIS MODULE DOES
----------------------
  - Canonicalises IP addresses (IPv4 and IPv6) using Python's ipaddress stdlib.
  - Strips protocol, severity, and status values to their canonical UPPERCASE
    enum string (they are already validated by Milestone 2 enums, but .value
    makes the string form explicit and consistent).
  - Applies Title Case to attack_type (already done in AlertCreate validator,
    kept here for defensive completeness so the service is self-contained).
  - Rounds confidence to 4 decimal places for consistent float representation.
  - Ensures the timestamp carries explicit UTC timezone info.
  - Returns a plain dataclass (NormalizedAlert) — not a database model, not an
    HTTP schema. It is a pure Python object that the ingestion layer can read
    and pass on to future pipeline stages.

WHAT THIS MODULE DELIBERATELY DOES NOT DO
-------------------------------------------
  - Does NOT change severity (LOW stays LOW, CRITICAL stays CRITICAL).
  - Does NOT invent or modify a risk score.
  - Does NOT classify or re-classify the attack type.
  - Does NOT create an incident.
  - Does NOT assign a new alert_id or change the existing one.
  - Does NOT alter ports — if a port is None, it stays None.
  - Does NOT alter the description text.
  - Does NOT bypass or re-run Pydantic validation.
    Normalization only runs AFTER Milestone 2 validation has already passed.
"""

import ipaddress
import uuid
from dataclasses import dataclass
from datetime import datetime, timezone
from typing import Optional

from models.alert import AlertCreate


# ---------------------------------------------------------------------------
# OUTPUT DATA STRUCTURE
# ---------------------------------------------------------------------------

@dataclass
class NormalizedAlert:
    """
    A plain Python dataclass representing a fully-normalised alert.

    Think of this as the "cleaned photocopy" of the original alert:
      - Same information, guaranteed consistent formatting.
      - Ready for the next pipeline stage (Milestone 4: Severity Classification).

    It is NOT a database model and NOT a Pydantic schema — it is intentionally
    a lightweight, framework-agnostic object so normalisation logic can be
    tested without importing FastAPI or SQLAlchemy.
    """

    # --- Identity ---
    alert_id:         uuid.UUID        # Preserved as-is from caller; a new UUID
                                        # is assigned here only if none was supplied.
    timestamp:        datetime          # Always UTC-aware after normalisation.

    # --- Network fields (normalised) ---
    source_ip:        str               # Canonical IP string (stdlib ipaddress).
    destination_ip:   str               # Canonical IP string (stdlib ipaddress).
    source_port:      Optional[int]     # Preserved as-is; None stays None.
    destination_port: Optional[int]     # Preserved as-is; None stays None.
    protocol:         str               # UPPERCASE canonical enum value.

    # --- Alert classification (preserved, never modified) ---
    attack_type:      str               # Title-cased, whitespace-stripped.
    confidence:       float             # Rounded to 4 d.p.; value unchanged.
    severity:         str               # UPPERCASE; value unchanged.
    description:      str               # Preserved verbatim.
    status:           str               # UPPERCASE; value unchanged.


# ---------------------------------------------------------------------------
# NORMALIZER FUNCTION
# ---------------------------------------------------------------------------

def normalize_alert(
    validated: AlertCreate,
    alert_id: Optional[uuid.UUID] = None,
) -> NormalizedAlert:
    """
    Normalise a validated AlertCreate into a NormalizedAlert.

    This function is:
      - PURE: given the same input it always produces the same output.
      - SAFE: it never raises an exception for data that passed M2 validation.
      - TRANSPARENT: every transformation is documented in-line.

    Parameters
    ----------
    validated : AlertCreate
        A Pydantic model that has ALREADY been validated by Milestone 2.
        Do not call this function with raw dicts or unvalidated data.

    alert_id : uuid.UUID | None
        Optional UUID to assign to the normalised alert.
        Pass the UUID generated by the ingestion layer so the normalised object
        refers to the same record.  If omitted, a new UUID is generated here.

    Returns
    -------
    NormalizedAlert
        A dataclass with all fields in canonical form.
    """

    # ------------------------------------------------------------------
    # 1. ALERT ID
    # Use the supplied ID if provided; otherwise create one.
    # This preserves the ID generated by the DB layer when available.
    # ------------------------------------------------------------------
    final_id = alert_id if alert_id is not None else uuid.uuid4()

    # ------------------------------------------------------------------
    # 2. TIMESTAMP → ensure UTC timezone awareness
    #
    # Python datetime objects can be "naive" (no timezone info) or
    # "aware" (with timezone info). We store only UTC-aware datetimes.
    #
    # Case A: timestamp already has timezone info → convert to UTC.
    # Case B: timestamp is naive → assume it is UTC and attach timezone.
    #
    # We do NOT change the actual time value, only its representation.
    # ------------------------------------------------------------------
    ts = validated.timestamp
    if ts.tzinfo is None:
        # Naive datetime: treat as UTC
        ts = ts.replace(tzinfo=timezone.utc)
    else:
        # Aware datetime: convert to UTC (handles e.g. +05:30 offsets)
        ts = ts.astimezone(timezone.utc)

    # ------------------------------------------------------------------
    # 3. IP ADDRESSES → canonical string form via stdlib ipaddress
    #
    # ipaddress.ip_address(v) parses the IP and str() on it returns
    # the canonical representation:
    #   IPv4: "192.168.001.001" → "192.168.1.1"   (removes leading zeros)
    #   IPv6: "0:0:0:0:0:0:0:1" → "::1"           (applies :: compression)
    #
    # M2 validation already confirmed these are valid IPs, so no
    # ValueError is possible here.
    # ------------------------------------------------------------------
    src_ip  = str(ipaddress.ip_address(validated.source_ip))
    dest_ip = str(ipaddress.ip_address(validated.destination_ip))

    # ------------------------------------------------------------------
    # 4. PROTOCOL → canonical UPPERCASE string
    #
    # The Protocol enum already enforces valid values; .value gives the
    # clean uppercase string ("TCP", "UDP", etc.) without the enum wrapper.
    # ------------------------------------------------------------------
    protocol = validated.protocol.value.upper()

    # ------------------------------------------------------------------
    # 5. ATTACK TYPE → Title Case, stripped of surrounding whitespace
    #
    # M2's AlertCreate.normalize_attack_type validator already does this,
    # but we apply it again defensively so the normaliser is self-contained
    # and correct even if called from a non-FastAPI code path.
    # ------------------------------------------------------------------
    attack_type = validated.attack_type.strip().title()

    # ------------------------------------------------------------------
    # 6. CONFIDENCE → round to 4 decimal places
    #
    # Floating-point arithmetic can produce values like 0.8999999999999999
    # instead of 0.9 due to IEEE 754 representation.
    # Rounding to 4 d.p. (e.g. 0.9000) makes storage and comparison
    # deterministic without losing meaningful precision.
    #
    # The VALUE is NOT changed — 0.87 stays 0.87.
    # ------------------------------------------------------------------
    confidence = round(float(validated.confidence), 4)

    # ------------------------------------------------------------------
    # 7. SEVERITY → canonical UPPERCASE string
    #
    # The SeverityLevel enum already enforces LOW/MEDIUM/HIGH/CRITICAL.
    # We extract the string value without changing it.
    #
    # IMPORTANT: We do NOT reassign severity. LOW stays LOW.
    # ------------------------------------------------------------------
    severity = validated.severity.value.upper()

    # ------------------------------------------------------------------
    # 8. STATUS → hardcoded "NEW" for freshly ingested alerts
    #
    # Newly ingested alerts always enter the SOC as "NEW".
    # The AlertCreate schema has no status field (it is auto-assigned),
    # so we set it here as the canonical starting point.
    # ------------------------------------------------------------------
    status = "NEW"

    # ------------------------------------------------------------------
    # 9. PORTS → preserved exactly, None stays None
    # ------------------------------------------------------------------
    source_port      = validated.source_port       # int or None
    destination_port = validated.destination_port  # int or None

    # ------------------------------------------------------------------
    # 10. DESCRIPTION → preserved verbatim, no transformation
    # ------------------------------------------------------------------
    description = validated.description

    return NormalizedAlert(
        alert_id         = final_id,
        timestamp        = ts,
        source_ip        = src_ip,
        destination_ip   = dest_ip,
        source_port      = source_port,
        destination_port = destination_port,
        protocol         = protocol,
        attack_type      = attack_type,
        confidence       = confidence,
        severity         = severity,
        description      = description,
        status           = status,
    )
