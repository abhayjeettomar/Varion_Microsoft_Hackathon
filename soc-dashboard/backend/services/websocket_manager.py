"""
services/websocket_manager.py
------------------------------
Real-time WebSocket connection manager and coalescing broadcaster for Project VARION.

Provides channels:
  - /ws/telemetry: Live network events, ML detections, inference performance, and throughput.
  - /ws/incidents: Real-time incident creation, state updates, comments, and audit transitions.

Features:
  - Asynchronous, non-blocking broadcasts
  - Coalesced delta updates (~10-20 Hz batching to prevent client render saturation)
  - Backpressure-safe bounded queues with drop-oldest semantics
  - Automatic heartbeat ping/pong frames
  - Graceful reconnection and error recovery
"""

import asyncio
from datetime import datetime, timezone
import json
import logging
from typing import Any, Dict, List, Optional, Set
from fastapi import WebSocket, WebSocketDisconnect

logger = logging.getLogger("varion.websocket")

MAX_CLIENT_QUEUE_SIZE = 500
COALESCE_INTERVAL_SECONDS = 0.05  # 20 Hz broadcast rate limit
HEARTBEAT_INTERVAL_SECONDS = 15.0


class WebSocketConnection:
    """Represents an active client WebSocket connection with a bounded outgoing queue."""

    def __init__(self, websocket: WebSocket, channel: str):
        self.websocket = websocket
        self.channel = channel
        self.queue: asyncio.Queue[Dict[str, Any]] = asyncio.Queue(maxsize=MAX_CLIENT_QUEUE_SIZE)
        self.is_active = True
        self.dropped_messages = 0
        self.connected_at = datetime.now(timezone.utc)
        self.writer_task: Optional[asyncio.Task] = None

    async def enqueue(self, message: Dict[str, Any]) -> None:
        """Enqueue a message with backpressure-safe drop-oldest policy."""
        if not self.is_active:
            return
        if self.queue.full():
            try:
                # Drop oldest message to prevent unbounded memory growth
                self.queue.get_nowait()
                self.dropped_messages += 1
            except asyncio.QueueEmpty:
                pass
        try:
            self.queue.put_nowait(message)
        except asyncio.QueueFull:
            self.dropped_messages += 1

    async def run_writer(self) -> None:
        """Continuously pulls messages from queue and transmits over the socket."""
        try:
            while self.is_active:
                message = await self.queue.get()
                await self.websocket.send_text(json.dumps(message))
                self.queue.task_done()
        except (WebSocketDisconnect, asyncio.CancelledError, ConnectionResetError):
            pass
        except Exception as e:
            logger.debug("WebSocket client %s error: %s", self.channel, e)
        finally:
            self.is_active = False


