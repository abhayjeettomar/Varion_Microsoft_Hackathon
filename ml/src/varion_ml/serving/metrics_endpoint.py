"""
Prometheus and Internal Metrics Collector for Inference Service (Phase 13).
Tracks:
- Request volume, alert rate, suppress rate, abstain rate
- Data quality issue counter
- Measured latency histogram / percentiles
"""

import threading
import time
from typing import Any

import numpy as np


class MetricsTracker:
    def __init__(self):
        self._lock = threading.Lock()
        self.requests_total: int = 0
        self.alerts_total: int = 0
        self.suppressed_total: int = 0
        self.abstains_total: int = 0
        self.data_quality_issues_total: int = 0
        self.latencies_ms: list[float] = []
        self.start_time: float = time.time()

    def record_prediction(self, decision: str, data_quality_ok: bool, latency_ms: float):
        with self._lock:
            self.requests_total += 1
            if decision == "alert":
                self.alerts_total += 1
            elif decision == "suppress":
                self.suppressed_total += 1
            elif decision == "abstain_unknown":
                self.abstains_total += 1

            if not data_quality_ok:
                self.data_quality_issues_total += 1

            # Keep rolling window of last 10,000 latencies
            self.latencies_ms.append(latency_ms)
            if len(self.latencies_ms) > 10000:
                self.latencies_ms.pop(0)

    def get_summary(self) -> dict[str, Any]:
        with self._lock:
            uptime = time.time() - self.start_time
            if self.latencies_ms:
                p50 = float(np.percentile(self.latencies_ms, 50))
                p95 = float(np.percentile(self.latencies_ms, 95))
                p99 = float(np.percentile(self.latencies_ms, 99))
                mean_lat = float(np.mean(self.latencies_ms))
            else:
                p50 = p95 = p99 = mean_lat = 0.0

            return {
                "uptime_seconds": round(uptime, 2),
                "requests_total": self.requests_total,
                "alerts_total": self.alerts_total,
                "suppressed_total": self.suppressed_total,
                "abstains_total": self.abstains_total,
                "alert_rate": round(self.alerts_total / max(self.requests_total, 1), 4),
                "abstain_rate": round(self.abstains_total / max(self.requests_total, 1), 4),
                "data_quality_issues_total": self.data_quality_issues_total,
                "latency_p50_ms": round(p50, 3),
                "latency_p95_ms": round(p95, 3),
                "latency_p99_ms": round(p99, 3),
                "latency_mean_ms": round(mean_lat, 3),
            }

    def format_prometheus(self) -> str:
        s = self.get_summary()
        lines = [
            "# HELP varion_requests_total Total number of detection requests processed",
            "# TYPE varion_requests_total counter",
            f"varion_requests_total {s['requests_total']}",
            "# HELP varion_alerts_total Total number of alerts triggered",
            "# TYPE varion_alerts_total counter",
            f"varion_alerts_total {s['alerts_total']}",
            "# HELP varion_suppressed_total Total number of normal flows suppressed",
            "# TYPE varion_suppressed_total counter",
            f"varion_suppressed_total {s['suppressed_total']}",
            "# HELP varion_abstains_total Total number of abstain_unknown decisions",
            "# TYPE varion_abstains_total counter",
            f"varion_abstains_total {s['abstains_total']}",
            "# HELP varion_data_quality_issues_total Total data quality warning/failure events",
            "# TYPE varion_data_quality_issues_total counter",
            f"varion_data_quality_issues_total {s['data_quality_issues_total']}",
            "# HELP varion_latency_p50_ms 50th percentile latency in milliseconds",
            "# TYPE varion_latency_p50_ms gauge",
            f"varion_latency_p50_ms {s['latency_p50_ms']}",
            "# HELP varion_latency_p95_ms 95th percentile latency in milliseconds",
            "# TYPE varion_latency_p95_ms gauge",
            f"varion_latency_p95_ms {s['latency_p95_ms']}",
            "# HELP varion_latency_p99_ms 99th percentile latency in milliseconds",
            "# TYPE varion_latency_p99_ms gauge",
            f"varion_latency_p99_ms {s['latency_p99_ms']}",
        ]
        return "\n".join(lines) + "\n"


# Global singleton instance
tracker = MetricsTracker()
