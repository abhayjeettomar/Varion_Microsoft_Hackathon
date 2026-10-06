"""
Phase 5 Preprocessing and Baselines Unit Tests
"""

import json
from pathlib import Path
import numpy as np
import pandas as pd
import pytest

from varion_ml.features.preprocess import build_preprocessor


def test_preprocessor_pipeline_transformation():
    # Synthetic flow df
    df = pd.DataFrame({
        "L4_SRC_PORT": [80, 50000, 1024, np.nan],
        "L4_DST_PORT": [443, 22, 8080, 80],
        "PROTOCOL": [6, 17, 6, 6],
        "L7_PROTO": [0.0, 1.0, 0.0, np.nan],
        "IN_BYTES": [100.0, -10.0, np.inf, 2000.0],
        "OUT_BYTES": [50.0, 200.0, 100.0, 400.0],
        "IN_PKTS": [1.0, 2.0, 3.0, 4.0],
        "OUT_PKTS": [1.0, 2.0, 3.0, 4.0],
        "FLOW_DURATION_MILLISECONDS": [10.0, 20.0, 30.0, 40.0],
    })

    prep = build_preprocessor(list(df.columns), port_mode="bucket", use_scaler=True, winsorize=True)
    transformed = prep.fit_transform(df)

    assert isinstance(transformed, np.ndarray)
    assert not np.isnan(transformed).any(), "Preprocessor output must have 0 NaNs"
    assert not np.isinf(transformed).any(), "Preprocessor output must have 0 Infs"
    assert transformed.shape[0] == 4


def test_baseline_artifacts_exist():
    base_json = Path("ml/reports/baseline_comparison.json")
    ablation_json = Path("ml/reports/feature_ablation.json")

    assert base_json.exists()
    assert ablation_json.exists()

    with open(base_json, "r", encoding="utf-8") as f:
        data = json.load(f)
    assert "Majority_Classifier" in data
    assert "Shallow_Decision_Tree" in data
    assert "Logistic_Regression_Scaled" in data
    assert "Random_Forest" in data

    # Majority classifier must have 0 recall
    assert data["Majority_Classifier"]["recall"] == 0.0
