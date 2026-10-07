"""
CSE-CIC-IDS2018 Dataset Adapter (Layer 1 Milestone 4)
=====================================================
Transforms CSE-CIC-IDS2018 benchmark CSV records into versioned `StandardizedNetworkEventV1`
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


class CseCicIds2018Adapter(DatasetAdapter):
    """
    Adapter for the CSE-CIC-IDS2018 benchmark dataset (Communications Security Establishment & UNB).
    """

    def __init__(self):
        super().__init__(dataset_name="CSE-CIC-IDS2018")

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
        raw_label = clean.get("Label") or clean.get("label", "Benign")
        annotation = LabelMapper.map_label("CSE-CIC-IDS2018", raw_label)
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
        # In 2018, duration is Flow Duration (in microseconds)
        raw_duration = self._sanitize_float(cleaned_row.get("Flow Duration", 0.0))
        duration = max(0.0, raw_duration / 1_000_000.0)

        src_pkts = max(0.0, self._sanitize_float(cleaned_row.get("Tot Fwd Pkts", 0.0)))
        dst_pkts = max(0.0, self._sanitize_float(cleaned_row.get("Tot Bwd Pkts", 0.0)))
        src_bytes = max(0.0, self._sanitize_float(cleaned_row.get("TotLen Fwd Pkts", 0.0)))
        dst_bytes = max(0.0, self._sanitize_float(cleaned_row.get("TotLen Bwd Pkts", 0.0)))

        total_bytes = src_bytes + dst_bytes
        total_pkts = src_pkts + dst_pkts

        bytes_asym = (
            round((src_bytes - dst_bytes) / total_bytes, 4) if total_bytes > 0 else 0.0
        )
        pkts_asym = (
            round((src_pkts - dst_pkts) / total_pkts, 4) if total_pkts > 0 else 0.0
        )

        bytes_sec = (
            self._sanitize_float(cleaned_row.get("Flow Byts/s", 0.0))
            if "Flow Byts/s" in cleaned_row
            else (total_bytes / duration if duration > 0 else 0.0)
        )
        pkts_sec = (
            self._sanitize_float(cleaned_row.get("Flow Pkts/s", 0.0))
            if "Flow Pkts/s" in cleaned_row
            else (total_pkts / duration if duration > 0 else 0.0)
        )

        dst_port = int(self._sanitize_float(cleaned_row.get("Dst Port", 0)))
        port_class = classify_port(dst_port)

        proto_num = int(self._sanitize_float(cleaned_row.get("Protocol", 6)))
        proto_str = "tcp" if proto_num == 6 else ("udp" if proto_num == 17 else "icmp")

        port_service_map = {
            80: "http",
            443: "ssl",
            53: "dns",
            21: "ftp",
            22: "ssh",
            23: "telnet",
        }
        service = port_service_map.get(dst_port, f"port_{dst_port}")

        syn_flag = self._sanitize_float(cleaned_row.get("SYN Flag Cnt", 0.0))
        ack_flag = self._sanitize_float(cleaned_row.get("ACK Flag Cnt", 0.0))
        rst_flag = self._sanitize_float(cleaned_row.get("RST Flag Cnt", 0.0))

        if rst_flag > 0:
            conn_state = "REJ"
        elif syn_flag > 0 and ack_flag == 0:
            conn_state = "S0"
        else:
            conn_state = "SF"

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
            "serror_rate_2s": 1.0 if conn_state == "S0" else 0.0,
            "rerror_rate_2s": 1.0 if conn_state == "REJ" else 0.0,
            "same_srv_rate_2s": 1.0,
            "diff_srv_rate_2s": 0.0,
        }

        numerical.update(DEFAULT_DNS_NUMERICAL)
        numerical.update(DEFAULT_HTTP_NUMERICAL)
        numerical.update(DEFAULT_SSL_NUMERICAL)
        numerical.update(DEFAULT_SURICATA_NUMERICAL)

        categorical: Dict[str, str] = {
            "protocol_type": proto_str,
            "service": service,
            "conn_state": conn_state,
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

        dst_port = int(self._sanitize_float(cleaned_row.get("Dst Port", 80)))
        src_port = 49152
        src_ip = "192.168.10.50"
        dst_ip = "172.16.0.1"
        proto = "tcp"

        try:
            comm_id = compute_community_id_v1(src_ip, dst_ip, src_port, dst_port, proto)
        except Exception:
            comm_id = "1:unavailable"

        numerical, categorical = self.map_features(cleaned_row)

        envelope = EnvelopeMetadata(
            schema_version="1.0.0",
            feature_set_version="3.0.0",
            event_timestamp=str(cleaned_row.get("Timestamp", "2018-02-14T00:00:00Z")),
            pipeline_mode="benchmark_dataset",
            sensors_contributing=["dataset_adapter"],
            telemetry_types=["flow"],
        )

        corr_context = CorrelationContext(
            community_id=comm_id,
            zeek_uid=f"cic2018_{dst_port}",
            src_ip=src_ip,
            src_port=src_port,
            dst_ip=dst_ip,
            dst_port=dst_port,
            network_direction="INTERNAL_LATERAL",
            raw_ref=f"CSE-CIC-IDS2018:{annotation.original_label}",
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
