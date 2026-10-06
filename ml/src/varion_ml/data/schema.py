"""
Feature schema generator and validator (Phase 3).
Defines feature roles, data types, units, and allowed physical ranges.
Writes feature_schema.json for consumption by Layer 1 and Phase 13 serving API.
"""

import json
from pathlib import Path
from typing import Any, Dict, List

from varion_ml.logging_utils import logger


NETFLOW_FIELD_METADATA = {
    "L4_SRC_PORT": {"role": "port_feature", "dtype": "int", "units": "port_number", "desc": "Layer 4 transport source port"},
    "L4_DST_PORT": {"role": "port_feature", "dtype": "int", "units": "port_number", "desc": "Layer 4 transport destination port"},
    "PROTOCOL": {"role": "categorical_feature", "dtype": "int", "units": "iana_protocol_num", "desc": "IP protocol number (e.g. 6=TCP, 17=UDP)"},
    "L7_PROTO": {"role": "categorical_feature", "dtype": "float", "units": "l7_proto_id", "desc": "Layer 7 application protocol identifier"},
    "IN_BYTES": {"role": "numeric_feature", "dtype": "float", "units": "bytes", "desc": "Incoming bytes from source to destination"},
    "IN_PKTS": {"role": "numeric_feature", "dtype": "float", "units": "packets", "desc": "Incoming packets from source to destination"},
    "OUT_BYTES": {"role": "numeric_feature", "dtype": "float", "units": "bytes", "desc": "Outgoing bytes from destination to source"},
    "OUT_PKTS": {"role": "numeric_feature", "dtype": "float", "units": "packets", "desc": "Outgoing packets from destination to source"},
    "TCP_FLAGS": {"role": "numeric_feature", "dtype": "int", "units": "bitmask", "desc": "Cumulative TCP control flags observed in flow"},
    "CLIENT_TCP_FLAGS": {"role": "numeric_feature", "dtype": "int", "units": "bitmask", "desc": "TCP flags sent by client initiator"},
    "SERVER_TCP_FLAGS": {"role": "numeric_feature", "dtype": "int", "units": "bitmask", "desc": "TCP flags sent by server responder"},
    "FLOW_DURATION_MILLISECONDS": {"role": "numeric_feature", "dtype": "float", "units": "milliseconds", "desc": "Total flow duration"},
    "DURATION_IN": {"role": "numeric_feature", "dtype": "float", "units": "milliseconds", "desc": "Client-to-server active transmission duration"},
    "DURATION_OUT": {"role": "numeric_feature", "dtype": "float", "units": "milliseconds", "desc": "Server-to-client active transmission duration"},
    "MIN_TTL": {"role": "numeric_feature", "dtype": "int", "units": "hops", "desc": "Minimum observed IP Time-To-Live"},
    "MAX_TTL": {"role": "numeric_feature", "dtype": "int", "units": "hops", "desc": "Maximum observed IP Time-To-Live"},
    "LONGEST_FLOW_PKT": {"role": "numeric_feature", "dtype": "float", "units": "bytes", "desc": "Largest packet size observed in flow"},
    "SHORTEST_FLOW_PKT": {"role": "numeric_feature", "dtype": "float", "units": "bytes", "desc": "Smallest packet size observed in flow"},
    "MIN_IP_PKT_LEN": {"role": "numeric_feature", "dtype": "float", "units": "bytes", "desc": "Minimum IP packet header + payload length"},
    "MAX_IP_PKT_LEN": {"role": "numeric_feature", "dtype": "float", "units": "bytes", "desc": "Maximum IP packet header + payload length"},
    "SRC_TO_DST_SECOND_BYTES": {"role": "numeric_feature", "dtype": "float", "units": "bytes_per_sec", "desc": "Source to destination byte rate"},
    "DST_TO_SRC_SECOND_BYTES": {"role": "numeric_feature", "dtype": "float", "units": "bytes_per_sec", "desc": "Destination to source byte rate"},
    "RETRANSMITTED_IN_BYTES": {"role": "numeric_feature", "dtype": "float", "units": "bytes", "desc": "Retransmitted incoming bytes"},
    "RETRANSMITTED_IN_PKTS": {"role": "numeric_feature", "dtype": "float", "units": "packets", "desc": "Retransmitted incoming packets"},
    "RETRANSMITTED_OUT_BYTES": {"role": "numeric_feature", "dtype": "float", "units": "bytes", "desc": "Retransmitted outgoing bytes"},
    "RETRANSMITTED_OUT_PKTS": {"role": "numeric_feature", "dtype": "float", "units": "packets", "desc": "Retransmitted outgoing packets"},
    "SRC_TO_DST_AVG_THROUGHPUT": {"role": "numeric_feature", "dtype": "float", "units": "bits_per_sec", "desc": "Source to destination average throughput"},
    "DST_TO_SRC_AVG_THROUGHPUT": {"role": "numeric_feature", "dtype": "float", "units": "bits_per_sec", "desc": "Destination to source average throughput"},
    "NUM_PKTS_UP_TO_128_BYTES": {"role": "numeric_feature", "dtype": "float", "units": "packets", "desc": "Packets <= 128 bytes in size"},
    "NUM_PKTS_128_TO_256_BYTES": {"role": "numeric_feature", "dtype": "float", "units": "packets", "desc": "Packets 128 - 256 bytes"},
    "NUM_PKTS_256_TO_512_BYTES": {"role": "numeric_feature", "dtype": "float", "units": "packets", "desc": "Packets 256 - 512 bytes"},
    "NUM_PKTS_512_TO_1024_BYTES": {"role": "numeric_feature", "dtype": "float", "units": "packets", "desc": "Packets 512 - 1024 bytes"},
    "NUM_PKTS_1024_TO_1514_BYTES": {"role": "numeric_feature", "dtype": "float", "units": "packets", "desc": "Packets 1024 - 1514 bytes"},
    "TCP_WIN_MAX_IN": {"role": "numeric_feature", "dtype": "int", "units": "bytes", "desc": "Maximum incoming TCP window size"},
    "TCP_WIN_MAX_OUT": {"role": "numeric_feature", "dtype": "int", "units": "bytes", "desc": "Maximum outgoing TCP window size"},
    "ICMP_TYPE": {"role": "numeric_feature", "dtype": "int", "units": "icmp_type", "desc": "ICMP message type"},
    "ICMP_IPV4_TYPE": {"role": "numeric_feature", "dtype": "int", "units": "icmp_type", "desc": "ICMP IPv4 control message type"},
    "DNS_QUERY_ID": {"role": "numeric_feature", "dtype": "int", "units": "transaction_id", "desc": "DNS transaction identifier"},
    "DNS_QUERY_TYPE": {"role": "numeric_feature", "dtype": "int", "units": "rr_type", "desc": "DNS record request type"},
    "DNS_TTL_ANSWER": {"role": "numeric_feature", "dtype": "float", "units": "seconds", "desc": "DNS response Time-To-Live"},
    "FTP_COMMAND_RET_CODE": {"role": "ignored_constant", "dtype": "float", "units": "code", "desc": "FTP response code (constant 0 in dataset)"},
    "Label": {"role": "binary_label", "dtype": "int", "units": "binary_flag", "desc": "Ground truth binary label (0=benign, 1=attack)"},
    "Attack": {"role": "multiclass_label", "dtype": "str", "units": "category_name", "desc": "Ground truth granular attack category name"},
}


