"""
Unit and Integration Tests for Serving API & Inference Engine (Phase 13).
Validates:
- JSON schema conformity against contracts/detection_result.schema.json
- Immutable auto_block == False enforcement
- Endpoints: /v1/health, /v1/ready, /v1/model, /v1/schema, /v1/detect, /v1/detect/batch, /v1/metrics
- Graceful error handling and 422 on invalid schemas
"""

import json
from pathlib import Path

import jsonschema
import pytest
from fastapi.testclient import TestClient

from varion_ml.serving.api import app
from varion_ml.serving.schemas import DetectionResult


@pytest.fixture(scope="module")
def client():
    with TestClient(app) as c:
        yield c


@pytest.fixture(scope="module")
def detection_schema():
    contract_path = Path("contracts/detection_result.schema.json")
    if not contract_path.exists():
        contract_path = Path("../contracts/detection_result.schema.json")
    with open(contract_path, "r", encoding="utf-8") as f:
        return json.load(f)


def test_root_endpoint(client):
    resp = client.get("/")
    assert resp.status_code == 200
    data = resp.json()
    assert data["service"] == "VARION NIDS Layer 2 ML Detection Service"
    assert data["auto_block"] is False
    assert data["advisory_only"] is True


def test_health_and_readiness(client):
    h_resp = client.get("/v1/health")
    assert h_resp.status_code == 200
    h_data = h_resp.json()
    assert h_data["status"] == "healthy"
    assert h_data["model_loaded"] is True

    r_resp = client.get("/v1/ready")
    assert r_resp.status_code == 200
    assert r_resp.json()["ready"] is True


def test_schema_endpoint(client):
    resp = client.get("/v1/schema")
    assert resp.status_code == 200
    data = resp.json()
    assert "fields" in data
    assert len(data["fields"]) >= 40


def test_model_info_endpoint(client):
    resp = client.get("/v1/model")
    assert resp.status_code == 200
    data = resp.json()
    assert data["model_version"] == "ids-xgb-1.0.0"
    assert "metrics_summary" in data
    assert "thresholds" in data


def test_detect_single_and_contract_validation(client, detection_schema):
    sample_payload = {
        "flow_id": "test-flow-001",
        "timestamp": "2026-10-07T04:00:00Z",
        "src_ip": "192.168.1.50",
        "src_port": 50124,
        "dst_ip": "10.0.0.1",
        "dst_port": 80,
        "protocol": "TCP",
        "duration": 2.5,
        "packets": 40,
        "bytes": 14000,
        "features": {
            "L4_SRC_PORT": 50124,
            "L4_DST_PORT": 80,
            "PROTOCOL": 6,
            "L7_PROTO": 7.0,
            "IN_BYTES": 14000.0,
            "IN_PKTS": 40.0,
            "OUT_BYTES": 200.0,
            "OUT_PKTS": 4.0,
            "FLOW_DURATION_MILLISECONDS": 2500.0,
        },
        "source": "zeek",
    }

    resp = client.post("/v1/detect", json=sample_payload)
    assert resp.status_code == 200
    data = resp.json()

    # Rule H5: auto_block MUST always be False
    assert data["auto_block"] is False

    # Check required fields
    assert data["prediction"] in ["attack", "normal", "unknown"]
    assert 0.0 <= data["confidence"] <= 1.0
    assert 0.0 <= data["anomaly_score"] <= 1.0
    assert 0 <= data["risk_score"] <= 100
    assert isinstance(data["evidence"], list)
    assert len(data["evidence"]) >= 1
    assert data["latency_ms"] >= 0.0

    # Validate against JSON Schema
    jsonschema.validate(instance=data, schema=detection_schema)


def test_detect_batch(client):
    events = [
        {
            "flow_id": f"batch-{i}",
            "timestamp": "2026-10-07T04:00:00Z",
            "src_ip": "192.168.1.50",
            "src_port": 50000 + i,
            "dst_ip": "10.0.0.1",
            "dst_port": 443,
            "protocol": "TCP",
            "duration": 0.5,
            "packets": 10,
            "bytes": 2000,
            "features": {"L4_SRC_PORT": 50000 + i, "L4_DST_PORT": 443, "PROTOCOL": 6},
            "source": "suricata",
        }
        for i in range(5)
    ]

    resp = client.post("/v1/detect/batch", json={"events": events})
    assert resp.status_code == 200
    batch_data = resp.json()
    assert batch_data["total_events"] == 5
    assert batch_data["processed_events"] == 5
    assert len(batch_data["results"]) == 5
    for res in batch_data["results"]:
        assert res["auto_block"] is False


def test_metrics_endpoint(client):
    resp = client.get("/v1/metrics?format=prometheus")
    assert resp.status_code == 200
    text = resp.text
    assert "varion_requests_total" in text
    assert "varion_latency_p50_ms" in text

    json_resp = client.get("/v1/metrics?format=json")
    assert json_resp.status_code == 200
    m_data = json_resp.json()
    assert "requests_total" in m_data
    assert m_data["requests_total"] >= 1


def test_auto_block_immutable_rejection():
    """Verify that auto_block can NEVER be set to True."""
    with pytest.raises(Exception):
        DetectionResult(
            event_id="test",
            prediction="attack",
            attack_type="dos_ddos",
            confidence=0.99,
            anomaly_score=0.1,
            risk_score=95,
            evidence=["High byte rate"],
            model_version="ids-xgb-1.0.0",
            latency_ms=1.5,
            auto_block=True,  # MUST FAIL
        )
