"""
Zeek SSL/TLS Log Parser & Behavioral Feature Extractor (Layer 1)
================================================================
Parses Zeek `ssl.log` JSON lines, routes malformed records to Dead-Letter Queue,
and extracts behavioral metrics without leaking raw SNI domains or certificate subjects into ML.
"""

import os
import json
import math
from collections import Counter
from datetime import datetime, timezone
from typing import Dict, Any, List, Optional, Tuple

from src.layer1_telemetry.contracts.canonical_flow import SSLInvestigationContext

REQUIRED_ZEEK_SSL_KEYS = {
    "ts", "uid", "id.orig_h", "id.orig_p", "id.resp_h", "id.resp_p"
}


def calculate_shannon_entropy(text: str) -> float:
    """Calculates Shannon entropy of characters in string: H(X) = -sum(p * log2(p))."""
    if not text:
        return 0.0
    length = len(text)
    counts = Counter(text)
    entropy = 0.0
    for count in counts.values():
        p = count / length
        entropy -= p * math.log2(p)
    return round(entropy, 4)


def standardize_tls_version(ver: str) -> str:
    if not ver:
        return "none"
    v = ver.upper()
    if "TLSV13" in v or "TLSV1.3" in v:
        return "TLSv13"
    if "TLSV12" in v or "TLSV1.2" in v:
        return "TLSv12"
    if "TLSV11" in v or "TLSV1.1" in v:
        return "TLSv11"
    if "TLSV10" in v or "TLSV1.0" in v:
        return "TLSv10"
    if "SSL" in v:
        return "SSLv3"
    return "unknown"


def standardize_validation_status(status: str) -> str:
    if not status:
        return "none"
    s = status.lower()
    if "ok" in s or "valid" in s:
        return "ok"
    if "self" in s:
        return "self_signed"
    if "expired" in s:
        return "expired"
    if "unable" in s:
        return "unable_to_verify"
    return "other_error"


class ZeekSslParser:
    """
    Parses Zeek `ssl.log` JSON records with Dead-Letter Queue error routing.
    """
    def __init__(self, dlq_path: str = "data/dlq/ssl_dlq.jsonl"):
        self.dlq_path = dlq_path
        self.parsed_count = 0
        self.rejected_count = 0

    def _write_dlq(self, raw_line: str, line_no: int, reason: str, source_file: str) -> None:
        os.makedirs(os.path.dirname(self.dlq_path), exist_ok=True)
        entry = {
            "rejected_at": datetime.now(timezone.utc).isoformat(),
            "source_file": source_file,
            "line_number": line_no,
            "reason": reason,
            "raw_payload": raw_line.strip()
        }
        with open(self.dlq_path, "a", encoding="utf-8") as f:
            f.write(json.dumps(entry) + "\n")
        self.rejected_count += 1

    def parse_line(
        self,
        raw_line: str,
        line_no: int = 1,
        source_file: str = "ssl.log"
    ) -> Optional[Dict[str, Any]]:
        stripped = raw_line.strip()
        if not stripped or stripped.startswith("#"):
            return None

        try:
            record = json.loads(stripped)
        except json.JSONDecodeError as exc:
            self._write_dlq(raw_line, line_no, f"Invalid JSON: {exc}", source_file)
            return None

        if not isinstance(record, dict):
            self._write_dlq(raw_line, line_no, "JSON root is not an object", source_file)
            return None

        missing = REQUIRED_ZEEK_SSL_KEYS - set(record.keys())
        if missing:
            self._write_dlq(
                raw_line, line_no, f"Missing mandatory Zeek SSL keys: {sorted(missing)}", source_file
            )
            return None

        record["_raw_ref"] = f"{source_file}:line_{line_no}"
        self.parsed_count += 1
        return record

    def parse_file(self, filepath: str) -> List[Dict[str, Any]]:
        if not os.path.exists(filepath):
            raise FileNotFoundError(f"Zeek SSL log not found: {filepath}")

        records: List[Dict[str, Any]] = []
        with open(filepath, "r", encoding="utf-8") as f:
            for idx, line in enumerate(f, start=1):
                parsed = self.parse_line(line, line_no=idx, source_file=filepath)
                if parsed is not None:
                    records.append(parsed)
        return records

    @staticmethod
    def extract_features(
        record: Dict[str, Any]
    ) -> Tuple[SSLInvestigationContext, Dict[str, float], Dict[str, str]]:
        """
        Splits parsed SSL record into:
        1. SSLInvestigationContext (SNI, cipher string, cert status - NO ML exposure)
        2. Numerical ML behavioral features (established, resumed, SNI length, SNI entropy)
        3. Categorical ML behavioral features (TLS version, validation status)
        """
        raw_version = str(record.get("version", "") or "")
        raw_cipher = str(record.get("cipher", "") or "")
        raw_sni = str(record.get("server_name", "") or "").strip()
        established = bool(record.get("established", False))
        resumed = bool(record.get("resumed", False))
        raw_val_status = str(record.get("validation_status", "") or "")

        # Investigation Context
        context = SSLInvestigationContext(
            version=raw_version,
            cipher=raw_cipher,
            server_name=raw_sni,
            established=established,
            resumed=resumed,
            validation_status=raw_val_status
        )

        # Behavioral Features
        sni_len = len(raw_sni)
        sni_entropy = calculate_shannon_entropy(raw_sni)
        std_version = standardize_tls_version(raw_version)
        std_val = standardize_validation_status(raw_val_status)

        numerical_features = {
            "ssl_established": 1.0 if established else 0.0,
            "ssl_resumed": 1.0 if resumed else 0.0,
            "ssl_sni_len": float(sni_len),
            "ssl_sni_entropy": float(sni_entropy)
        }

        categorical_features = {
            "ssl_version": std_version,
            "ssl_cipher": raw_cipher if raw_cipher else "none",
            "ssl_validation_status": std_val
        }

        return context, numerical_features, categorical_features
