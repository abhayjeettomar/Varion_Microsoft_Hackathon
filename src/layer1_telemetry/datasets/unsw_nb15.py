"""
UNSW-NB15 Dataset Adapter (Layer 1 Milestone 4)
==============================================
Transforms UNSW-NB15 benchmark CSV records into versioned `StandardizedNetworkEventV1`
records with ground-truth annotations and strict identity leakage prevention.
"""

import csv
import math
import os
from typing import Any, Dict, List, Optional, Tuple

from src.layer1_telemetry.contracts.canonical_flow import (
    CorrelationContext,
    EnvelopeMetadata,
    GroundTruthAnnotation,
    MLFeatures,
    NormalizedFlow,
    StandardizedNetworkEventV1,
)
from src.layer1_telemetry.datasets.base import DatasetAdapter
from src.layer1_telemetry.datasets.label_mapper import LabelMapper
from src.layer1_telemetry.normalizers.zeek_normalizer import (
    classify_direction,
    classify_port,
    compute_community_id_v1,
)
from src.layer1_telemetry.normalizers.multi_log_associator import (
    DEFAULT_DNS_CATEGORICAL,
    DEFAULT_DNS_NUMERICAL,
    DEFAULT_HTTP_CATEGORICAL,
    DEFAULT_HTTP_NUMERICAL,
    DEFAULT_SSL_CATEGORICAL,
    DEFAULT_SSL_NUMERICAL,
    DEFAULT_SURICATA_NUMERICAL,
)


