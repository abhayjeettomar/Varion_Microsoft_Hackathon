"""
Phase 8 Calibration, Threshold Selection, and Operational Prevalence Tests
"""

import json
from pathlib import Path
import numpy as np
import pytest

from varion_ml.models.calibration import ProbabilityCalibrator
from varion_ml.models.thresholds import compute_operational_prevalence


def test_calibrator_monotonicity():
    cal = ProbabilityCalibrator(method="isotonic")
    y_true = np.array([0, 0, 0, 1, 1, 1])
    raw_probs = np.array([0.1, 0.2, 0.4, 0.6, 0.8, 0.9])
    cal.fit(y_true, raw_probs)

    test_inputs = np.linspace(0.0, 1.0, 50)
    calibrated = cal.calibrate(test_inputs)

    # Monotonicity check: non-decreasing
    diffs = np.diff(calibrated)
    assert (diffs >= -1e-6).all(), "Calibrator must be monotonically non-decreasing"


def test_thresholds_artifact_structure():
    th_file = Path("ml/models/ids-xgb-1.0.0/thresholds.json")
    assert th_file.exists(), "thresholds.json must exist in model folder"

    with open(th_file, "r", encoding="utf-8") as f:
        data = json.load(f)

    assert "validation_data_fingerprint" in data
    assert len(data["validation_data_fingerprint"]) == 64  # valid SHA256 length
    assert "operating_points" in data
    assert "balanced" in data["operating_points"]
    assert "high_recall" in data["operating_points"]
    assert "low_fpr" in data["operating_points"]


def test_operational_prevalence_bounds():
    sim = compute_operational_prevalence(recall=0.95, fpr=0.01, prevalence=0.01)
    assert 0.0 <= sim["ppv_precision"] <= 1.0
    assert sim["alerts_per_million"] >= 0.0
    assert sim["missed_per_million"] >= 0.0
