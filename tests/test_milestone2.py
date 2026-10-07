"""
Unit & Integration Tests for Layer 1 Milestone 2:
Multi-Protocol Zeek Ingestion (conn, dns, http, ssl), Association, DLQ, & Quality Metrics
"""

import json
import os
import pytest

from src.layer1_telemetry.contracts.canonical_flow import StandardizedNetworkEventV1
from src.layer1_telemetry.normalizers.multi_log_associator import MultiLogEventAssociator
from src.layer1_telemetry.parsers.dns_parser import ZeekDnsParser
from src.layer1_telemetry.parsers.http_parser import ZeekHttpParser
from src.layer1_telemetry.parsers.ssl_parser import ZeekSslParser
from src.layer1_telemetry.validation.quality_metrics import TelemetryQualityReporter


def test_dns_parser_and_dlq(tmp_path):
    dlq_file = str(tmp_path / "dns_dlq.jsonl")
    parser = ZeekDnsParser(dlq_path=dlq_file)

    # Valid DNS line
    valid_dns = json.dumps({
        "ts": 1759233000.05,
        "uid": "CdNs01Qr98St76Uv54",
        "id.orig_h": "10.0.0.5",
        "id.orig_p": 55111,
        "id.resp_h": "10.0.0.53",
        "id.resp_p": 53,
        "proto": "udp",
        "query": "api.auth.internal.corp",
        "qtype_name": "A",
        "rcode_name": "NOERROR",
        "answers": ["10.0.0.80"],
        "TTLs": [300.0],
        "rejected": False
    })
    rec = parser.parse_line(valid_dns, line_no=1)
    assert rec is not None
    assert parser.parsed_count == 1
    assert parser.rejected_count == 0

    ctx, num_feats, cat_feats = parser.extract_features(rec)
    assert ctx.query == "api.auth.internal.corp"
    assert num_feats["dns_query_len"] == len("api.auth.internal.corp")
    assert num_feats["dns_label_count"] == 4.0
    assert num_feats["dns_subdomain_depth"] == 2.0
    assert num_feats["dns_is_nxdomain"] == 0.0
    assert num_feats["dns_query_entropy"] > 0.0
    assert cat_feats["dns_qtype"] == "A"

    # Leakage check: domain name must NOT be in numerical or categorical ML feature dictionaries
    assert "api.auth.internal.corp" not in num_feats.values()
    assert "api.auth.internal.corp" not in cat_feats.values()

    # Malformed line triggers DLQ
    bad_line = "{malformed json line"
    res = parser.parse_line(bad_line, line_no=2)
    assert res is None
    assert parser.rejected_count == 1
    assert os.path.exists(dlq_file)

    # Missing mandatory key triggers DLQ
    missing_key_line = json.dumps({"ts": 123.4, "uid": "abc"})
    res2 = parser.parse_line(missing_key_line, line_no=3)
    assert res2 is None
    assert parser.rejected_count == 2


def test_http_parser_and_dlq(tmp_path):
    dlq_file = str(tmp_path / "http_dlq.jsonl")
    parser = ZeekHttpParser(dlq_path=dlq_file)

    valid_http = json.dumps({
        "ts": 1759233000.14,
        "uid": "C1aB2c3D4e5F6g7H8i",
        "id.orig_h": "10.0.0.5",
        "id.orig_p": 51234,
        "id.resp_h": "10.0.0.80",
        "id.resp_p": 80,
        "method": "POST",
        "host": "internal.portal.corp",
        "uri": "/api/v1/auth/login?redirect=admin",
        "status_code": 401,
        "request_body_len": 120,
        "response_body_len": 45,
        "user_agent": "Mozilla/5.0 Chrome/120.0"
    })
    rec = parser.parse_line(valid_http, line_no=1)
    assert rec is not None
    assert parser.parsed_count == 1

    ctx, num_feats, cat_feats = parser.extract_features(rec)
    assert ctx.method == "POST"
    assert num_feats["http_uri_len"] == len("/api/v1/auth/login?redirect=admin")
    assert num_feats["http_path_depth"] == 4.0
    assert num_feats["http_has_query_params"] == 1.0
    assert cat_feats["http_method"] == "POST"
    assert cat_feats["http_status_category"] == "4xx"
    assert cat_feats["http_user_agent_category"] == "browser"

    # Leakage check: raw URL and Host must NOT be in ML features
    assert "/api/v1/auth/login?redirect=admin" not in cat_feats.values()
    assert "internal.portal.corp" not in cat_feats.values()


