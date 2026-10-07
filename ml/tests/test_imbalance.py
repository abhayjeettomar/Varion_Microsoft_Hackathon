"""
Phase 6 Imbalance Handling Unit Tests
"""

import json
from pathlib import Path


def test_imbalance_experiments_exist():
    imb_json = Path("ml/reports/imbalance_experiments.json")
    assert imb_json.exists(), "imbalance_experiments.json must exist"

    with open(imb_json, "r", encoding="utf-8") as f:
        data = json.load(f)

    results = data.get("results", {})
    assert "1_None" in results
    assert "2_Class_Weights" in results
    assert "3_Random_Undersampling" in results
    assert "4_SMOTE" in results

    # Winner must be documented
    assert "winner" in data
    assert data["winner"] in results
