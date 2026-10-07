"""
Unit & Integration Tests for Layer 1 Milestone 4:
Dataset Ground-Truth Annotation Pipeline & Benchmark Compatibility
===================================================================
"""

import json
import os
import pytest
from typing import Any

from src.layer1_telemetry.contracts.canonical_flow import (
    GroundTruthAnnotation,
    StandardizedNetworkEventV1,
)
from src.layer1_telemetry.datasets.base import DatasetAdapter
from src.layer1_telemetry.datasets.cicids2017 import CicIds2017Adapter
from src.layer1_telemetry.datasets.label_mapper import LabelMapper
from src.layer1_telemetry.datasets.quality_reporter import DatasetQualityReporter
from src.layer1_telemetry.datasets.splitter import DatasetSplitter
from src.layer1_telemetry.datasets.unsw_nb15 import UnswNb15Adapter

from tests.test_milestone1 import test_end_to_end_milestone1 as _test_milestone1
from tests.test_milestone2 import (
    test_dns_parser_and_dlq as _test_dns,
    test_http_parser_and_dlq as _test_http,
    test_ssl_parser_and_dlq as _test_ssl,
)
from tests.test_milestone3 import (
    test_suricata_parser as _test_suricata,
    test_zeek_suricata_matching as _test_zeek_suricata,
)

SAMPLE_CSV = os.path.join(
    os.path.dirname(__file__), "..", "data", "raw", "benchmarks", "cicids2017_sample.csv"
)


def test_dataset_adapter_interface():
    """Verify DatasetAdapter ABC prevents direct instantiation and provides common interface."""
    with pytest.raises(TypeError):
        DatasetAdapter(dataset_name="generic")  # type: ignore

    adapter = CicIds2017Adapter()
    assert adapter.dataset_name == "CIC-IDS2017"
    assert hasattr(adapter, "load_records")
    assert hasattr(adapter, "normalize_record")
    assert hasattr(adapter, "map_features")
    assert hasattr(adapter, "to_standardized_event")


def test_cicids2017_loading():
    """Verify loading raw CSV records with trimmed headers."""
    adapter = CicIds2017Adapter()
    records = adapter.load_records(SAMPLE_CSV)
    assert len(records) == 15
    first = records[0]
    assert "Destination Port" in first  # Header trimmed of leading space
    assert "Flow Duration" in first
    assert "Label" in first


def test_label_normalization():
    """Verify normalization of heterogeneous labels into standard taxonomy."""
    # Benign
    ann_benign = LabelMapper.map_label("CIC-IDS2017", "BENIGN")
    assert ann_benign.binary_label == "normal"
    assert ann_benign.normalized_attack_label == "benign"
    assert ann_benign.attack_family == "benign"

    # Reconnaissance / PortScan
    ann_scan = LabelMapper.map_label("CIC-IDS2017", "PortScan")
    assert ann_scan.binary_label == "attack"
    assert ann_scan.normalized_attack_label == "port_scan"
    assert ann_scan.attack_family == "reconnaissance"

    # Denial of Service / DoS Hulk
    ann_dos = LabelMapper.map_label("CIC-IDS2017", "DoS Hulk")
    assert ann_dos.binary_label == "attack"
    assert ann_dos.normalized_attack_label == "dos"
    assert ann_dos.attack_family == "denial_of_service"


def test_original_label_preservation():
    """Verify that original dataset label is strictly preserved alongside normalized category."""
    adapter = CicIds2017Adapter()
    raw_row = {
        "Destination Port": "80",
        "Flow Duration": "1000",
        "Total Fwd Packets": "2",
        "Total Backward Packets": "2",
        "Total Length of Fwd Packets": "100",
        "Total Length of Bwd Packets": "200",
        "Label": "Web Attack - XSS",
    }
    clean, annotation = adapter.normalize_record(raw_row)
    assert annotation.original_label == "Web Attack - XSS"
    assert annotation.normalized_attack_label == "web_attack"
    assert annotation.attack_family == "web_exploitation"


def test_binary_labels():
    """Verify binary label separation (normal vs attack)."""
    assert LabelMapper.map_label("CIC-IDS2017", "BENIGN").binary_label == "normal"
    assert LabelMapper.map_label("CIC-IDS2017", "DDoS").binary_label == "attack"
    assert LabelMapper.map_label("CIC-IDS2017", "Bot").binary_label == "attack"
    assert LabelMapper.map_label("UNSW-NB15", "Normal").binary_label == "normal"
    assert LabelMapper.map_label("UNSW-NB15", "Exploits").binary_label == "attack"