class UnswNb15Adapter(DatasetAdapter):
    """
    Adapter for the UNSW-NB15 benchmark dataset (Australian Defence Force Academy).
    """

    def __init__(self):
        super().__init__(dataset_name="UNSW-NB15")

    def load_records(self, file_path: str) -> List[Dict[str, Any]]:
        if not os.path.exists(file_path):
            return []

        records = []
        with open(file_path, "r", encoding="utf-8", errors="replace") as f:
            reader = csv.reader(f)
            headers = next(reader, None)
            if not headers:
                return []
            cleaned_headers = [h.strip() for h in headers]

            for row in reader:
                if not row or len(row) != len(cleaned_headers):
                    continue
                record = {cleaned_headers[i]: row[i].strip() for i in range(len(cleaned_headers))}
                records.append(record)

        return records

    def normalize_record(
        self, raw_row: Dict[str, Any]
    ) -> Tuple[Dict[str, Any], GroundTruthAnnotation]:
        clean = {k.strip(): v for k, v in raw_row.items()}
        # In UNSW-NB15, attack category is in 'attack_cat' (e.g. 'Fuzzers', 'DoS', 'Normal')
        raw_label = clean.get("attack_cat") or clean.get("attack_category") or clean.get("label", "Normal")
        annotation = LabelMapper.map_label("UNSW-NB15", raw_label)
        return clean, annotation

    def _sanitize_float(self, val: Any, default: float = 0.0) -> float:
        try:
            num = float(val)
            if math.isnan(num) or math.isinf(num):
                return default
            return num
        except (ValueError, TypeError):
            return default

    def map_features(
        self, cleaned_row: Dict[str, Any]
    ) -> Tuple[Dict[str, float], Dict[str, str]]:
        duration = max(0.0, self._sanitize_float(cleaned_row.get("dur", 0.0)))
        src_bytes = max(0.0, self._sanitize_float(cleaned_row.get("sbytes", 0.0)))
        dst_bytes = max(0.0, self._sanitize_float(cleaned_row.get("dbytes", 0.0)))
        src_pkts = max(0.0, self._sanitize_float(cleaned_row.get("spkts", 0.0)))
        dst_pkts = max(0.0, self._sanitize_float(cleaned_row.get("dpkts", 0.0)))

        total_bytes = src_bytes + dst_bytes
        total_pkts = src_pkts + dst_pkts

        bytes_asym = (
            round((src_bytes - dst_bytes) / total_bytes, 4) if total_bytes > 0 else 0.0
        )
        pkts_asym = (
            round((src_pkts - dst_pkts) / total_pkts, 4) if total_pkts > 0 else 0.0
        )

        bytes_sec = (
            self._sanitize_float(cleaned_row.get("sload", 0.0)) / 8.0
            if "sload" in cleaned_row
            else (total_bytes / duration if duration > 0 else 0.0)
        )
        pkts_sec = (
            self._sanitize_float(cleaned_row.get("rate", 0.0))
            if "rate" in cleaned_row
            else (total_pkts / duration if duration > 0 else 0.0)
        )

        dst_port = int(self._sanitize_float(cleaned_row.get("dsport", cleaned_row.get("dst_port", 0))))
        port_class = classify_port(dst_port)

        proto = str(cleaned_row.get("proto", "tcp")).lower()
        if proto not in ["tcp", "udp", "icmp"]:
            proto = "tcp"

        service = str(cleaned_row.get("service", "-")).lower()
        if service in ["-", "", "none"]:
            service = "other"

        conn_state = str(cleaned_row.get("state", "FIN")).upper()
        if "CON" in conn_state or "FIN" in conn_state:
            norm_state = "SF"
        elif "INT" in conn_state:
            norm_state = "S0"
        elif "REQ" in conn_state or "RST" in conn_state:
            norm_state = "REJ"
        else:
            norm_state = "OTH"

        numerical: Dict[str, float] = {
            "duration": round(duration, 6),
            "src_bytes": src_bytes,
            "dst_bytes": dst_bytes,
            "total_bytes": total_bytes,
            "src_pkts": src_pkts,
            "dst_pkts": dst_pkts,
            "bytes_asymmetry_ratio": bytes_asym,
            "pkts_asymmetry_ratio": pkts_asym,
            "bytes_per_sec": round(bytes_sec, 2),
            "pkts_per_sec": round(pkts_sec, 2),
            "land": 0.0,
            "missed_bytes": 0.0,
            "count_2s": 1.0,
            "srv_count_2s": 1.0,
            "serror_rate_2s": 1.0 if norm_state == "S0" else 0.0,
            "rerror_rate_2s": 1.0 if norm_state == "REJ" else 0.0,
            "same_srv_rate_2s": 1.0,
            "diff_srv_rate_2s": 0.0,
        }

        numerical.update(DEFAULT_DNS_NUMERICAL)
        numerical.update(DEFAULT_HTTP_NUMERICAL)
        numerical.update(DEFAULT_SSL_NUMERICAL)
        numerical.update(DEFAULT_SURICATA_NUMERICAL)

        categorical: Dict[str, str] = {
            "protocol_type": proto,
            "service": service,
            "conn_state": norm_state,
            "dst_port_class": port_class,
        }
        categorical.update(DEFAULT_DNS_CATEGORICAL)
        categorical.update(DEFAULT_HTTP_CATEGORICAL)
        categorical.update(DEFAULT_SSL_CATEGORICAL)

        return numerical, categorical

    def to_standardized_event(
        self, raw_row: Dict[str, Any]
    ) -> Optional[StandardizedNetworkEventV1]:
        cleaned_row, annotation = self.normalize_record(raw_row)

        src_ip = cleaned_row.get("srcip", "10.40.182.1")
        dst_ip = cleaned_row.get("dstip", "149.171.126.1")
        src_port = int(self._sanitize_float(cleaned_row.get("sport", 49152)))
        dst_port = int(self._sanitize_float(cleaned_row.get("dsport", 80)))
        proto = str(cleaned_row.get("proto", "tcp")).lower()

        try:
            comm_id = compute_community_id_v1(src_ip, dst_ip, src_port, dst_port, proto)
        except Exception:
            comm_id = "1:unavailable"

        numerical, categorical = self.map_features(cleaned_row)

        envelope = EnvelopeMetadata(
            schema_version="1.0.0",
            feature_set_version="3.0.0",
            event_timestamp=str(cleaned_row.get("sttl", "2015-01-22T00:00:00Z")),
            pipeline_mode="benchmark_dataset",
            sensors_contributing=["dataset_adapter"],
            telemetry_types=["flow"],
        )

        corr_context = CorrelationContext(
            community_id=comm_id,
            zeek_uid=str(cleaned_row.get("id", "unsw_flow")),
            src_ip=src_ip,
            src_port=src_port,
            dst_ip=dst_ip,
            dst_port=dst_port,
            network_direction=classify_direction(src_ip, dst_ip),
            raw_ref=f"UNSW-NB15:{annotation.original_label}",
            ground_truth=annotation,
        )

        norm_flow = NormalizedFlow(
            protocol_type=categorical["protocol_type"],
            service=categorical["service"],
            conn_state=categorical["conn_state"],
            duration=numerical["duration"],
            src_bytes=int(numerical["src_bytes"]),
            dst_bytes=int(numerical["dst_bytes"]),
            src_pkts=int(numerical["src_pkts"]),
            dst_pkts=int(numerical["dst_pkts"]),
            missed_bytes=0,
            tcp_history="",
        )

        return StandardizedNetworkEventV1(
            envelope=envelope,
            correlation_context=corr_context,
            normalized_flow=norm_flow,
            ml_features=MLFeatures(numerical=numerical, categorical=categorical),
        )