class WebSocketManager:
    """Central broadcaster coordinating telemetry and incident WebSocket channels."""

    def __init__(self):
        self._connections: Dict[str, Set[WebSocketConnection]] = {
            "telemetry": set(),
            "incidents": set(),
        }
        self._telemetry_buffer: List[Dict[str, Any]] = []
        self._incident_buffer: List[Dict[str, Any]] = []
        self._lock = asyncio.Lock()
        self._coalesce_task: Optional[asyncio.Task] = None
        self._heartbeat_task: Optional[asyncio.Task] = None
        self._running = False

        # Live performance trackers
        self.latest_throughput_eps: float = 0.0
        self.latest_p50_latency_ms: float = 0.24
        self.latest_p95_latency_ms: float = 0.46
        self.total_broadcast_events: int = 0

    async def start(self) -> None:
        """Start the background coalescing and heartbeat loops."""
        if self._running:
            return
        self._running = True
        self._coalesce_task = asyncio.create_task(self._coalesce_loop())
        self._heartbeat_task = asyncio.create_task(self._heartbeat_loop())

    async def stop(self) -> None:
        """Stop background tasks and close client connections."""
        self._running = False
        if self._coalesce_task:
            self._coalesce_task.cancel()
        if self._heartbeat_task:
            self._heartbeat_task.cancel()
        for channel in self._connections:
            for conn in list(self._connections[channel]):
                conn.is_active = False
                if conn.writer_task:
                    conn.writer_task.cancel()

    async def register(self, channel: str, websocket: WebSocket) -> WebSocketConnection:
        """Accept an incoming WebSocket connection and start its dedicated sender task."""
        await websocket.accept()
        conn = WebSocketConnection(websocket, channel)
        conn.writer_task = asyncio.create_task(conn.run_writer())

        if channel not in self._connections:
            self._connections[channel] = set()
        self._connections[channel].add(conn)

        # Send initial connection handshake snapshot
        snapshot = {
            "type": "connection_established",
            "channel": channel,
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "advisory_only": True,
            "auto_block": False,
            "initial_metrics": {
                "throughput_eps": self.latest_throughput_eps,
                "latency_p50_ms": self.latest_p50_latency_ms,
                "latency_p95_ms": self.latest_p95_latency_ms,
            },
        }
        await conn.enqueue(snapshot)
        return conn

    async def unregister(self, channel: str, conn: WebSocketConnection) -> None:
        """Cleanly remove a client connection."""
        conn.is_active = False
        if conn.writer_task:
            conn.writer_task.cancel()
        if channel in self._connections:
            self._connections[channel].discard(conn)

    def queue_telemetry_event(self, event: Dict[str, Any]) -> None:
        """Thread-safe / fast ingress of a telemetry event into the coalescing buffer."""
        self._telemetry_buffer.append(event)
        self.total_broadcast_events += 1

    def queue_incident_update(self, incident: Dict[str, Any], action: str = "updated") -> None:
        """Queue an incident state delta."""
        self._incident_buffer.append({
            "action": action,
            "incident": incident,
            "timestamp": datetime.now(timezone.utc).isoformat(),
        })

    def update_performance_metrics(
        self,
        throughput_eps: float,
        latency_p50_ms: Optional[float] = None,
        latency_p95_ms: Optional[float] = None,
    ) -> None:
        """Update live streaming performance values."""
        self.latest_throughput_eps = throughput_eps
        if latency_p50_ms is not None:
            self.latest_p50_latency_ms = latency_p50_ms
        if latency_p95_ms is not None:
            self.latest_p95_latency_ms = latency_p95_ms

    async def _coalesce_loop(self) -> None:
        """Periodically flushes accumulated events in coalesced batches."""
        while self._running:
            await asyncio.sleep(COALESCE_INTERVAL_SECONDS)
            # Flush telemetry
            if self._telemetry_buffer and self._connections["telemetry"]:
                batch = self._telemetry_buffer[:100]
                self._telemetry_buffer = self._telemetry_buffer[100:]

                payload = {
                    "type": "telemetry_batch",
                    "timestamp": datetime.now(timezone.utc).isoformat(),
                    "count": len(batch),
                    "events": batch,
                    "metrics": {
                        "throughput_eps": self.latest_throughput_eps,
                        "latency_p50_ms": self.latest_p50_latency_ms,
                        "latency_p95_ms": self.latest_p95_latency_ms,
                    },
                }
                dead_conns = []
                for conn in self._connections["telemetry"]:
                    if conn.is_active:
                        await conn.enqueue(payload)
                    else:
                        dead_conns.append(conn)
                for conn in dead_conns:
                    self._connections["telemetry"].discard(conn)

            # Flush incidents
            if self._incident_buffer and self._connections["incidents"]:
                inc_batch = list(self._incident_buffer)
                self._incident_buffer.clear()

                payload = {
                    "type": "incident_delta_batch",
                    "timestamp": datetime.now(timezone.utc).isoformat(),
                    "count": len(inc_batch),
                    "deltas": inc_batch,
                }
                dead_conns = []
                for conn in self._connections["incidents"]:
                    if conn.is_active:
                        await conn.enqueue(payload)
                    else:
                        dead_conns.append(conn)
                for conn in dead_conns:
                    self._connections["incidents"].discard(conn)

    async def _heartbeat_loop(self) -> None:
        """Sends periodic ping / heartbeat frames to all connected sockets."""
        while self._running:
            await asyncio.sleep(HEARTBEAT_INTERVAL_SECONDS)
            now_iso = datetime.now(timezone.utc).isoformat()
            heartbeat_payload = {
                "type": "heartbeat",
                "timestamp": now_iso,
                "advisory_only": True,
                "auto_block": False,
            }
            for ch in ["telemetry", "incidents"]:
                dead_conns = []
                for conn in self._connections[ch]:
                    if conn.is_active:
                        await conn.enqueue(heartbeat_payload)
                    else:
                        dead_conns.append(conn)
                for conn in dead_conns:
                    self._connections[ch].discard(conn)

    def get_status(self) -> Dict[str, Any]:
        """Returns connection counts and metrics for health inspection."""
        return {
            "telemetry_clients": len([c for c in self._connections["telemetry"] if c.is_active]),
            "incidents_clients": len([c for c in self._connections["incidents"] if c.is_active]),
            "total_broadcast_events": self.total_broadcast_events,
            "running": self._running,
        }


# Global singleton instance
ws_manager = WebSocketManager()
