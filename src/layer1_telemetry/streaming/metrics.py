"""
Streaming Telemetry Metrics & Observability (Layer 1 Milestone 5)
=================================================================
Tracks real-time streaming ingestion statistics:
- Ingestion rates, processing latency, queue depths
- DLQ counts, parser errors, malformed lines
- Late-event detection, duplicates, and backpressure drops
"""

from collections import Counter
from datetime import datetime, timezone
import time
from typing import Any, Dict, Optional


class StreamingMetrics:
    """
    Real-time streaming telemetry observability reporter.
    """

    def __init__(self):
        self.start_time = time.time()
        self.events_received = 0
        self.events_processed = 0
        self.events_rejected_dlq = 0
        self.parser_errors = 0
        self.late_events = 0
        self.duplicate_events = 0
        self.dropped_events_backpressure = 0
        self.queue_depth = 0
        self.total_processing_time_sec = 0.0
        self.source_counts: Counter = Counter()

        # Milestone 6: Unmatched & Cross-Sensor Correlation Streaming Metrics
        self.unmatched_suricata_emitted = 0
        self.subsequently_associated_events = 0
        self.matched_suricata_events = 0

    def record_received(self, source: str = "zeek", count: int = 1) -> None:
        self.events_received += count
        self.source_counts[source] += count

    def record_processed(self, count: int = 1, latency_sec: float = 0.0) -> None:
        self.events_processed += count
        self.total_processing_time_sec += latency_sec

    def record_dlq(self, count: int = 1) -> None:
        self.events_rejected_dlq += count

    def record_parser_error(self, count: int = 1) -> None:
        self.parser_errors += count

    def record_late_event(self, count: int = 1) -> None:
        self.late_events += count

    def record_duplicate(self, count: int = 1) -> None:
        self.duplicate_events += count

    def record_backpressure_drop(self, count: int = 1) -> None:
        self.dropped_events_backpressure += count

    def record_unmatched_emitted(self, count: int = 1) -> None:
        self.unmatched_suricata_emitted += count

    def record_subsequently_associated(self, count: int = 1) -> None:
        self.subsequently_associated_events += count

    def record_matched_suricata(self, count: int = 1) -> None:
        self.matched_suricata_events += count

    def set_queue_depth(self, depth: int) -> None:
        self.queue_depth = depth

    @property
    def events_per_sec(self) -> float:
        elapsed = time.time() - self.start_time
        return round(self.events_processed / elapsed, 2) if elapsed > 0 else 0.0

    @property
    def avg_processing_latency_ms(self) -> float:
        if self.events_processed == 0:
            return 0.0
        return round((self.total_processing_time_sec / self.events_processed) * 1000.0, 3)

    def to_dict(self) -> Dict[str, Any]:
        return {
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "uptime_seconds": round(time.time() - self.start_time, 2),
            "events_received": self.events_received,
            "events_processed": self.events_processed,
            "events_rejected_dlq": self.events_rejected_dlq,
            "parser_errors": self.parser_errors,
            "queue_depth": self.queue_depth,
            "events_per_sec": self.events_per_sec,
            "avg_latency_ms": self.avg_processing_latency_ms,
            "late_events": self.late_events,
            "duplicate_events": self.duplicate_events,
            "dropped_events_backpressure": self.dropped_events_backpressure,
            "unmatched_suricata_emitted": self.unmatched_suricata_emitted,
            "subsequently_associated_events": self.subsequently_associated_events,
            "matched_suricata_events": self.matched_suricata_events,
            "sources": dict(self.source_counts),
        }

    def format_console_summary(self) -> str:
        d = self.to_dict()
        lines = [
            "=" * 60,
            "VARION STREAMING INGESTION SCORECARD",
            "=" * 60,
            f" Uptime               : {d['uptime_seconds']}s",
            f" Events Received      : {d['events_received']}",
            f" Events Processed     : {d['events_processed']} ({d['events_per_sec']} eps)",
            f" Current Queue Depth  : {d['queue_depth']}",
            f" Avg Latency          : {d['avg_latency_ms']} ms",
            "-" * 60,
            " SURICATA & CROSS-SENSOR CORRELATION:",
            f" Matched Suricata     : {d['matched_suricata_events']}",
            f" Standalone Unmatched : {d['unmatched_suricata_emitted']}",
            f" Late Associated      : {d['subsequently_associated_events']}",
            "-" * 60,
            " INTEGRITY & ANOMALIES:",
            f" DLQ Rejections       : {d['events_rejected_dlq']}",
            f" Parser Errors        : {d['parser_errors']}",
            f" Late Events          : {d['late_events']}",
            f" Duplicate Events     : {d['duplicate_events']}",
            f" Backpressure Drops   : {d['dropped_events_backpressure']}",
            "=" * 60,
        ]
        return "\n".join(lines)
