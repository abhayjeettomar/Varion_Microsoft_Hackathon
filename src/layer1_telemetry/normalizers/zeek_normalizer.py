"""
Zeek Normalizer & Event-Time Behavioral Feature Builder (Layer 1)
=================================================================
Translates parsed Zeek `conn.log` dictionaries into versioned
`StandardizedNetworkEventV1` objects, computing:
1. Community ID v1 flow hash (for cross-sensor correlation with Suricata).
2. Network directionality (INTERNAL_LATERAL, INTERNAL_TO_EXTERNAL, etc.).
3. Stateless flow kinematics (byte/packet ratios, rates, port classes).
4. Event-time 2-second sliding window behavioral metrics (`count_2s`, `serror_rate_2s`,
   `same_srv_rate_2s`, `diff_srv_rate_2s`) using packet timestamps (`ts`).
"""

import base64
import hashlib
import ipaddress
import os
import socket
import struct
from collections import deque
from datetime import datetime, timezone
from typing import Any, Deque, Dict, List, Tuple

from src.layer1_telemetry.contracts.canonical_flow import (
    CorrelationContext,
    EnvelopeMetadata,
    MLFeatures,
    NormalizedFlow,
    StandardizedNetworkEventV1,
)

PROTO_NUM_MAP = {"icmp": 1, "tcp": 6, "udp": 17}
SYN_ERROR_STATES = {"S0", "S1", "S2", "S3"}
REJ_ERROR_STATES = {"REJ", "RSTO", "RSTR"}


def compute_community_id_v1(
    src_ip: str, dst_ip: str, src_port: int, dst_port: int, proto: str, seed: int = 0
) -> str:
    """Computes deterministic Community ID v1 SHA1 flow hash."""
    try:
        ip1 = socket.inet_aton(src_ip)
        ip2 = socket.inet_aton(dst_ip)
    except OSError:
        ip1 = b"\x00\x00\x00\x00"
        ip2 = b"\x00\x00\x00\x00"

    p1 = int(src_port)
    p2 = int(dst_port)
    proto_num = PROTO_NUM_MAP.get(proto.lower(), 0)

    if (ip1, p1) > (ip2, p2):
        ip1, ip2 = ip2, ip1
        p1, p2 = p2, p1

    buf = (
        struct.pack("!H", seed)
        + ip1
        + ip2
        + struct.pack("!BBHH", proto_num, 0, p1, p2)
    )
    digest = base64.b64encode(hashlib.sha1(buf).digest()).decode("ascii")
    return f"1:{digest}"


def classify_direction(src_ip: str, dst_ip: str) -> str:
    try:
        src_priv = ipaddress.ip_address(src_ip).is_private
        dst_priv = ipaddress.ip_address(dst_ip).is_private
        if src_priv and dst_priv:
            return "INTERNAL_LATERAL"
        if src_priv and not dst_priv:
            return "INTERNAL_TO_EXTERNAL"
        if not src_priv and dst_priv:
            return "EXTERNAL_TO_INTERNAL"
    except ValueError:
        pass
    return "EXTERNAL_ONLY"


def classify_port(port: int) -> str:
    if 0 <= port <= 1023:
        return "WELL_KNOWN_0_1023"
    if 1024 <= port <= 49151:
        return "REGISTERED_1024_49151"
    return "EPHEMERAL_49152_65535"


