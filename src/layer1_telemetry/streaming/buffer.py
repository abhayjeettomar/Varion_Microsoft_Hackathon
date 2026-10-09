"""
Bounded Event-Time Buffer & Backpressure Engine (Layer 1 Milestone 5)
====================================================================
Manages event-time stream buffering with:
- Strict packet timestamp (`ts`) event-time progression (not wall-clock)
- High watermark tracking and bounded lateness policy
- Out-of-order event resequencing
- Bounded memory limits and explicit backpressure drop accounting
- Duplicate event deduplication
"""

from collections import deque
import heapq
import time
from typing import Any, Callable, Dict, List, Optional, Set, Tuple

from src.layer1_telemetry.streaming.metrics import StreamingMetrics


class BoundedEventTimeBuffer:
    """
    Priority-ordered bounded buffer indexing events strictly by event timestamp (`ts`).
    Thread-safe, monotonic high watermark, configurable lateness and capacity.
    """

    def __init__(
        self,
        max_buffer_size: int = 10000,
        max_lateness_seconds: float = 5.0,
        dedup_history_size: int = 10000,
        metrics: Optional[StreamingMetrics] = None,
    ):
        import threading

        self.max_buffer_size = max_buffer_size
        self.max_lateness_seconds = max_lateness_seconds
        self.metrics = metrics or StreamingMetrics()
        self._lock = threading.Lock()

        # Min-heap storing tuples: (event_ts, sequence_id, event_dict)
        self._heap: List[Tuple[float, int, Dict[str, Any]]] = []
        self._sequence_counter = 0

        # Monotonic watermark tracking
        self.current_watermark: float = 0.0

        # Deduplication bounded ring
        self._seen_signatures: Set[str] = set()
        self._sig_queue: deque = deque(maxlen=dedup_history_size)

        # Standardized Drop counters (synced with legacy aliases)
        self.late_events = 0
        self.dropped_events_backpressure = 0
        self.dropped_overflow_count = 0
        self.dropped_late_count = 0

    def _get_event_signature(self, event: Dict[str, Any]) -> str:
        """Derives a deterministic event deduplication key."""
        uid = str(event.get("uid") or event.get("flow_id") or "")
        ts = str(event.get("ts") or event.get("timestamp") or "")
        src = str(event.get("id.orig_h") or event.get("src_ip") or "")
        dst = str(event.get("id.resp_h") or event.get("dest_ip") or "")
        sport = str(event.get("id.orig_p") or event.get("src_port") or "")
        dport = str(event.get("id.resp_p") or event.get("dest_port") or "")
        return f"{uid}|{ts}|{src}:{sport}->{dst}:{dport}"

    def push(self, event: Dict[str, Any]) -> bool:
        """
        Pushes a raw or normalized event into the buffer with thread-safe locking.
        Returns True if accepted, False if dropped (duplicate, too late, or overflow).
        """
        with self._lock:
            # 1. Deduplication check
            sig = self._get_event_signature(event)
            if sig in self._seen_signatures:
                self.metrics.record_duplicate(1)
                return False

            if len(self._sig_queue) == self._sig_queue.maxlen:
                oldest = self._sig_queue.popleft()
                self._seen_signatures.discard(oldest)

            self._sig_queue.append(sig)
            self._seen_signatures.add(sig)

            # 2. Extract event timestamp
            ts = float(event.get("ts", 0.0))
            if not ts and "timestamp" in event:
                try:
                    from datetime import datetime
                    ts = datetime.fromisoformat(str(event["timestamp"]).replace("Z", "+00:00")).timestamp()
                except Exception:
                    ts = time.time()

            # 3. Lateness policy check
            if self.current_watermark > 0.0 and ts < (self.current_watermark - self.max_lateness_seconds):
                self.late_events += 1
                self.dropped_late_count += 1
                self.metrics.record_late_event(1)
                return False

            # Monotonic high watermark progression
            if ts > self.current_watermark:
                self.current_watermark = ts

            # 4. Backpressure & Capacity check (drop-oldest policy)
            if len(self._heap) >= self.max_buffer_size:
                # Drop oldest record from heap to make room
                dropped_ts, _, dropped_ev = heapq.heappop(self._heap)
                self.dropped_events_backpressure += 1
                self.dropped_overflow_count += 1
                self.metrics.record_backpressure_drop(1)

            # Push to priority heap (chronological ordering by event ts)
            self._sequence_counter += 1
            heapq.heappush(self._heap, (ts, self._sequence_counter, event))
            self.metrics.set_queue_depth(len(self._heap))
            return True

    def emit_ready(self, watermark_delay: float = 0.0) -> List[Dict[str, Any]]:
        """
        Pulls events whose event timestamp is older than (current_watermark - watermark_delay).
        If watermark_delay == 0.0, emits all currently ordered events.
        """
        with self._lock:
            ready: List[Dict[str, Any]] = []
            cutoff = self.current_watermark - watermark_delay

            while self._heap and self._heap[0][0] <= cutoff:
                _, _, ev = heapq.heappop(self._heap)
                ready.append(ev)

            self.metrics.set_queue_depth(len(self._heap))
            return ready

    def drain_all(self) -> List[Dict[str, Any]]:
        """Emits all remaining events in deterministic timestamp order."""
        with self._lock:
            ready: List[Dict[str, Any]] = []
            while self._heap:
                _, _, ev = heapq.heappop(self._heap)
                ready.append(ev)
            self.metrics.set_queue_depth(0)
            return ready

    def get_accounting_report(self) -> Dict[str, Any]:
        """Returns instantaneous accounting report for buffer operations."""
        with self._lock:
            return {
                "queue_depth": len(self._heap),
                "current_watermark": self.current_watermark,
                "max_buffer_size": self.max_buffer_size,
                "max_lateness_seconds": self.max_lateness_seconds,
                "late_events": self.late_events,
                "dropped_events_backpressure": self.dropped_events_backpressure,
                "duplicates_dropped": self.metrics.duplicate_events,
            }

    def __len__(self) -> int:
        with self._lock:
            return len(self._heap)

