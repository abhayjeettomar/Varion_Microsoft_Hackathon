"""
Zeek HTTP Log Parser & Behavioral Feature Extractor (Layer 1)
=============================================================
Parses Zeek `http.log` JSON lines, routes malformed records to Dead-Letter Queue,
and extracts behavioral metrics without leaking raw URLs or headers into ML features.
"""

import os
import json
import math
from collections import Counter
from datetime import datetime, timezone
from typing import Dict, Any, List, Optional, Tuple

from src.layer1_telemetry.contracts.canonical_flow import HTTPInvestigationContext

REQUIRED_ZEEK_HTTP_KEYS = {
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


def classify_status_code(code: int) -> str:
    if 200 <= code <= 299:
        return "2xx"
    if 300 <= code <= 399:
        return "3xx"
    if 400 <= code <= 499:
        return "4xx"
    if 500 <= code <= 599:
        return "5xx"
    return "none"


def classify_user_agent(ua: str) -> str:
    """Classifies user agent into coarse behavioral taxonomy without exposing raw string."""
    if not ua:
        return "empty"
    ua_lower = ua.lower()
    if any(k in ua_lower for k in ["nmap", "sqlmap", "nikto", "gobuster", "dirbuster", "masscan", "zgrab"]):
        return "automated_tool_bot"
    if any(k in ua_lower for k in ["curl", "wget", "python", "requests", "go-http", "urllib", "libwww"]):
        return "script_library"
    if any(k in ua_lower for k in ["mozilla", "chrome", "safari", "edge", "firefox", "opera"]):
        return "browser"
    return "other"


class ZeekHttpParser:
    """
    Parses Zeek `http.log` JSON records with Dead-Letter Queue error routing.
    """
    def __init__(self, dlq_path: str = "data/dlq/http_dlq.jsonl"):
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
        source_file: str = "http.log"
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

        missing = REQUIRED_ZEEK_HTTP_KEYS - set(record.keys())
        if missing:
            self._write_dlq(
                raw_line, line_no, f"Missing mandatory Zeek HTTP keys: {sorted(missing)}", source_file
            )
            return None

        record["_raw_ref"] = f"{source_file}:line_{line_no}"
        self.parsed_count += 1
        return record

    def parse_file(self, filepath: str) -> List[Dict[str, Any]]:
        if not os.path.exists(filepath):
            raise FileNotFoundError(f"Zeek HTTP log not found: {filepath}")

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
    ) -> Tuple[HTTPInvestigationContext, Dict[str, float], Dict[str, str]]:
        """
        Splits parsed HTTP record into:
        1. HTTPInvestigationContext (forensic URL, Host, Headers - NO ML exposure)
        2. Numerical ML behavioral features (URI length, path depth, sizes, entropy)
        3. Categorical ML behavioral features (method, status category, UA category)
        """
        raw_method = str(record.get("method", "GET") or "GET").upper()
        raw_host = str(record.get("host", "") or "").strip()
        raw_uri = str(record.get("uri", "/") or "/").strip()
        status_code = int(record.get("status_code", 0) or 0)
        req_len = max(0, int(record.get("request_body_len", 0) or 0))
        resp_len = max(0, int(record.get("response_body_len", 0) or 0))
        raw_ua = str(record.get("user_agent", "") or "")
        raw_ref = str(record.get("referrer", "") or "")

        # Investigation Context
        context = HTTPInvestigationContext(
            method=raw_method,
            host=raw_host,
            uri=raw_uri,
            status_code=status_code,
            request_body_len=req_len,
            response_body_len=resp_len,
            user_agent=raw_ua,
            referrer=raw_ref
        )

        # Behavioral Features
        uri_len = len(raw_uri)
        path_depth = raw_uri.count("/")
        has_query_params = 1.0 if "?" in raw_uri else 0.0
        entropy = calculate_shannon_entropy(raw_uri)

        std_method = raw_method if raw_method in ["GET", "POST", "HEAD", "PUT", "DELETE"] else "OTHER"
        status_cat = classify_status_code(status_code)
        ua_cat = classify_user_agent(raw_ua)

        numerical_features = {
            "http_uri_len": float(uri_len),
            "http_path_depth": float(path_depth),
            "http_req_bytes": float(req_len),
            "http_resp_bytes": float(resp_len),
            "http_uri_entropy": float(entropy),
            "http_has_query_params": float(has_query_params)
        }

        categorical_features = {
            "http_method": std_method,
            "http_status_category": status_cat,
            "http_user_agent_category": ua_cat
        }

        return context, numerical_features, categorical_features
