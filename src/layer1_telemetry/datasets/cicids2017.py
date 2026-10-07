"""
CIC-IDS2017 Dataset Adapter (Layer 1 Milestone 4)
=================================================
Transforms CIC-IDS2017 benchmark CSV records into versioned `StandardizedNetworkEventV1`
records with ground-truth annotations and strict identity leakage prevention.
"""

import csv
import io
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

# Standard default features for features not present in benchmark CSV
from src.layer1_telemetry.normalizers.multi_log_associator import (
    DEFAULT_DNS_CATEGORICAL,
    DEFAULT_DNS_NUMERICAL,
    DEFAULT_HTTP_CATEGORICAL,
    DEFAULT_HTTP_NUMERICAL,
    DEFAULT_SSL_CATEGORICAL,
    DEFAULT_SSL_NUMERICAL,
    DEFAULT_SURICATA_NUMERICAL,
)


class CicIds2017Adapter(DatasetAdapter):
    """
    Adapter for the CIC-IDS2017 benchmark dataset (ISCX / University of New Brunswick).
    """

    def __init__(self):
        super().__init__(dataset_name="CIC-IDS2017")

    def load_records(self, file_path: str) -> List[Dict[str, Any]]:
        """Reads CSV file, stripping extraneous leading/trailing whitespace from header names."""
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
        """Normalizes raw dictionary keys and extracts ground-truth annotation."""
        clean = {k.strip(): v for k, v in raw_row.items()}
        raw_label = clean.get("Label") or clean.get("label", "BENIGN")
        annotation = LabelMapper.map_label("CIC-IDS2017", raw_label)
        return clean, annotation

    def _sanitize_float(self, val: Any, default: float = 0.0) -> float:
        """Safely parses float and guards against NaN / Infinity values."""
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
        """
        Maps CIC-IDS2017 columns to Layer 1 behavioral features.
        GUARANTEE: No IP, MAC, timestamp, flow ID, or raw label enters these dictionaries.
        """
        # Duration: CIC-IDS2017 is in microseconds -> convert to seconds
        raw_duration = self._sanitize_float(cleaned_row.get("Flow Duration", 0.0))
        duration = max(0.0, raw_duration / 1_000_000.0)

        src_pkts = max(0.0, self._sanitize_float(cleaned_row.get("Total Fwd Packets", 0.0)))
        dst_pkts = max(0.0, self._sanitize_float(cleaned_row.get("Total Backward Packets", 0.0)))
        src_bytes = max(0.0, self._sanitize_float(cleaned_row.get("Total Length of Fwd Packets", 0.0)))
        dst_bytes = max(0.0, self._sanitize_float(cleaned_row.get("Total Length of Bwd Packets", 0.0)))

        total_bytes = src_bytes + dst_bytes
        total_pkts = src_pkts + dst_pkts

        # Asymmetry ratios
        bytes_asym = (
            round((src_bytes - dst_bytes) / total_bytes, 4) if total_bytes > 0 else 0.0
        )
        pkts_asym = (
            round((src_pkts - dst_pkts) / total_pkts, 4) if total_pkts > 0 else 0.0
        )

        # Rates
        bytes_sec = (
            self._sanitize_float(cleaned_row.get("Flow Bytes/s", 0.0))
            if "Flow Bytes/s" in cleaned_row
            else (total_bytes / duration if duration > 0 else 0.0)
        )
        pkts_sec = (
            self._sanitize_float(cleaned_row.get("Flow Packets/s", 0.0))
            if "Flow Packets/s" in cleaned_row
            else (total_pkts / duration if duration > 0 else 0.0)
        )

        dst_port = int(self._sanitize_float(cleaned_row.get("Destination Port", 0)))
        port_class = classify_port(dst_port)

        # Protocol mapping
        proto_num = int(self._sanitize_float(cleaned_row.get("Protocol", 6)))
        if proto_num == 6:
            proto_str = "tcp"
        elif proto_num == 17:
            proto_str = "udp"
        elif proto_num == 1:
            proto_str = "icmp"
        else:
            proto_str = "tcp"

        # Service derivation
        port_service_map = {
            80: "http",
            443: "ssl",
            53: "dns",
            21: "ftp",
            22: "ssh",
            23: "telnet",
            25: "smtp",
        }
        service = port_service_map.get(dst_port, f"port_{dst_port}")

        # Connection state derivation from TCP flags
        syn_flag = self._sanitize_float(cleaned_row.get("SYN Flag Count", 0.0))
        ack_flag = self._sanitize_float(cleaned_row.get("ACK Flag Count", 0.0))
        fin_flag = self._sanitize_float(cleaned_row.get("FIN Flag Count", 0.0))
        rst_flag = self._sanitize_float(cleaned_row.get("RST Flag Count", 0.0))

        if rst_flag > 0:
            conn_state = "REJ"
        elif syn_flag > 0 and ack_flag == 0:
            conn_state = "S0"
        elif fin_flag > 0 or ack_flag > 0:
            conn_state = "SF"
        else:
            conn_state = "OTH"

        # Check for LAND condition
        src_ip = cleaned_row.get("Source IP", "")
        dest_ip = cleaned_row.get("Destination IP", "")
        src_port = int(self._sanitize_float(cleaned_row.get("Source Port", 0)))
        land = 1.0 if (src_ip and dest_ip and src_ip == dest_ip and src_port == dst_port) else 0.0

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
            "land": land,
            "missed_bytes": 0.0,
            # Sliding window defaults (static benchmark record)
            "count_2s": 1.0,
            "srv_count_2s": 1.0,
            "serror_rate_2s": 1.0 if conn_state == "S0" else 0.0,
            "rerror_rate_2s": 1.0 if conn_state == "REJ" else 0.0,
            "same_srv_rate_2s": 1.0,
            "diff_srv_rate_2s": 0.0,
        }

        # Add uniform protocol & security defaults to guarantee 57 features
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

        src_ip = cleaned_row.get("Source IP", "192.168.10.50")
        dst_ip = cleaned_row.get("Destination IP", "172.16.0.1")
        src_port = int(self._sanitize_float(cleaned_row.get("Source Port", 49152)))
        dst_port = int(self._sanitize_float(cleaned_row.get("Destination Port", 80)))
        proto_num = int(self._sanitize_float(cleaned_row.get("Protocol", 6)))
        proto = "tcp" if proto_num == 6 else ("udp" if proto_num == 17 else "icmp")

        # Deterministic Community ID v1 for correlation context
        try:
            comm_id = compute_community_id_v1(src_ip, dst_ip, src_port, dst_port, proto)
        except Exception:
            comm_id = "1:unavailable"

        # Timestamp or ISO string
        timestamp = cleaned_row.get("Timestamp", "2017-07-07T12:00:00Z")
        direction = classify_direction(src_ip, dst_ip)

        numerical, categorical = self.map_features(cleaned_row)

        envelope = EnvelopeMetadata(
            schema_version="1.0.0",
            feature_set_version="3.0.0",
            event_timestamp=timestamp,
            pipeline_mode="benchmark_dataset",
            sensors_contributing=["dataset_adapter"],
            telemetry_types=["flow"],
        )

        flow_id = cleaned_row.get("Flow ID", "dataset_flow")
        corr_context = CorrelationContext(
            community_id=comm_id,
            zeek_uid=str(flow_id),
            src_ip=src_ip,
            src_port=src_port,
            dst_ip=dst_ip,
            dst_port=dst_port,
            network_direction=direction,
            raw_ref=f"CIC-IDS2017:{annotation.original_label}",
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

        ml_features = MLFeatures(
            numerical=numerical,
            categorical=categorical,
        )

        return StandardizedNetworkEventV1(
            envelope=envelope,
            correlation_context=corr_context,
            normalized_flow=norm_flow,
            ml_features=ml_features,
        )
