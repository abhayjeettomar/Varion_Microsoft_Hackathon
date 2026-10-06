"""
Phase 7 Model Components and Architecture Unit Tests
"""

from pathlib import Path
import joblib
import numpy as np
import pandas as pd
import pytest

from varion_ml.models.anomaly import BenignAnomalyDetector
from varion_ml.models.two_stage import TwoStageDetector


def test_anomaly_detector_bounds():
    detector = BenignAnomalyDetector(n_estimators=10, random_state=42)
    X_benign = np.random.randn(100, 5)
    detector.fit(X_benign)

    X_test = np.random.randn(20, 5)
    scores = detector.score_samples(X_test)

    assert len(scores) == 20
    assert (scores >= 0.0).all()
    assert (scores <= 1.0).all()


def test_pipeline_joblib_loadable():
    pipeline_path = Path("ml/models/ids-xgb-1.0.0/pipeline.joblib")
    assert pipeline_path.exists(), "pipeline.joblib must exist after Phase 7"

    pipeline = joblib.load(pipeline_path)
    assert isinstance(pipeline, TwoStageDetector)
    assert pipeline.is_fitted_ is True
    assert len(pipeline.family_labels) > 0


def test_model_comparison_artifact():
    comp_json = Path("ml/reports/model_comparison.json")
    assert comp_json.exists()
