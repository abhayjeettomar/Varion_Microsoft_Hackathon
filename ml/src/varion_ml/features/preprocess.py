"""
Feature Preprocessing Pipeline (Phase 5).
Constructs a scikit-learn ColumnTransformer / Pipeline fitted strictly on training data.
Handles:
1. Port bucketing vs raw retention ablation.
2. Training quantile winsorization (clipping extreme heavy tails).
3. Log1p transformation for count/byte/rate features.
4. Categorical one-hot encoding with handle_unknown='ignore'.
5. Median imputation for robust inference.
"""

from typing import Any, Dict, List, Optional
import numpy as np
import pandas as pd
from sklearn.base import BaseEstimator, TransformerMixin
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

from varion_ml.logging_utils import logger


class InfReplacer(BaseEstimator, TransformerMixin):
    """Replaces +/- infinity and float overflows with NaN before imputation."""
    def fit(self, X, y=None):
        self.is_fitted_ = True
        return self

    def transform(self, X):
        X_arr = np.asarray(X, dtype=np.float64).copy()
        X_arr[np.isinf(X_arr)] = np.nan
        # Clip any extreme floating point overflow > 1e18
        large_pos = X_arr > 1e18
        large_neg = X_arr < -1e18
        X_arr[large_pos] = 1e18
        X_arr[large_neg] = -1e18
        return X_arr


class PortBucketer(BaseEstimator, TransformerMixin):
    """
    Buckets Layer 4 ports into standard IANA ranges:
    0: Well-known (0-1023)
    1: Registered (1024-49151)
    2: Ephemeral / Dynamic (49152-65535)
    """
    def __init__(self, mode: str = "bucket"):
        self.mode = mode

    def fit(self, X, y=None):
        self.is_fitted_ = True
        return self

    def transform(self, X):
        X_arr = np.asarray(X, dtype=np.float64)
        if self.mode == "drop":
            return np.zeros((X_arr.shape[0], 0))
        elif self.mode == "raw":
            return X_arr
        elif self.mode == "bucket":
            # Map into 0, 1, 2
            bucketed = np.zeros_like(X_arr, dtype=np.int32)
            bucketed[(X_arr >= 1024) & (X_arr <= 49151)] = 1
            bucketed[X_arr > 49151] = 2
            return bucketed
        else:
            raise ValueError(f"Unknown port handling mode: {self.mode}")


class QuantileWinsorizer(BaseEstimator, TransformerMixin):
    """
    Clips extreme values at training quantiles (e.g. 99.9th percentile).
    Fit strictly on training data; never peeks at validation/test.
    """
    def __init__(self, upper_quantile: float = 0.999):
        self.upper_quantile = upper_quantile
        self.upper_bounds_: Dict[int, float] = {}

    def fit(self, X, y=None):
        X_arr = np.asarray(X, dtype=np.float64)
        for j in range(X_arr.shape[1]):
            col_vals = X_arr[:, j]
            valid_vals = col_vals[~np.isnan(col_vals)]
            if len(valid_vals) > 0:
                self.upper_bounds_[j] = float(np.quantile(valid_vals, self.upper_quantile))
            else:
                self.upper_bounds_[j] = 1e9
        return self

    def transform(self, X):
        X_arr = np.asarray(X, dtype=np.float64).copy()
        for j, bound in self.upper_bounds_.items():
            col_vals = X_arr[:, j]
            col_vals[col_vals > bound] = bound
            X_arr[:, j] = col_vals
        return X_arr


class Log1pTransform(BaseEstimator, TransformerMixin):
    """Applies log(1 + x) to non-negative features."""
    def fit(self, X, y=None):
        self.is_fitted_ = True
        return self

    def transform(self, X):
        X_arr = np.asarray(X, dtype=np.float64)
        # Clip negative to 0 before log1p
        return np.log1p(np.maximum(0.0, X_arr))


def build_preprocessor(
    feature_cols: List[str],
    port_mode: str = "bucket",
    use_scaler: bool = False,
    winsorize: bool = True,
    log1p_cols: Optional[List[str]] = None,
) -> ColumnTransformer:
    """
    Build scikit-learn ColumnTransformer.
    """
    port_cols = [c for c in ["L4_SRC_PORT", "L4_DST_PORT"] if c in feature_cols]
    cat_cols = [c for c in ["PROTOCOL", "L7_PROTO"] if c in feature_cols]

    if log1p_cols is None:
        log1p_cols = [
            "IN_BYTES", "OUT_BYTES", "IN_PKTS", "OUT_PKTS",
            "FLOW_DURATION_MILLISECONDS", "DURATION_IN", "DURATION_OUT",
            "SRC_TO_DST_AVG_THROUGHPUT", "DST_TO_SRC_AVG_THROUGHPUT",
            "SRC_TO_DST_SECOND_BYTES", "DST_TO_SRC_SECOND_BYTES",
            "RETRANSMITTED_IN_BYTES", "RETRANSMITTED_OUT_BYTES",
        ]
    log_features = [c for c in log1p_cols if c in feature_cols]

    standard_num_cols = [
        c for c in feature_cols
        if c not in port_cols and c not in cat_cols and c not in log_features
    ]

    transformers = []

    # 1. Port pipeline
    if port_cols and port_mode != "drop":
        port_pipe_steps = [
            ("inf", InfReplacer()),
            ("imputer", SimpleImputer(strategy="constant", fill_value=0)),
            ("bucketer", PortBucketer(mode=port_mode)),
        ]
        if port_mode == "bucket":
            port_pipe_steps.append(("ohe", OneHotEncoder(categories=[[0, 1, 2]] * len(port_cols), handle_unknown="ignore", sparse_output=False)))
        elif use_scaler and port_mode == "raw":
            port_pipe_steps.append(("scaler", StandardScaler()))
        transformers.append(("ports", Pipeline(port_pipe_steps), port_cols))

    # 2. Categorical pipeline
    if cat_cols:
        cat_pipe = Pipeline([
            ("inf", InfReplacer()),
            ("imputer", SimpleImputer(strategy="constant", fill_value=-1)),
            ("ohe", OneHotEncoder(handle_unknown="ignore", sparse_output=False)),
        ])
        transformers.append(("cat", cat_pipe, cat_cols))

    # 3. Log1p heavy tail features pipeline
    if log_features:
        log_steps = [
            ("inf", InfReplacer()),
            ("imputer", SimpleImputer(strategy="median")),
            ("log1p", Log1pTransform()),
        ]
        if winsorize:
            log_steps.append(("winsor", QuantileWinsorizer(upper_quantile=0.999)))
        if use_scaler:
            log_steps.append(("scaler", StandardScaler()))
        transformers.append(("log_num", Pipeline(log_steps), log_features))

    # 4. Standard numerical features pipeline
    if standard_num_cols:
        num_steps = [
            ("inf", InfReplacer()),
            ("imputer", SimpleImputer(strategy="median")),
        ]
        if winsorize:
            num_steps.append(("winsor", QuantileWinsorizer(upper_quantile=0.999)))
        if use_scaler:
            num_steps.append(("scaler", StandardScaler()))
        transformers.append(("standard_num", Pipeline(num_steps), standard_num_cols))

    preprocessor = ColumnTransformer(
        transformers=transformers,
        remainder="drop",
        sparse_threshold=0.0,
    )

    return preprocessor
