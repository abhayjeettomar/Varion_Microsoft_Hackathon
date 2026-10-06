"""
Two-Stage Intrusion Detection Architecture (Phase 7).
Stage 1: Binary classification (Benign vs Attack) via tuned XGBoost/LightGBM.
Stage 2: Multiclass family classification (P(family | attack)) trained on attack flows.
Anomaly: Unsupervised BenignAnomalyDetector for novelty scoring.
Fitted together with feature preprocessor in a unified reproducible pipeline.
"""

from typing import Any, Dict, List, Optional, Tuple
import numpy as np
import pandas as pd
from sklearn.base import BaseEstimator, ClassifierMixin

from varion_ml.logging_utils import logger
from varion_ml.models.anomaly import BenignAnomalyDetector


class TwoStageDetector(BaseEstimator, ClassifierMixin):
    def __init__(
        self,
        preprocessor: Any,
        stage1_model: Any,
        stage2_model: Any,
        anomaly_model: Optional[BenignAnomalyDetector] = None,
        family_labels: Optional[List[str]] = None,
    ):
        self.preprocessor = preprocessor
        self.stage1_model = stage1_model
        self.stage2_model = stage2_model
        self.anomaly_model = anomaly_model
        self.family_labels = family_labels or []
        self.is_fitted_ = False

    def fit(self, X: pd.DataFrame, y_binary: np.ndarray, y_family: np.ndarray):
        """Fit preprocessor, stage1, stage2, and anomaly detector."""
        logger.info("Fitting TwoStageDetector Preprocessor...")
        X_prep = self.preprocessor.fit_transform(X)

        logger.info(f"Fitting Stage 1 Binary Model ({self.stage1_model.__class__.__name__})...")
        self.stage1_model.fit(X_prep, y_binary)

        # Stage 2: Train on attack rows only
        attack_mask = y_binary == 1
        X_attacks = X_prep[attack_mask]
        y_attacks = y_family[attack_mask]

        # Get unique families present in training
        unique_fams = np.unique(y_attacks)
        self.family_labels = sorted(list(unique_fams))
        logger.info(f"Fitting Stage 2 Multiclass Model on {len(X_attacks)} attack rows across {len(self.family_labels)} families: {self.family_labels}...")

        # Map families to integer indices
        fam_to_idx = {f: i for i, f in enumerate(self.family_labels)}
        y_attacks_idx = np.array([fam_to_idx[f] for f in y_attacks])
        self.stage2_model.fit(X_attacks, y_attacks_idx)

        # Anomaly Detector: Fit on benign rows only
        if self.anomaly_model:
            benign_mask = y_binary == 0
            X_benigns = X_prep[benign_mask]
            logger.info(f"Fitting Anomaly Detector on {len(X_benigns)} benign rows...")
            self.anomaly_model.fit(X_benigns)

        self.is_fitted_ = True
        return self

    def predict_detailed(self, X: pd.DataFrame) -> Dict[str, Any]:
        """
        Generate complete inference payload:
        - attack_prob (Stage 1)
        - family_probabilities (Stage 2)
        - top_family and top_family_confidence
        - anomaly_score
        """
        X_prep = self.preprocessor.transform(X)

        # Stage 1: P(attack)
        stage1_probs = self.stage1_model.predict_proba(X_prep)[:, 1]

        # Stage 2: Family distributions
        stage2_probs = self.stage2_model.predict_proba(X_prep)

        # Anomaly score
        if self.anomaly_model and self.anomaly_model.is_fitted_:
            anomaly_scores = self.anomaly_model.score_samples(X_prep)
        else:
            anomaly_scores = np.zeros(len(X))

        return {
            "attack_prob": stage1_probs,
            "family_probs": stage2_probs,
            "family_labels": self.family_labels,
            "anomaly_score": anomaly_scores,
            "X_prep": X_prep,
        }
