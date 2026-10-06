"""
Zeek JSON Log Parser (Layer 1)
==============================
Reads raw Zeek JSON lines (`conn.log`), validates syntax and mandatory fields,
and routes malformed records to the Dead-Letter Queue (`data/dlq/`).
"""

import os
import json
from datetime import datetime, timezone
from typing import Dict, Any, Iterator, List, Optional

REQUIRED_ZEEK_CONN_KEYS = {
    "ts", "uid", "id.orig_h", "id.orig_p", "id.resp_h", "id.resp_p", "proto"
}


class ZeekJsonParser:
    def __init__(self, dlq_path: str = "data/dlq/zeek_dlq.jsonl"):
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
        source_file: str = "conn.log"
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

        missing = REQUIRED_ZEEK_CONN_KEYS - set(record.keys())
        if missing:
            self._write_dlq(
                raw_line, line_no, f"Missing mandatory Zeek keys: {sorted(missing)}", source_file
            )
            return None

        record["_raw_ref"] = f"{source_file}:line_{line_no}"
        self.parsed_count += 1
        return record

    def parse_file(self, filepath: str) -> List[Dict[str, Any]]:
        if not os.path.exists(filepath):
            raise FileNotFoundError(f"Zeek log not found: {filepath}")

        records: List[Dict[str, Any]] = []
        with open(filepath, "r", encoding="utf-8") as f:
            for idx, line in enumerate(f, start=1):
                parsed = self.parse_line(line, line_no=idx, source_file=filepath)
                if parsed is not None:
                    records.append(parsed)
        return records