def test_multiclass_labels():
    """Verify multiclass mapping coverage across major attack types."""
    cases = [
        ("PortScan", "port_scan"),
        ("DoS GoldenEye", "dos"),
        ("DDoS", "ddos"),
        ("FTP-Patator", "brute_force"),
        ("Web Attack - Brute Force", "web_attack"),
        ("Bot", "botnet"),
        ("Infiltration", "infiltration"),
    ]
    for raw, expected_multi in cases:
        ann = LabelMapper.map_label("CIC-IDS2017", raw)
        assert ann.normalized_attack_label == expected_multi, f"Failed for {raw}"


def test_unknown_label_handling():
    """Verify unknown labels are mapped safely to 'other' without raising exceptions."""
    ann = LabelMapper.map_label("CIC-IDS2017", "CustomZeroDayExploit")
    assert ann.binary_label == "attack"
    assert ann.normalized_attack_label == "other"
    assert ann.attack_family == "other"
    assert ann.original_label == "CustomZeroDayExploit"
    assert ann.confidence == 0.5


def test_feature_mapping():
    """Verify feature mapping from CIC-IDS2017 to Layer 1 features."""
    adapter = CicIds2017Adapter()
    raw_row = {
        "Destination Port": "80",
        "Flow Duration": "2000000",  # 2 seconds
        "Total Fwd Packets": "10",
        "Total Backward Packets": "10",
        "Total Length of Fwd Packets": "1000",
        "Total Length of Bwd Packets": "3000",
        "Flow Bytes/s": "2000.0",
        "Flow Packets/s": "10.0",
        "SYN Flag Count": "1",
        "ACK Flag Count": "1",
        "RST Flag Count": "0",
        "FIN Flag Count": "1",
        "Protocol": "6",
        "Label": "BENIGN",
    }
    numerical, categorical = adapter.map_features(raw_row)

    assert numerical["duration"] == 2.0
    assert numerical["src_bytes"] == 1000.0
    assert numerical["dst_bytes"] == 3000.0
    assert numerical["total_bytes"] == 4000.0
    assert numerical["src_pkts"] == 10.0
    assert numerical["dst_pkts"] == 10.0
    assert numerical["bytes_asymmetry_ratio"] == -0.5
    assert numerical["pkts_asymmetry_ratio"] == 0.0
    assert numerical["bytes_per_sec"] == 2000.0
    assert numerical["pkts_per_sec"] == 10.0
    assert categorical["protocol_type"] == "tcp"
    assert categorical["service"] == "http"
    assert categorical["conn_state"] == "SF"
    assert categorical["dst_port_class"] == "WELL_KNOWN_0_1023"


def test_identity_field_exclusion():
    """Verify that identity columns (IPs, MACs, Flow ID, Timestamp) are strictly excluded from ml_features."""
    adapter = CicIds2017Adapter()
    events = adapter.process_file(SAMPLE_CSV)
    assert len(events) > 0
    ev = events[0]

    forbidden_keys = {
        "source ip", "destination ip", "flow id", "timestamp", "source port",
        "destination port", "src_ip", "dst_ip", "label", "original_label"
    }

    num_keys = {k.lower() for k in ev.ml_features.numerical.keys()}
    cat_keys = {k.lower() for k in ev.ml_features.categorical.keys()}

    for f_key in forbidden_keys:
        assert f_key not in num_keys, f"Forbidden key {f_key} leaked in numerical features!"
        assert f_key not in cat_keys, f"Forbidden key {f_key} leaked in categorical features!"


def test_ground_truth_leakage_prevention():
    """Verify ground truth labels never appear inside numerical or categorical ML features."""
    adapter = CicIds2017Adapter()
    events = adapter.process_file(SAMPLE_CSV)

    ground_truth_strings = {
        "benign", "portscan", "port_scan", "dos hulk", "dos", "ddos",
        "ftp-patator", "brute_force", "web attack - xss", "web_attack",
        "bot", "botnet", "infiltration", "heartbleed", "customzerodayexploit",
        "normal", "attack"
    }

    for ev in events:
        for val in ev.ml_features.categorical.values():
            assert val.lower() not in ground_truth_strings, f"Ground truth leaked in categorical feature: {val}"
        for k in ev.ml_features.numerical.keys():
            assert k.lower() not in ground_truth_strings, f"Ground truth key leaked: {k}"