def build_feature_schema(audit_json_path: Path, out_path: Path) -> Dict[str, Any]:
    with open(audit_json_path, "r", encoding="utf-8") as f:
        audit = json.load(f)

    num_summaries = audit.get("numeric_summaries", {})
    schema_fields = {}

    for col, meta in NETFLOW_FIELD_METADATA.items():
        summary = num_summaries.get(col, {})
        allowed_range = None
        if summary:
            allowed_range = [summary.get("min", 0.0), summary.get("q99", 1e9)]

        schema_fields[col] = {
            "name": col,
            "role": meta["role"],
            "dtype": meta["dtype"],
            "units": meta["units"],
            "description": meta["desc"],
            "allowed_range": allowed_range,
        }

    schema_doc = {
        "version": "1.0.0",
        "dataset_origin": audit.get("dataset_name", "nfcsecicids2018v2"),
        "total_fields": len(schema_fields),
        "feature_count_for_model": len([k for k, v in schema_fields.items() if "feature" in v["role"]]),
        "fields": schema_fields,
    }

    out_path.parent.mkdir(parents=True, exist_ok=True)
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(schema_doc, f, indent=2)

    logger.info(f"Feature schema written to {out_path} ({schema_doc['feature_count_for_model']} model features)")
    return schema_doc


if __name__ == "__main__":
    audit_file = Path("ml/reports/data_audit/nfcsecicids2018v2.json")
    out_file = Path("ml/models/ids-xgb-1.0.0/feature_schema.json")
    build_feature_schema(audit_file, out_file)
    # Also save in reports/api_schema.json for Layer 1 consumption
    build_feature_schema(audit_file, Path("ml/reports/api_schema.json"))
