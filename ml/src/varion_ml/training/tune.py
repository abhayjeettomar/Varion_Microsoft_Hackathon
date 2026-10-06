"""
Hyperparameter Optimization Module via Optuna (Phase 7).
Tuning executed strictly on stratified training folds.
Persists study to SQLite for fault tolerance and resumption.
"""

from pathlib import Path
from typing import Any, Dict
import numpy as np
import optuna
import pandas as pd
from sklearn.model_selection import StratifiedKFold
from xgboost import XGBClassifier

from varion_ml.config import load_config
from varion_ml.evaluation.metrics import compute_binary_metrics
from varion_ml.features.preprocess import build_preprocessor
from varion_ml.logging_utils import logger


def run_tuning(profile: str = "smoke") -> Dict[str, Any]:
    cfg = load_config(profile)
    split_dir = Path("ml/data/processed/splits") / profile
    train_df = pd.read_parquet(split_dir / "train.parquet")

    feature_cols = [
        c for c in train_df.columns
        if c not in ["Label", "Attack", "binary_label", "family", "FTP_COMMAND_RET_CODE"]
    ]

    y_train = (train_df["binary_label"] == "attack").astype(int).values

    # Preprocess train data once for fast Optuna iterations
    prep = build_preprocessor(feature_cols, port_mode="bucket", use_scaler=False, winsorize=True)
    X_prep = prep.fit_transform(train_df[feature_cols])

    n_trials = cfg.get("tuning", {}).get("n_trials", 5)
    db_path = Path("ml/models/optuna_study.sqlite")
    db_path.parent.mkdir(parents=True, exist_ok=True)
    storage_url = f"sqlite:///{db_path}"

    logger.info(f"Starting Optuna tuning ({n_trials} trials) stored at {storage_url}...")

    def objective(trial):
        params = {
            "max_depth": trial.suggest_int("max_depth", 4, 8),
            "learning_rate": trial.suggest_float("learning_rate", 0.05, 0.2, log=True),
            "n_estimators": trial.suggest_int("n_estimators", 30, 100),
            "subsample": trial.suggest_float("subsample", 0.7, 1.0),
            "colsample_bytree": trial.suggest_float("colsample_bytree", 0.7, 1.0),
            "scale_pos_weight": trial.suggest_float("scale_pos_weight", 1.0, 3.0),
            "tree_method": "hist",
            "device": "cuda" if profile != "smoke" else "cpu",
            "random_state": 42,
            "eval_metric": "logloss",
        }

        # 2-fold CV on train split
        cv = StratifiedKFold(n_splits=2, shuffle=True, random_state=42)
        pr_aucs = []

        for train_idx, val_idx in cv.split(X_prep, y_train):
            X_tr, y_tr = X_prep[train_idx], y_train[train_idx]
            X_va, y_va = X_prep[val_idx], y_train[val_idx]

            clf = XGBClassifier(**params)
            clf.fit(X_tr, y_tr)
            probs = clf.predict_proba(X_va)[:, 1]
            metrics = compute_binary_metrics(y_va, probs)
            pr_aucs.append(metrics["pr_auc"])

        return float(np.mean(pr_aucs))

    study = optuna.create_study(
        study_name=f"tune_stage1_{profile}",
        storage=storage_url,
        load_if_exists=True,
        direction="maximize",
    )

    # Silence Optuna info logs during optimization
    optuna.logging.set_verbosity(optuna.logging.WARNING)
    study.optimize(objective, n_trials=n_trials)

    best_params = study.best_params
    logger.info(f"Tuning complete! Best PR-AUC: {study.best_value:.4f}")
    logger.info(f"Best parameters: {best_params}")

    return best_params