def test_ssl_parser_and_dlq(tmp_path):
    dlq_file = str(tmp_path / "ssl_dlq.jsonl")
    parser = ZeekSslParser(dlq_path=dlq_file)

    valid_ssl = json.dumps({
        "ts": 1759233000.82,
        "uid": "CsSl99Xx88Yy77Zz66",
        "id.orig_h": "10.0.0.12",
        "id.orig_p": 49822,
        "id.resp_h": "10.0.0.443",
        "id.resp_p": 443,
        "version": "TLSv13",
        "cipher": "TLS_AES_256_GCM_SHA384",
        "server_name": "vault.internal.corp",
        "established": True,
        "resumed": False,
        "validation_status": "ok"
    })
    rec = parser.parse_line(valid_ssl, line_no=1)
    assert rec is not None
    assert parser.parsed_count == 1

    ctx, num_feats, cat_feats = parser.extract_features(rec)
    assert ctx.server_name == "vault.internal.corp"
    assert num_feats["ssl_established"] == 1.0
    assert num_feats["ssl_sni_len"] == len("vault.internal.corp")
    assert cat_feats["ssl_version"] == "TLSv13"
    assert cat_feats["ssl_validation_status"] == "ok"

    # Leakage check: raw SNI must NOT be in ML features
    assert "vault.internal.corp" not in cat_feats.values()


def test_multi_log_association(tmp_path):
    out_jsonl = str(tmp_path / "associated_events.jsonl")
    associator = MultiLogEventAssociator(window_seconds=2.0)

    # 1 TCP connection with associated HTTP transaction
    conn_recs = [
        {
            "ts": 1759233000.10,
            "uid": "C1aB2c3D4e5F6g7H8i",
            "id.orig_h": "10.0.0.5",
            "id.orig_p": 51234,
            "id.resp_h": "10.0.0.80",
            "id.resp_p": 80,
            "proto": "tcp",
            "service": "http",
            "duration": 0.15,
            "orig_bytes": 34,
            "resp_bytes": 51,
            "conn_state": "SF"
        },
        # 1 SYN scan probe with NO HTTP/DNS/SSL
        {
            "ts": 1759233001.01,
            "uid": "C2kL9m8N7p6Q5r4S3t",
            "id.orig_h": "192.168.1.200",
            "id.orig_p": 60101,
            "id.resp_h": "10.0.0.80",
            "id.resp_p": 21,
            "proto": "tcp",
            "duration": 0.0,
            "orig_bytes": 0,
            "resp_bytes": 0,
            "conn_state": "S0"
        }
    ]

    http_recs = [
        {
            "ts": 1759233000.14,
            "uid": "C1aB2c3D4e5F6g7H8i",
            "id.orig_h": "10.0.0.5",
            "id.orig_p": 51234,
            "id.resp_h": "10.0.0.80",
            "id.resp_p": 80,
            "method": "GET",
            "host": "internal.portal.corp",
            "uri": "/api/v1/status",
            "status_code": 200,
            "request_body_len": 0,
            "response_body_len": 12,
            "user_agent": "Mozilla/5.0"
        }
    ]

    events = associator.associate_and_normalize(
        conn_records=conn_recs,
        http_records=http_recs,
        output_jsonl=out_jsonl
    )
    assert len(events) == 2
    assert os.path.exists(out_jsonl)

    # Event 1: Has associated HTTP context and features
    ev1 = events[0]
    assert ev1.correlation_context.zeek_uid == "C1aB2c3D4e5F6g7H8i"
    assert ev1.correlation_context.http_context is not None
    assert ev1.correlation_context.http_context.method == "GET"
    assert ev1.ml_features.numerical["http_uri_len"] == len("/api/v1/status")
    assert ev1.ml_features.categorical["http_method"] == "GET"
    assert "http" in ev1.envelope.telemetry_types

    # Event 2: Pure SYN scan has clean imputed defaults
    ev2 = events[1]
    assert ev2.correlation_context.http_context is None
    assert ev2.ml_features.numerical["http_uri_len"] == 0.0
    assert ev2.ml_features.categorical["http_method"] == "none"
    assert ev2.ml_features.numerical["count_2s"] == 2.0


def test_quality_reporter_numerical_integrity():
    reporter = TelemetryQualityReporter()
    associator = MultiLogEventAssociator(window_seconds=2.0)

    conn_recs = [
        {
            "ts": 1759233000.10,
            "uid": "C_TEST_01",
            "id.orig_h": "10.0.0.5",
            "id.orig_p": 51234,
            "id.resp_h": "10.0.0.80",
            "id.resp_p": 80,
            "proto": "tcp",
            "conn_state": "SF"
        }
    ]
    events = associator.associate_and_normalize(conn_records=conn_recs)
    reporter.record_parsed("conn", 1)
    reporter.audit_events(events)

    d = reporter.to_dict()
    assert d["pipeline_summary"]["total_validly_parsed"] == 1
    assert d["data_quality_anomalies"]["is_clean"] is True
    assert d["data_quality_anomalies"]["nan_values_detected"] == 0
    assert d["data_quality_anomalies"]["infinite_values_detected"] == 0
    assert "SF" in events[0].ml_features.categorical["conn_state"]


