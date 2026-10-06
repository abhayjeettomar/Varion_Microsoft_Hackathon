"""
Unsupervised Anomaly and Novelty Detection Component (Phase 7).
Trains an Isolation Forest strictly on benign training flows.
Emits a calibrated anomaly_score (0.0=normal, 1.0=highly anomalous)
computed as empirical percentile rank against benign reference scores.
"""

from typing import Any, Dict
import numpy as np
from sklearn.base import BaseEstimator, ClassifierMixin
from sklearn.ensemble import IsolationForest

from varion_ml.logging_utils import logger


class BenignAnomalyDetector(BaseEstimator, ClassifierMixin):
    def __init__(self, n_estimators: int = 50, contamination: float = 0.01, random_state: int = 42):
        self.n_estimators = n_estimators
        self.contamination = contamination
        self.random_state = random_state
        self.model_ = IsolationForest(
            n_estimators=self.n_estimators,
            contamination=self.contamination,
            random_state=self.random_state,
            n_jobs=-1,
        )
        self.reference_benign_scores_ = np.array([])
        self.is_fitted_ = False

    def fit(self, X_benign: np.ndarray, y=None):
        """Fit Isolation Forest on benign flows only."""
        logger.info(f"Fitting BenignAnomalyDetector on {len(X_benign)} benign flows...")
        self.model_.fit(X_benign)
        # raw decision_function: lower means more anomalous
        raw_scores = -self.model_.decision_function(X_benign)
        # Sort benign scores to enable percentile rank mapping
        self.reference_benign_scores_ = np.sort(raw_scores)
        self.is_fitted_ = True
        return self

    def score_samples(self, X: np.ndarray) -> np.ndarray:
        """
        Compute empirical percentile rank anomaly score [0.0, 1.0].
        0.0 = completely benign-like
        1.0 = extreme outlier / novel pattern
        """
        raw_scores = -self.model_.decision_function(X)
        if len(self.reference_benign_scores_) == 0:
            return np.zeros(len(X))
        ranks = np.searchsorted(self.reference_benign_scores_, raw_scores) / len(self.reference_benign_scores_)
        return np.clip(ranks, 0.0, 1.0)
