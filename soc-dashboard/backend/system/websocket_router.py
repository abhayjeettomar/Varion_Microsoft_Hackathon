"""
system/websocket_router.py
--------------------------
WebSocket endpoints for real-time telemetry and incident streaming in Project VARION.

Endpoints:
  - /ws/telemetry: Streams live normalized flows, detection verdicts, EPS, and inference latency.
  - /ws/incidents: Streams real-time incident state changes, lifecycle transitions, and triage annotations.
"""

from datetime import datetime, timezone
import json
import logging
from fastapi import APIRouter, WebSocket, WebSocketDisconnect

from services.websocket_manager import ws_manager

logger = logging.getLogger("varion.websocket_router")
router = APIRouter(tags=["WebSockets"])


@router.websocket("/ws/telemetry")
async def websocket_telemetry_endpoint(websocket: WebSocket):
    """
    WebSocket endpoint for real-time telemetry streaming.
    Streams coalesced detection batches, current throughput EPS, and inference latency percentiles.
    Supports client-side ping/pong heartbeat messages.
    """
    conn = await ws_manager.register("telemetry", websocket)
    try:
        while True:
            # Listen for client frames (e.g. heartbeat ping, filter changes)
            text = await websocket.receive_text()
            try:
                data = json.loads(text)
                msg_type = data.get("type", "")
                if msg_type == "ping":
                    await conn.enqueue({
                        "type": "pong",
                        "timestamp": datetime.now(timezone.utc).isoformat(),
                    })
            except Exception:
                pass
    except (WebSocketDisconnect, ConnectionResetError):
        pass
    except Exception as e:
        logger.debug("WebSocket telemetry client exception: %s", e)
    finally:
        await ws_manager.unregister("telemetry", conn)


@router.websocket("/ws/incidents")
async def websocket_incidents_endpoint(websocket: WebSocket):
    """
    WebSocket endpoint for real-time incident streaming.
    Streams active incident state transitions (OPEN -> INVESTIGATING -> RESOLVED -> CLOSED),
    correlation cluster updates, and audit log entries.
    """
    conn = await ws_manager.register("incidents", websocket)
    try:
        while True:
            text = await websocket.receive_text()
            try:
                data = json.loads(text)
                msg_type = data.get("type", "")
                if msg_type == "ping":
                    await conn.enqueue({
                        "type": "pong",
                        "timestamp": datetime.now(timezone.utc).isoformat(),
                    })
            except Exception:
                pass
    except (WebSocketDisconnect, ConnectionResetError):
        pass
    except Exception as e:
        logger.debug("WebSocket incidents client exception: %s", e)
    finally:
        await ws_manager.unregister("incidents", conn)
