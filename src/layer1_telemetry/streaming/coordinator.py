"""
Streaming Telemetry Coordinator (Layer 1 Milestone 5)
=====================================================
Orchestrates streaming ingestion across:
- Continuous Zeek logs (conn, dns, http, ssl)
- Continuous Suricata EVE logs
- Bounded Event-Time Buffer with out-of-order resequencing and lateness policy
- MultiLogEventAssociator with deterministic 2-second event-time sliding windows
"""

import os
import time
from typing import Any, Dict, List, Optional

from src.layer1_telemetry.contracts.canonical_flow import StandardizedNetworkEventV1
from src.layer1_telemetry.normalizers.multi_log_associator import MultiLogEventAssociator
from src.layer1_telemetry.streaming.buffer import BoundedEventTimeBuffer
from src.layer1_telemetry.streaming.metrics import StreamingMetrics
from src.layer1_telemetry.streaming.suricata_stream import SuricataStreamIngestor
from src.layer1_telemetry.streaming.zeek_stream import ZeekStreamIngestor


class StreamingCoordinator:
    """
    Coordinates continuous stream ingestion, bounded event-time buffering,
    and multi-sensor normalization.
    """

    def __init__(
        self,
        zeek_dir: str = "data/raw/zeek",
        suricata_eve: Optional[str] = None,
        checkpoint_dir: str = "data/checkpoints",
        dlq_dir: str = "data/dlq",
        window_seconds: float = 2.0,
        max_buffer_size: int = 5000,
        max_lateness_seconds: float = 5.0,
        metrics: Optional[StreamingMetrics] = None,
    ):
        self.metrics = metrics or StreamingMetrics()

        if suricata_eve is None:
            if os.path.abspath(zeek_dir) == os.path.abspath("data/raw/zeek"):
                suricata_eve = "data/raw/suricata/eve.json"
            else:
                suricata_eve = os.path.join(zeek_dir, "eve.json")

        self.zeek_ingestor = ZeekStreamIngestor(
            zeek_dir=zeek_dir,
            dlq_dir=dlq_dir,
            checkpoint_dir=f"{checkpoint_dir}/zeek",
            metrics=self.metrics,
        )
        self.suricata_ingestor = SuricataStreamIngestor(
            eve_path=suricata_eve,
            dlq_dir=dlq_dir,
            checkpoint_dir=f"{checkpoint_dir}/suricata",
            metrics=self.metrics,
        )

        self.buffer = BoundedEventTimeBuffer(
            max_buffer_size=max_buffer_size,
            max_lateness_seconds=max_lateness_seconds,
            metrics=self.metrics,
        )

        self.associator = MultiLogEventAssociator(window_seconds=window_seconds)
        self.correlation_timeout_seconds = 2.0

        # Retained protocol caches for association
        self._dns_cache: List[Dict[str, Any]] = []
        self._http_cache: List[Dict[str, Any]] = []
        self._ssl_cache: List[Dict[str, Any]] = []
        self._suricata_cache: List[Dict[str, Any]] = []

        # Tracking for cross-sensor correlation and late-arriving flows
        self._emitted_standalone_comm_ids: set = set()

    def poll_and_process(self, drain_all: bool = False) -> List[StandardizedNetworkEventV1]:
        """
        Polls new lines from all monitored files, updates event-time buffer,
        and emits normalized events including matched and standalone unmatched security telemetry.
        """
        t0 = time.time()
        now = time.time()

        # 1. Ingest new Zeek records
        z_recs = self.zeek_ingestor.poll_new_records()
        self._dns_cache.extend(z_recs["dns"])
        self._http_cache.extend(z_recs["http"])
        self._ssl_cache.extend(z_recs["ssl"])

        # 2. Ingest new Suricata records with arrival timestamp
        s_recs = self.suricata_ingestor.poll_new_records()
        for r in s_recs:
            r["_cached_at"] = now
        self._suricata_cache.extend(s_recs)

        # 3. Push new conn records into event-time buffer
        for c in z_recs["conn"]:
            self.buffer.push(c)

        # 4. Pull chronologically ordered conn records from buffer
        ready_conns = self.buffer.drain_all() if drain_all else self.buffer.emit_ready(watermark_delay=0.0)

        events: List[StandardizedNetworkEventV1] = []

        # 5. If we have ready transport flows, normalize & associate with protocol & Suricata caches
        if ready_conns:
            flow_events = self.associator.associate_and_normalize(
                conn_records=ready_conns,
                dns_records=self._dns_cache,
                http_records=self._http_cache,
                ssl_records=self._ssl_cache,
                suricata_records=self._suricata_cache,
            )

            # Check if any flow corresponds to a previously emitted standalone alert (late arrival)
            for ev in flow_events:
                cid = ev.correlation_context.community_id
                if cid and cid in self._emitted_standalone_comm_ids:
                    ev.correlation_context.correlation_status = "PARTIAL"
                    ev.correlation_context.association_reason = "late_arriving_zeek_flow_correlated"
                    self.metrics.record_subsequently_associated(1)

            events.extend(flow_events)

            # Track matched alerts and remove them from cache
            if self.associator.matched_suricata_count > 0:
                self.metrics.record_matched_suricata(self.associator.matched_suricata_count)
                # Filter out matched records from cache
                matched_ids = getattr(self.associator, "_last_matched_suricata_ids", set())
                self._suricata_cache = [s for s in self._suricata_cache if id(s) not in matched_ids]

        # 6. Check for unmatched Suricata alerts ready to be emitted as standalone security events
        unmatched_to_emit: List[Dict[str, Any]] = []
        suricata_remaining: List[Dict[str, Any]] = []

        for s_rec in self._suricata_cache:
            if s_rec.get("event_type") == "alert":
                age = now - s_rec.get("_cached_at", now)
                if drain_all or age >= self.correlation_timeout_seconds:
                    unmatched_to_emit.append(s_rec)
                else:
                    suricata_remaining.append(s_rec)
            else:
                if not drain_all:
                    suricata_remaining.append(s_rec)

        self._suricata_cache = suricata_remaining

        if unmatched_to_emit:
            # Group alerts by Community ID or flow
            unmatched_groups: Dict[str, List[Dict[str, Any]]] = {}
            for u_rec in unmatched_to_emit:
                comm = u_rec.get("_resolved_community_id") or u_rec.get("community_id")
                g_key = comm or str(u_rec.get("flow_id")) or f"unmatched_{id(u_rec)}"
                unmatched_groups.setdefault(g_key, []).append(u_rec)

            for g_key, recs in unmatched_groups.items():
                ev = self.associator.normalize_unmatched_suricata_group(
                    g_key, recs, pipeline_mode="live_stream"
                )
                if ev:
                    events.append(ev)
                    cid = ev.correlation_context.community_id
                    if cid and cid != "none":
                        self._emitted_standalone_comm_ids.add(cid)
                    self.metrics.record_unmatched_emitted(1)

        # Prune auxiliary caches (retain max 500 recent records to prevent unbounded memory growth)
        if len(self._dns_cache) > 500:
            self._dns_cache = self._dns_cache[-500:]
        if len(self._http_cache) > 500:
            self._http_cache = self._http_cache[-500:]
        if len(self._ssl_cache) > 500:
            self._ssl_cache = self._ssl_cache[-500:]
        if len(self._suricata_cache) > 500:
            self._suricata_cache = self._suricata_cache[-500:]

        t_elapsed = time.time() - t0
        if events:
            self.metrics.record_processed(len(events), t_elapsed)
        return events
