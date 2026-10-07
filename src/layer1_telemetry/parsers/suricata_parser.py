"""
Suricata EVE JSON Parser & Alert Normalizer (Layer 1 Milestone 3)
================================================================
Parses Suricata `eve.json` newline-delimited records with Dead-Letter Queue (DLQ)
isolation, extracting:
1. Event metadata (timestamp, flow_id, event_type, 5-tuple, protocol).
2. Community ID v1 flow hash (native or calculated via canonical algorithm).
3. Alert security context (signature, SID, category, severity, action, MITRE ATT&CK).
4. Aggregate, leakage-free security features for Layer 2 ML consumption.
"""

import json
import os
from datetime import datetime, timezone
from typing import Any, Dict, List, Optional, Tuple

from src.layer1_telemetry.contracts.canonical_flow import (
    MitreAttackContext,
    SuricataInvestigationContext,
)
from src.layer1_telemetry.normalizers.zeek_normalizer import compute_community_id_v1

REQUIRED_SURICATA_BASE_KEYS = {"timestamp", "event_type", "src_ip", "dest_ip", "proto"}


class SuricataEveParser:
    """
    Parses Suricata EVE JSON records with robust DLQ routing for malformed lines.
    """

    def __init__(self, dlq_path: str = "data/dlq/suricata_dlq.jsonl"):
        self.dlq_path = dlq_path
        self.parsed_count = 0
        self.rejected_count = 0
        self.alert_count = 0
        self.flow_count = 0

    def _write_dlq(
        self,
        raw_line: str,
        line_no: int,
        reason: str,
        error_type: str = "validation_error",
        source_file: str = "eve.json",
    ) -> None:
        os.makedirs(os.path.dirname(self.dlq_path), exist_ok=True)
        entry = {
            "rejected_at": datetime.now(timezone.utc).isoformat(),
            "source_file": source_file,
            "line_number": line_no,
            "error_type": error_type,
            "reason": reason,
            "raw_payload": raw_line.strip(),
        }
        with open(self.dlq_path, "a", encoding="utf-8") as f:
            f.write(json.dumps(entry) + "\n")
        self.rejected_count += 1

    def parse_line(
        self,
        raw_line: str,
        line_no: int = 1,
        source_file: str = "eve.json",
    ) -> Optional[Dict[str, Any]]:
        stripped = raw_line.strip()
        if not stripped or stripped.startswith("#"):
            return None

        try:
            record = json.loads(stripped)
        except json.JSONDecodeError as exc:
            self._write_dlq(
                raw_line,
                line_no,
                f"Invalid JSON: {exc}",
                error_type="json_decode_error",
                source_file=source_file,
            )
            return None

        if not isinstance(record, dict):
            self._write_dlq(
                raw_line,
                line_no,
                "Record is not a JSON object",
                error_type="schema_violation",
                source_file=source_file,
            )
            return None

        # Check essential base fields
        missing = [k for k in REQUIRED_SURICATA_BASE_KEYS if k not in record]
        if missing:
            self._write_dlq(
                raw_line,
                line_no,
                f"Missing required base keys: {missing}",
                error_type="missing_mandatory_fields",
                source_file=source_file,
            )
            return None

        event_type = str(record.get("event_type", ""))
        src_ip = str(record.get("src_ip", ""))
        dest_ip = str(record.get("dest_ip", ""))
        proto = str(record.get("proto", "tcp")).lower()

        # Port validation (allow 0 for ICMP)
        try:
            src_port = int(record.get("src_port", 0))
            dest_port = int(record.get("dest_port", 0))
        except (ValueError, TypeError) as exc:
            self._write_dlq(
                raw_line,
                line_no,
                f"Invalid port specifications: {exc}",
                error_type="type_error",
                source_file=source_file,
            )
            return None

        # Resolve or calculate Community ID v1
        comm_id = record.get("community_id")
        if not comm_id:
            try:
                comm_id = compute_community_id_v1(
                    src_ip=src_ip,
                    dst_ip=dest_ip,
                    src_port=src_port,
                    dst_port=dest_port,
                    proto=proto,
                )
            except Exception:
                comm_id = None
        record["_resolved_community_id"] = comm_id

        self.parsed_count += 1
        if event_type == "alert":
            self.alert_count += 1
        elif event_type == "flow":
            self.flow_count += 1

        return record

    def parse_file(self, file_path: str) -> List[Dict[str, Any]]:
        valid_records: List[Dict[str, Any]] = []
        if not os.path.exists(file_path):
            return valid_records

        with open(file_path, "r", encoding="utf-8") as f:
            for idx, line in enumerate(f, start=1):
                rec = self.parse_line(line, line_no=idx, source_file=file_path)
                if rec is not None:
                    valid_records.append(rec)

        return valid_records

    @staticmethod
    def extract_mitre_attack(metadata: Any) -> Optional[MitreAttackContext]:
        """
        Extracts structured MITRE ATT&CK context from Suricata rule metadata dictionary or lists.
        Avoids fabricating values when metadata is not provided.
        """
        if not isinstance(metadata, dict):
            return None

        tactic = None
        tactic_id = None
        technique = None
        technique_id = None
        subtechnique_id = None

        # Check direct metadata fields
        if "mitre_tactic_name" in metadata:
            val = metadata["mitre_tactic_name"]
            tactic = val[0] if isinstance(val, list) and val else str(val)
        if "mitre_tactic_id" in metadata:
            val = metadata["mitre_tactic_id"]
            tactic_id = val[0] if isinstance(val, list) and val else str(val)

        if "mitre_technique_name" in metadata:
            val = metadata["mitre_technique_name"]
            technique = val[0] if isinstance(val, list) and val else str(val)
        if "mitre_technique_id" in metadata:
            val = metadata["mitre_technique_id"]
            technique_id = val[0] if isinstance(val, list) and val else str(val)

        # Check tag list conventions e.g. ["attack.discovery", "attack.t1046"]
        tags = metadata.get("tag", [])
        if isinstance(tags, list):
            for t in tags:
                t_str = str(t).lower()
                if t_str.startswith("attack.t"):
                    tech = t_str.replace("attack.", "").upper()
                    if "." in tech:
                        parts = tech.split(".")
                        technique_id = parts[0]
                        subtechnique_id = tech
                    else:
                        technique_id = tech

        if not any([tactic, tactic_id, technique, technique_id]):
            return None

        return MitreAttackContext(
            tactic=f"{tactic_id}: {tactic}" if (tactic and tactic_id) else (tactic or tactic_id),
            technique=technique,
            technique_id=technique_id,
            subtechnique_id=subtechnique_id,
        )

    @staticmethod
    def extract_alert_context(record: Dict[str, Any]) -> Optional[SuricataInvestigationContext]:
        """
        Extracts a structured investigation context from a Suricata alert record.
        Retained strictly for SOC investigation; not exposed as raw ML features.
        """
        if record.get("event_type") != "alert":
            return None

        alert = record.get("alert", {})
        if not isinstance(alert, dict):
            return None

        sig_id = alert.get("signature_id") or alert.get("sid", 0)
        try:
            sig_id = int(sig_id)
        except (ValueError, TypeError):
            sig_id = 0

        signature = str(alert.get("signature", "Unknown Signature"))
        category = str(alert.get("category", "Unknown"))
        severity = alert.get("severity", 3)
        try:
            severity = int(severity)
        except (ValueError, TypeError):
            severity = 3

        action = str(alert.get("action", "allowed"))
        gid = int(alert.get("gid", 1)) if str(alert.get("gid", "1")).isdigit() else 1
        rev = int(alert.get("rev", 1)) if str(alert.get("rev", "1")).isdigit() else 1
        flow_id = record.get("flow_id")
        try:
            flow_id = int(flow_id) if flow_id is not None else None
        except (ValueError, TypeError):
            flow_id = None

        comm_id = record.get("_resolved_community_id") or record.get("community_id")
        mitre_ctx = SuricataEveParser.extract_mitre_attack(alert.get("metadata"))

        return SuricataInvestigationContext(
            event_type="alert",
            flow_id=flow_id,
            signature_id=sig_id,
            signature=signature,
            category=category,
            severity=severity,
            action=action,
            gid=gid,
            rev=rev,
            community_id=comm_id,
            mitre_attack=mitre_ctx,
        )

    @staticmethod
    def compute_aggregate_features(alerts: List[SuricataInvestigationContext]) -> Dict[str, float]:
        """
        Computes safe, leakage-free aggregate numerical features from a list of alerts.
        Guarantees zero leakage of raw SIDs, signature strings, or IP addresses.
        """
        if not alerts:
            return {
                "suricata_alert_present": 0.0,
                "suricata_alert_count": 0.0,
                "suricata_high_severity_count": 0.0,
                "suricata_medium_severity_count": 0.0,
                "suricata_low_severity_count": 0.0,
                "suricata_unique_signature_count": 0.0,
                "suricata_unique_category_count": 0.0,
                "suricata_block_action_present": 0.0,
            }

        high_count = sum(1.0 for a in alerts if a.severity == 1)
        med_count = sum(1.0 for a in alerts if a.severity == 2)
        low_count = sum(1.0 for a in alerts if a.severity >= 3)
        unique_sigs = len(set(a.signature_id for a in alerts))
        unique_cats = len(set(a.category for a in alerts))
        block_present = 1.0 if any(a.action.lower() in {"blocked", "drop", "rejected"} for a in alerts) else 0.0

        return {
            "suricata_alert_present": 1.0,
            "suricata_alert_count": float(len(alerts)),
            "suricata_high_severity_count": float(high_count),
            "suricata_medium_severity_count": float(med_count),
            "suricata_low_severity_count": float(low_count),
            "suricata_unique_signature_count": float(unique_sigs),
            "suricata_unique_category_count": float(unique_cats),
            "suricata_block_action_present": block_present,
        }