class ZeekNormalizer:
    """
    Normalizes parsed Zeek records into `StandardizedNetworkEventV1` and maintains
    a deterministic 2-second event-time sliding window for behavioral features.
    """
    def __init__(self, window_seconds: float = 2.0):
        self.window_seconds = window_seconds
        # Stores tuples: (ts_float, src_ip, dst_ip, service, conn_state)
        self._window: Deque[Tuple[float, str, str, str, str]] = deque()

    def _update_and_query_window(
        self, ts: float, dst_ip: str, service: str, conn_state: str, src_ip: str
    ) -> Dict[str, float]:
        cutoff = ts - self.window_seconds
        while self._window and self._window[0][0] < cutoff:
            self._window.popleft()

        self._window.append((ts, src_ip, dst_ip, service, conn_state))

        same_host = [w for w in self._window if w[2] == dst_ip]
        same_srv = [w for w in self._window if w[3] == service]

        count_2s = len(same_host)
        srv_count_2s = len(same_srv)

        serror_rate = (
            sum(1 for w in same_host if w[4] in SYN_ERROR_STATES) / count_2s
            if count_2s > 0 else 0.0
        )
        rerror_rate = (
            sum(1 for w in same_host if w[4] in REJ_ERROR_STATES) / count_2s
            if count_2s > 0 else 0.0
        )
        same_srv_rate = (
            sum(1 for w in same_host if w[3] == service) / count_2s
            if count_2s > 0 else 0.0
        )
        diff_srv_rate = 1.0 - same_srv_rate if count_2s > 0 else 0.0

        return {
            "count_2s": float(count_2s),
            "srv_count_2s": float(srv_count_2s),
            "serror_rate_2s": round(serror_rate, 4),
            "rerror_rate_2s": round(rerror_rate, 4),
            "same_srv_rate_2s": round(same_srv_rate, 4),
            "diff_srv_rate_2s": round(diff_srv_rate, 4),
        }

    def normalize_record(self, raw: Dict[str, Any]) -> StandardizedNetworkEventV1:
        ts_float = float(raw["ts"])
        iso_ts = datetime.fromtimestamp(ts_float, tz=timezone.utc).isoformat()

        src_ip = str(raw["id.orig_h"])
        src_port = int(raw["id.orig_p"])
        dst_ip = str(raw["id.resp_h"])
        dst_port = int(raw["id.resp_p"])
        proto = str(raw.get("proto", "tcp")).lower()
        service = str(raw.get("service", f"port_{dst_port}")).lower()
        conn_state = str(raw.get("conn_state", "OTH")).upper()

        duration = max(0.0, float(raw.get("duration", 0.0) or 0.0))
        src_bytes = max(0, int(raw.get("orig_bytes", 0) or 0))
        dst_bytes = max(0, int(raw.get("resp_bytes", 0) or 0))
        src_pkts = max(0, int(raw.get("orig_pkts", 0) or 0))
        dst_pkts = max(0, int(raw.get("resp_pkts", 0) or 0))
        missed_bytes = max(0, int(raw.get("missed_bytes", 0) or 0))
        history = str(raw.get("history", ""))

        community_id = str(
            raw.get("community_id")
            or compute_community_id_v1(src_ip, dst_ip, src_port, dst_port, proto)
        )

        total_bytes = src_bytes + dst_bytes
        total_pkts = src_pkts + dst_pkts
        bytes_asym = (src_bytes - dst_bytes) / (total_bytes + 1.0)
        pkts_asym = (src_pkts - dst_pkts) / (total_pkts + 1.0)
        bytes_per_sec = total_bytes / duration if duration > 0 else float(total_bytes)
        pkts_per_sec = total_pkts / duration if duration > 0 else float(total_pkts)
        land = 1.0 if (src_ip == dst_ip and src_port == dst_port) else 0.0

        win_feats = self._update_and_query_window(
            ts_float, dst_ip, service, conn_state, src_ip
        )

        numerical_features = {
            "duration": round(duration, 6),
            "src_bytes": float(src_bytes),
            "dst_bytes": float(dst_bytes),
            "total_bytes": float(total_bytes),
            "src_pkts": float(src_pkts),
            "dst_pkts": float(dst_pkts),
            "bytes_asymmetry_ratio": round(bytes_asym, 4),
            "pkts_asymmetry_ratio": round(pkts_asym, 4),
            "bytes_per_sec": round(bytes_per_sec, 2),
            "pkts_per_sec": round(pkts_per_sec, 2),
            "land": land,
            "missed_bytes": float(missed_bytes),
            **win_feats,
        }

        categorical_features = {
            "protocol_type": proto,
            "service": service,
            "conn_state": conn_state,
            "dst_port_class": classify_port(dst_port),
        }

        return StandardizedNetworkEventV1(
            envelope=EnvelopeMetadata(event_timestamp=iso_ts),
            correlation_context=CorrelationContext(
                community_id=community_id,
                zeek_uid=str(raw["uid"]),
                src_ip=src_ip,
                src_port=src_port,
                dst_ip=dst_ip,
                dst_port=dst_port,
                network_direction=classify_direction(src_ip, dst_ip),
                raw_ref=str(raw.get("_raw_ref", "conn.log")),
            ),
            normalized_flow=NormalizedFlow(
                protocol_type=proto,
                service=service,
                conn_state=conn_state,
                duration=duration,
                src_bytes=src_bytes,
                dst_bytes=dst_bytes,
                src_pkts=src_pkts,
                dst_pkts=dst_pkts,
                missed_bytes=missed_bytes,
                tcp_history=history,
            ),
            ml_features=MLFeatures(
                categorical=categorical_features,
                numerical=numerical_features,
            ),
        )

    def normalize_batch(
        self, records: List[Dict[str, Any]], output_jsonl: str = ""
    ) -> List[StandardizedNetworkEventV1]:
        # Sort by packet timestamp for deterministic event-time windowing
        sorted_records = sorted(records, key=lambda r: float(r.get("ts", 0.0)))
        events = [self.normalize_record(r) for r in sorted_records]

        if output_jsonl:
            os.makedirs(os.path.dirname(output_jsonl), exist_ok=True)
            with open(output_jsonl, "w", encoding="utf-8") as f:
                for ev in events:
                    f.write(ev.model_dump_json() + "\n")
        return events
