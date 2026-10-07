"""
Zeek DNS Log Parser & Behavioral Feature Extractor (Layer 1)
============================================================
Parses Zeek `dns.log` JSON lines, routes malformed records to Dead-Letter Queue,
and extracts behavioral metrics without leaking raw domain names into ML features.
"""

import os
import json
import math
from collections import Counter
from datetime import datetime, timezone
from typing import Dict, Any, List, Optional, Tuple

from src.layer1_telemetry.contracts.canonical_flow import DNSInvestigationContext

REQUIRED_ZEEK_DNS_KEYS = {
    "ts", "uid", "id.orig_h", "id.orig_p", "id.resp_h", "id.resp_p", "proto"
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


class ZeekDnsParser:
    """
    Parses Zeek `dns.log` JSON records with Dead-Letter Queue error routing.
    """
    def __init__(self, dlq_path: str = "data/dlq/dns_dlq.jsonl"):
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
        source_file: str = "dns.log"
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

        missing = REQUIRED_ZEEK_DNS_KEYS - set(record.keys())
        if missing:
            self._write_dlq(
                raw_line, line_no, f"Missing mandatory Zeek DNS keys: {sorted(missing)}", source_file
            )
            return None

        record["_raw_ref"] = f"{source_file}:line_{line_no}"
        self.parsed_count += 1
        return record

    def parse_file(self, filepath: str) -> List[Dict[str, Any]]:
        if not os.path.exists(filepath):
            raise FileNotFoundError(f"Zeek DNS log not found: {filepath}")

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
    ) -> Tuple[DNSInvestigationContext, Dict[str, float], Dict[str, str]]:
        """
        Splits parsed DNS record into:
        1. DNSInvestigationContext (forensic query, answers, codes - NO ML exposure)
        2. Numerical ML behavioral features (query length, entropy, label counts, NXDOMAIN)
        3. Categorical ML behavioral features (qtype, rcode class)
        """
        raw_query = str(record.get("query", "") or "").strip()
        qtype = str(record.get("qtype_name", "unknown") or "unknown").upper()
        qclass = str(record.get("qclass_name", "C_INTERNET") or "C_INTERNET")
        rcode = str(record.get("rcode_name", "NOERROR") or "NOERROR").upper()
        rejected = bool(record.get("rejected", False))

        raw_answers = record.get("answers", [])
        if isinstance(raw_answers, list):
            answers = [str(a) for a in raw_answers]
        elif isinstance(raw_answers, str):
            answers = [raw_answers] if raw_answers else []
        else:
            answers = []

        raw_ttls = record.get("TTLs", [])
        ttls: List[float] = []
        if isinstance(raw_ttls, list):
            for t in raw_ttls:
                try:
                    ttls.append(float(t))
                except (ValueError, TypeError):
                    pass

        # Investigation Context (Isolated from ML features)
        context = DNSInvestigationContext(
            query=raw_query,
            qtype_name=qtype,
            qclass_name=qclass,
            rcode_name=rcode,
            answers=answers,
            ttls=ttls,
            rejected=rejected
        )

        # Behavioral Feature Engineering (No Raw Identifiers)
        query_len = len(raw_query)
        labels = [lbl for lbl in raw_query.split(".") if lbl]
        label_count = len(labels)
        subdomain_depth = max(0, label_count - 2) if label_count > 0 else 0

        digit_count = sum(1 for c in raw_query if c.isdigit())
        digit_ratio = round(digit_count / query_len, 4) if query_len > 0 else 0.0
        entropy = calculate_shannon_entropy(raw_query)

        is_nxdomain = 1.0 if rcode == "NXDOMAIN" else 0.0
        is_rejected = 1.0 if rejected else 0.0
        ttl_mean = round(sum(ttls) / len(ttls), 2) if ttls else 0.0

        numerical_features = {
            "dns_query_len": float(query_len),
            "dns_label_count": float(label_count),
            "dns_subdomain_depth": float(subdomain_depth),
            "dns_digit_ratio": float(digit_ratio),
            "dns_query_entropy": float(entropy),
            "dns_answer_count": float(len(answers)),
            "dns_is_nxdomain": float(is_nxdomain),
            "dns_is_rejected": float(is_rejected),
            "dns_ttl_mean": float(ttl_mean)
        }

        categorical_features = {
            "dns_qtype": qtype,
            "dns_rcode": rcode
        }

        return context, numerical_features, categorical_features