def test_feature_registry_compliance(tmp_path):
    registry_path = os.path.join(os.path.dirname(__file__), "..", "schemas", "feature_registry_v1.json")
    with open(registry_path, "r", encoding="utf-8") as f:
        registry = json.load(f)

    associator = MultiLogEventAssociator(window_seconds=2.0)
    conn_rec = {
        "ts": 1759233000.10,
        "uid": "C12345",
        "id.orig_h": "10.0.0.5",
        "id.orig_p": 51234,
        "id.resp_h": "10.0.0.80",
        "id.resp_p": 80,
        "proto": "tcp",
        "conn_state": "SF"
    }
    dns_rec = {
        "ts": 1759233000.05,
        "uid": "C12345",
        "id.orig_h": "10.0.0.5",
        "id.orig_p": 51234,
        "id.resp_h": "10.0.0.53",
        "id.resp_p": 53,
        "proto": "udp",
        "query": "victim.corp",
        "qtype_name": "A",
        "rcode_name": "NOERROR",
        "answers": ["10.0.0.80"]
    }
    http_rec = {
        "ts": 1759233000.12,
        "uid": "C12345",
        "id.orig_h": "10.0.0.5",
        "id.orig_p": 51234,
        "id.resp_h": "10.0.0.80",
        "id.resp_p": 80,
        "method": "GET",
        "host": "victim.corp",
        "uri": "/admin",
        "status_code": 200
    }
    ssl_rec = {
        "ts": 1759233000.13,
        "uid": "C12345",
        "id.orig_h": "10.0.0.5",
        "id.orig_p": 51234,
        "id.resp_h": "10.0.0.80",
        "id.resp_p": 443,
        "version": "TLSv13",
        "server_name": "victim.corp"
    }

    events = associator.associate_and_normalize(
        conn_records=[conn_rec],
        dns_records=[dns_rec],
        http_records=[http_rec],
        ssl_records=[ssl_rec]
    )
    event = events[0]
    all_event_features = {**event.ml_features.numerical, **event.ml_features.categorical}

    # Verify all features defined in schemas/feature_registry_v1.json exist in event
    for entry in registry["features"]:
        feat_name = entry["feature_name"]
        assert feat_name in all_event_features, f"Missing feature in event: {feat_name}"
        expected_type = entry["datatype"]
        val = all_event_features[feat_name]
        if expected_type == "float":
            assert isinstance(val, (int, float)), f"Feature {feat_name} expected float, got {type(val)}"
        elif expected_type == "string":
            assert isinstance(val, str), f"Feature {feat_name} expected str, got {type(val)}"

    # Ensure zero identity leakage
    sensitive_values = ["10.0.0.5", "10.0.0.80", "victim.corp", "/admin", "C12345"]
    for val in all_event_features.values():
        for sens in sensitive_values:
            assert str(val) != sens, f"Identity leak detected: {val} equals sensitive value {sens}"


def test_http_ssl_parsers_dlq_malformed_records(tmp_path):
    http_dlq = str(tmp_path / "http_dlq.jsonl")
    ssl_dlq = str(tmp_path / "ssl_dlq.jsonl")

    http_parser = ZeekHttpParser(dlq_path=http_dlq)
    ssl_parser = ZeekSslParser(dlq_path=ssl_dlq)

    # Missing ts in HTTP
    assert http_parser.parse_line(json.dumps({"uid": "H1", "method": "GET"}), line_no=1) is None
    # Invalid JSON in HTTP
    assert http_parser.parse_line("bad_json{", line_no=2) is None
    assert http_parser.rejected_count == 2
    assert os.path.exists(http_dlq)

    # Missing uid in SSL
    assert ssl_parser.parse_line(json.dumps({"ts": 123.0, "version": "TLSv12"}), line_no=1) is None
    # Invalid JSON in SSL
    assert ssl_parser.parse_line("not-json", line_no=2) is None
    assert ssl_parser.rejected_count == 2
    assert os.path.exists(ssl_dlq)


def test_quality_reporter_anomaly_alerts():
    import math
    reporter = TelemetryQualityReporter()
    associator = MultiLogEventAssociator()

    conn_rec = {
        "ts": 1759233000.10,
        "uid": "C_ANOM",
        "id.orig_h": "10.0.0.5",
        "id.orig_p": 51234,
        "id.resp_h": "10.0.0.80",
        "id.resp_p": 80,
        "proto": "tcp",
        "conn_state": "SF"
    }
    events = associator.associate_and_normalize(conn_records=[conn_rec])
    # Inject NaN and Inf into features
    events[0].ml_features.numerical["duration"] = float("nan")
    events[0].ml_features.numerical["bytes_per_sec"] = float("inf")

    reporter.record_parsed("conn", 1)
    reporter.audit_events(events)
    d = reporter.to_dict()

    assert d["data_quality_anomalies"]["is_clean"] is False
    assert d["data_quality_anomalies"]["nan_values_detected"] == 1
    assert d["data_quality_anomalies"]["infinite_values_detected"] == 1

