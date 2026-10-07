"""
Telemetry Quality Metrics Reporter (Layer 1 Milestone 3)
========================================================
Audits parsed telemetry and normalized network events for:
- Parse success vs DLQ rejection counts by log type (conn, dns, http, ssl, suricata)
- Cross-sensor correlation rates (Community ID matches between Zeek and Suricata)
- Numerical sanity: NaN, Infinity, negative values, division-by-zero artifacts
- Distribution of events by protocol and contributing telemetry types
- Produces both machine-readable JSON and human-readable terminal scorecards
"""

import json
import math
import os
from collections import Counter
from datetime import datetime, timezone
from typing import Any, Dict, List, Optional

from src.layer1_telemetry.contracts.canonical_flow import StandardizedNetworkEventV1


class TelemetryQualityReporter:
    def __init__(self):
        self.started_at = datetime.now(timezone.utc).isoformat()
        self.total_raw_records = 0
        self.parsed_by_log: Dict[str, int] = Counter()
        self.dlq_by_log: Dict[str, int] = Counter()
        self.dlq_reasons: Dict[str, int] = Counter()

        self.events_audited = 0
        self.nan_count = 0
        self.inf_count = 0
        self.out_of_bounds_count = 0

        self.events_by_proto: Dict[str, int] = Counter()
        self.events_by_telemetry_type: Dict[str, int] = Counter()
        self.events_by_correlation_status: Dict[str, int] = Counter()

        # Suricata specific metrics
        self.suricata_raw_count = 0
        self.suricata_parsed_count = 0
        self.suricata_dlq_count = 0
        self.suricata_alert_count = 0
        self.suricata_flow_count = 0
        self.suricata_matched_count = 0
        self.suricata_unmatched_count = 0
        self.suricata_invalid_severity_count = 0
        self.suricata_association_rate_pct = 100.0
        self.unmatched_emitted_count = 0
        self.subsequently_associated_count = 0

    def record_parsed(self, log_type: str, count: int = 1) -> None:
        self.total_raw_records += count
        self.parsed_by_log[log_type] += count

    def record_dlq(self, log_type: str, reason: str = "", count: int = 1) -> None:
        self.total_raw_records += count
        self.dlq_by_log[log_type] += count
        if reason:
            short_reason = reason.split(":")[0][:40]
            self.dlq_reasons[f"{log_type}:{short_reason}"] += count

    def record_suricata_telemetry(
        self,
        raw_count: int,
        parsed_count: int,
        dlq_count: int,
        alert_count: int,
        flow_count: int,
        matched_count: int,
        unmatched_count: int,
        invalid_severity_count: int = 0,
    ) -> None:
        self.suricata_raw_count = raw_count
        self.suricata_parsed_count = parsed_count
        self.suricata_dlq_count = dlq_count
        self.suricata_alert_count = alert_count
        self.suricata_flow_count = flow_count
        self.suricata_matched_count = matched_count
        self.suricata_unmatched_count = unmatched_count
        self.suricata_invalid_severity_count = invalid_severity_count
        if parsed_count > 0:
            self.suricata_association_rate_pct = round(
                (matched_count / parsed_count) * 100, 2
            )
        else:
            self.suricata_association_rate_pct = 100.0

    def record_correlation_counts(
        self,
        unmatched_emitted: int = 0,
        subsequently_associated: int = 0,
    ) -> None:
        self.unmatched_emitted_count = unmatched_emitted
        self.subsequently_associated_count = subsequently_associated

    def audit_event(self, event: StandardizedNetworkEventV1) -> None:
        self.events_audited += 1

        proto = event.normalized_flow.protocol_type
        self.events_by_proto[proto] += 1

        for ttype in event.envelope.telemetry_types:
            self.events_by_telemetry_type[ttype] += 1

        # Audit correlation status
        status = getattr(event.correlation_context, "correlation_status", "MATCHED")
        self.events_by_correlation_status[status] += 1
        if status == "UNMATCHED":
            self.unmatched_emitted_count += 1
        elif status == "PARTIAL":
            self.subsequently_associated_count += 1

        for feat_name, val in event.ml_features.numerical.items():
            if val is None or math.isnan(val):
                self.nan_count += 1
            elif math.isinf(val):
                self.inf_count += 1
            elif feat_name in [
                "serror_rate_2s",
                "rerror_rate_2s",
                "same_srv_rate_2s",
                "diff_srv_rate_2s",
                "dns_digit_ratio",
                "suricata_alert_present",
                "suricata_block_action_present",
            ]:
                if val < 0.0 or val > 1.0:
                    self.out_of_bounds_count += 1

    def audit_events(self, events: List[StandardizedNetworkEventV1]) -> None:
        for ev in events:
            self.audit_event(ev)

    def to_dict(self) -> Dict[str, Any]:
        total_parsed = sum(self.parsed_by_log.values())
        total_dlq = sum(self.dlq_by_log.values())
        overall_parse_rate = (
            round((total_parsed / self.total_raw_records) * 100, 2)
            if self.total_raw_records > 0 else 100.0
        )

        res = {
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "pipeline_summary": {
                "total_raw_records_ingested": self.total_raw_records,
                "total_validly_parsed": total_parsed,
                "total_dlq_rejected": total_dlq,
                "overall_parse_success_rate_pct": overall_parse_rate,
                "standardized_events_emitted": self.events_audited,
            },
            "parsed_by_telemetry_type": dict(self.parsed_by_log),
            "dlq_rejections_by_type": dict(self.dlq_by_log),
            "dlq_top_reasons": dict(self.dlq_reasons),
            "data_quality_anomalies": {
                "nan_values_detected": self.nan_count,
                "infinite_values_detected": self.inf_count,
                "rate_out_of_bounds_count": self.out_of_bounds_count,
                "is_clean": (self.nan_count == 0 and self.inf_count == 0 and self.out_of_bounds_count == 0),
            },
            "breakdown_by_transport_protocol": dict(self.events_by_proto),
            "breakdown_by_telemetry_source": dict(self.events_by_telemetry_type),
        }

        if self.suricata_raw_count > 0:
            res["suricata_telemetry"] = {
                "raw_records": self.suricata_raw_count,
                "parsed_records": self.suricata_parsed_count,
                "dlq_rejected": self.suricata_dlq_count,
                "alerts": self.suricata_alert_count,
                "flows": self.suricata_flow_count,
                "invalid_severity_count": self.suricata_invalid_severity_count,
            }
            res["cross_sensor_correlation"] = {
                "community_id_matches": self.suricata_matched_count,
                "unmatched_records": self.suricata_unmatched_count,
                "association_rate_pct": self.suricata_association_rate_pct,
                "correlation_status_distribution": dict(self.events_by_correlation_status),
                "unmatched_standalone_emitted": self.unmatched_emitted_count,
                "subsequently_associated_count": self.subsequently_associated_count,
            }

        return res

    def format_console_summary(self) -> str:
        d = self.to_dict()
        s = d["pipeline_summary"]
        q = d["data_quality_anomalies"]

        lines = [
            "=" * 72,
            "         VARION LAYER 1 TELEMETRY DATA QUALITY SCORECARD          ",
            "=" * 72,
            f" Raw Records Ingested : {s['total_raw_records_ingested']:,}",
            f" Validly Parsed       : {s['total_validly_parsed']:,} ({s['overall_parse_success_rate_pct']}%)",
            f" Rejected to DLQ      : {s['total_dlq_rejected']:,}",
            f" Events Emitted       : {s['standardized_events_emitted']:,}",
            "-" * 72,
            " PARSING BREAKDOWN BY LOG TYPE:",
        ]
        for log_type, count in d["parsed_by_telemetry_type"].items():
            dlq = d["dlq_rejections_by_type"].get(log_type, 0)
            lines.append(f"   - {log_type:<8}: {count:,} parsed | {dlq:,} DLQ rejected")

        if "suricata_telemetry" in d:
            st = d["suricata_telemetry"]
            cr = d["cross_sensor_correlation"]
            lines.extend([
                "-" * 72,
                " SURICATA TELEMETRY:",
                f"   - Raw Records       : {st['raw_records']:,}",
                f"   - Validly Parsed    : {st['parsed_records']:,}",
                f"   - Rejected to DLQ   : {st['dlq_rejected']:,}",
                f"   - Signature Alerts  : {st['alerts']:,}",
                f"   - Flow Records      : {st['flows']:,}",
                f"   - Invalid Severity  : {st['invalid_severity_count']:,}",
                "-" * 72,
                " CORRELATION (ZEEK + SURICATA VIA COMMUNITY ID):",
                f"   - Community ID Match: {cr['community_id_matches']:,}",
                f"   - Unmatched Records : {cr['unmatched_records']:,}",
                f"   - Standalone Emitted: {cr['unmatched_standalone_emitted']:,}",
                f"   - Late Associated   : {cr['subsequently_associated_count']:,}",
                f"   - Association Rate  : {cr['association_rate_pct']}%",
            ])

        lines.extend([
            "-" * 72,
            " NUMERICAL INTEGRITY AUDIT:",
            f"   - NaN Floats        : {q['nan_values_detected']}",
            f"   - Infinite Values   : {q['infinite_values_detected']}",
            f"   - Rates Out of [0,1]: {q['rate_out_of_bounds_count']}",
            f"   - Status            : {'PASSED (Clean Dataset)' if q['is_clean'] else 'FAILED (Sanitization Required)'}",
            "-" * 72,
            " PROTOCOL DISTRIBUTION:",
        ])
        for p, cnt in d["breakdown_by_transport_protocol"].items():
            lines.append(f"   - {p.upper():<6}: {cnt:,} events")

        lines.append("=" * 72)
        return "\n".join(lines)

    def export_json(self, filepath: str) -> None:
        os.makedirs(os.path.dirname(filepath), exist_ok=True)
        with open(filepath, "w", encoding="utf-8") as f:
            json.dump(self.to_dict(), f, indent=2)