def test_nan_infinity_detection():
    """Verify NaN and Infinity detection in raw benchmark data and clean sanitization."""
    adapter = CicIds2017Adapter()
    records = adapter.load_records(SAMPLE_CSV)
    qr = DatasetQualityReporter()
    qr.audit_raw_csv_records(records)

    assert qr.nan_count >= 1
    assert qr.inf_count >= 1

    # Verify adapter safely sanitizes them into 0.0 default
    events = adapter.process_file(SAMPLE_CSV)
    for ev in events:
        for val in ev.ml_features.numerical.values():
            assert not (val != val), "NaN slipped into numerical feature"
            assert val != float("inf") and val != float("-inf"), "Infinity slipped into numerical feature"


def test_duplicate_detection():
    """Verify duplicate record detection in raw dataset."""
    adapter = CicIds2017Adapter()
    records = adapter.load_records(SAMPLE_CSV)
    qr = DatasetQualityReporter()
    qr.audit_raw_csv_records(records)
    assert qr.duplicate_records_count >= 1


def test_class_distribution_calculation():
    """Verify class distribution and imbalance metrics in DatasetQualityReporter."""
    adapter = CicIds2017Adapter()
    events = adapter.process_file(SAMPLE_CSV)
    qr = DatasetQualityReporter()
    qr.audit_standardized_events(events)

    d = qr.to_dict()
    assert d["total_records"] == 15
    assert d["benign_count"] == 4
    assert d["attack_count"] == 11
    assert d["attack_ratio_pct"] == 73.33
    assert "port_scan" in d["multiclass_distribution"]
    assert "dos" in d["multiclass_distribution"]
    assert "brute_force" in d["multiclass_distribution"]


def test_ml_feature_contract():
    """Verify ml_feature_contract_v1.json exists and adheres to schema."""
    contract_path = os.path.join(
        os.path.dirname(__file__), "..", "schemas", "ml_feature_contract_v1.json"
    )
    with open(contract_path, "r", encoding="utf-8") as f:
        contract = json.load(f)

    assert contract["version"] == "1.0.0"
    assert "features" in contract
    feats = contract["features"]
    assert len(feats) >= 25

    live_available = [f for f in feats if f["availability"] == "LIVE_AVAILABLE"]
    dataset_only = [f for f in feats if f["availability"] == "DATASET_ONLY"]
    assert len(live_available) > 0
    assert len(dataset_only) > 0

    for f in feats:
        assert f["leakage_status"] in ["CLEAN_BEHAVIORAL", "LEAKAGE_RISK"]
        assert "allowed_range" in f


def test_train_test_split_validation(tmp_path):
    """Verify temporal, flow-group, and stratified splits and export to processed jsonl."""
    adapter = CicIds2017Adapter()
    events = adapter.process_file(SAMPLE_CSV)

    # 1. Stratified split
    train_s, val_s, test_s = DatasetSplitter.stratified_split(events, 0.7, 0.15, 0.15)
    assert len(train_s) + len(val_s) + len(test_s) == len(events)

    # 2. Flow-group split & audit
    train_g, val_g, test_g = DatasetSplitter.flow_group_split(events, 0.7, 0.15, 0.15)
    audit = DatasetSplitter.audit_split_leakage(train_g, test_g)
    assert "shared_ip_count" in audit

    # 3. Export splits
    out_dir = str(tmp_path / "processed")
    paths = DatasetSplitter.export_splits(train_s, val_s, test_s, output_dir=out_dir)
    assert os.path.exists(paths["train"])
    assert os.path.exists(paths["val"])
    assert os.path.exists(paths["test"])

    # Read exported train record
    with open(paths["train"], "r", encoding="utf-8") as f:
        first_line = json.loads(f.readline())
        assert "event_id" in first_line
        assert "ground_truth" in first_line
        assert "ml_features" in first_line
        assert "src_ip" not in first_line["ml_features"]["numerical"]


def test_milestone1_regression(tmp_path):
    """Ensure complete Milestone 1 functionality remains 100% intact."""
    _test_milestone1(tmp_path)


def test_milestone2_regression(tmp_path):
    """Ensure complete Milestone 2 protocol parsers remain 100% intact."""
    _test_dns(tmp_path)
    _test_http(tmp_path)
    _test_ssl(tmp_path)


def test_milestone3_regression(tmp_path):
    """Ensure complete Milestone 3 Suricata fusion remains 100% intact."""
    _test_suricata(tmp_path)
    _test_zeek_suricata()
