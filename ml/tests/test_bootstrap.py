"""
Phase 0 Bootstrap and Environment Validation Tests
"""

import json
from pathlib import Path

import jsonschema

from varion_ml.config import load_config
from varion_ml.seed import seed_everything


def test_env_probe_exists():
    probe_path = Path("ml/reports/env_probe.json")
    assert probe_path.exists(), "env_probe.json must exist after Phase 0"
    with open(probe_path, "r", encoding="utf-8") as f:
        data = json.load(f)
    assert "os" in data
    assert "python" in data
    assert "ram" in data
    assert "gpu" in data
    assert (
        data["gpu"]["xgboost_cuda_usable"] is True
        or data["gpu"]["xgboost_cuda_usable"] is False
    )


def test_config_loader():
    cfg = load_config("base.yaml")
    assert cfg["seed"] == 42
    assert "paths" in cfg

    smoke_cfg = load_config("smoke")
    assert smoke_cfg["profile"] == "smoke"
    assert smoke_cfg["seed"] == 42  # inherited from base.yaml
    assert smoke_cfg["sampling"]["mode"] == "stratified_fraction"


def test_seed_everything():
    import numpy as np

    seed_everything(1234)
    r1 = np.random.rand(5)
    seed_everything(1234)
    r2 = np.random.rand(5)
    assert np.allclose(r1, r2)


def test_json_contracts_valid():
    contract_dir = Path("contracts")
    for schema_file in ["normalized_event.schema.json", "detection_result.schema.json"]:
        path = contract_dir / schema_file
        assert path.exists(), f"Missing contract {schema_file}"
        with open(path, "r", encoding="utf-8") as f:
            schema_data = json.load(f)
        jsonschema.Draft7Validator.check_schema(schema_data)
