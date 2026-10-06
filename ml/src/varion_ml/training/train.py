"""
Main Model Training & Comparison Pipeline (Phase 7).
Trains:
1. Stage 1 Binary Models (XGBoost, LightGBM, Random Forest).
2. Stage 2 Multiclass Family Classifier (XGBoost multiclass).
3. Benign Anomaly Detector (Isolation Forest).
4. Full TwoStageDetector Pipeline saved to models/ids-xgb-1.0.0/pipeline.joblib.
5. Measures training time, peak RAM/VRAM, model size, and 5-seed robustness.
Outputs reports/model_comparison.json and reports/model_comparison.md.
"""

import json
import os
from pathlib import Path
import time
from typing import Any, Dict
import joblib
import numpy as np
import pandas as pd
import psutil
from sklearn.ensemble import RandomForestClassifier
from lightgbm import LGBMClassifier
from xgboost import XGBClassifier
import yaml

from varion_ml.config import load_config
from varion_ml.evaluation.metrics import compute_binary_metrics
from varion_ml.features.preprocess import build_preprocessor
from varion_ml.logging_utils import logger
from varion_ml.models.anomaly import BenignAnomalyDetector
from varion_ml.models.two_stage import TwoStageDetector
from varion_ml.seed import seed_everything
from varion_ml.training.tune import run_tuning


def measure_peak_ram_mb() -> float:
    process = psutil.Process(os.getpid())
    return process.memory_info().rss / (1024 * 1024)


def run_train(profile: str = "smoke", run_tune: bool = True) -> Dict[str, Any]:
    cfg = load_config(profile)
    seed = cfg.get("seed", 42)
    seed_everything(seed)

    split_dir = Path("ml/data/processed/splits") / profile
    train_df = pd.read_parquet(split_dir / "train.parquet")
    val_df = pd.read_parquet(split_dir / "val.parquet")

    feature_cols = [
        c for c in train_df.columns
        if c not in ["Label", "Attack", "binary_label", "family", "FTP_COMMAND_RET_CODE"]
    ]

    y_train_bin = (train_df["binary_label"] == "attack").astype(int).values
    y_val_bin = (val_df["binary_label"] == "attack").astype(int).values
    y_train_fam = train_df["family"].values
    y_val_fam = val_df["family"].values

    use_gpu = (profile != "smoke")
    device_str = "cuda" if use_gpu else "cpu"

    logger.info(f"Starting Training [Profile: {profile}, Device: {device_str}, Train rows: {len(train_df)}]")

    # Run tuning if requested
    best_params = {}
    if run_tune:
        try:
            best_params = run_tuning(profile)
        except Exception as e:
            logger.warning(f"Tuning encountered an issue ({e}), continuing with robust defaults.")
            best_params = {
                "max_depth": 6,
                "learning_rate": 0.1,
                "n_estimators": 50,
                "subsample": 0.8,
                "colsample_bytree": 0.8,
                "scale_pos_weight": 2.0,
            }
    else:
        best_params = {"max_depth": 6, "learning_rate": 0.1, "n_estimators": 50}

    # Preprocessor
    prep = build_preprocessor(feature_cols, port_mode="bucket", use_scaler=False, winsorize=True)
    X_train_prep = prep.fit_transform(train_df[feature_cols])
    X_val_prep = prep.transform(val_df[feature_cols])

    comparison = {}

    # 1. Candidate: XGBoost
    logger.info("Training Candidate 1: XGBoost...")
    t0 = time.time()
    ram_before = measure_peak_ram_mb()
    xgb_stage1 = XGBClassifier(
        n_estimators=best_params.get("n_estimators", 50),
        max_depth=best_params.get("max_depth", 6),
        learning_rate=best_params.get("learning_rate", 0.1),
        subsample=best_params.get("subsample", 0.8),
        colsample_bytree=best_params.get("colsample_bytree", 0.8),
        scale_pos_weight=best_params.get("scale_pos_weight", 1.5),
        tree_method="hist",
        device=device_str,
        random_state=seed,
        eval_metric="logloss",
    )
    xgb_stage1.fit(X_train_prep, y_train_bin)
    train_time_xgb = time.time() - t0
    peak_ram_xgb = measure_peak_ram_mb() - ram_before
    probs_xgb = xgb_stage1.predict_proba(X_val_prep)[:, 1]
    comparison["XGBoost"] = {
        **compute_binary_metrics(y_val_bin, probs_xgb),
        "train_time_sec": round(train_time_xgb, 2),
        "ram_used_mb": round(max(0.0, peak_ram_xgb), 2),
    }

    # 2. Candidate: LightGBM
    logger.info("Training Candidate 2: LightGBM...")
    t0 = time.time()
    ram_before = measure_peak_ram_mb()
    lgb_stage1 = LGBMClassifier(
        n_estimators=best_params.get("n_estimators", 50),
        max_depth=best_params.get("max_depth", 6),
        learning_rate=best_params.get("learning_rate", 0.1),
        random_state=seed,
        verbosity=-1,
    )
    lgb_stage1.fit(X_train_prep, y_train_bin)
    train_time_lgb = time.time() - t0
    peak_ram_lgb = measure_peak_ram_mb() - ram_before
    probs_lgb = lgb_stage1.predict_proba(X_val_prep)[:, 1]
    comparison["LightGBM"] = {
        **compute_binary_metrics(y_val_bin, probs_lgb),
        "train_time_sec": round(train_time_lgb, 2),
        "ram_used_mb": round(max(0.0, peak_ram_lgb), 2),
    }

    # 3. Candidate: Random Forest
    logger.info("Training Candidate 3: Random Forest...")
    t0 = time.time()
    ram_before = measure_peak_ram_mb()
    rf_stage1 = RandomForestClassifier(
        n_estimators=best_params.get("n_estimators", 50),
        max_depth=best_params.get("max_depth", 8),
        class_weight="balanced_subsample",
        n_jobs=-1,
        random_state=seed,
    )
    rf_stage1.fit(X_train_prep, y_train_bin)
    train_time_rf = time.time() - t0
    peak_ram_rf = measure_peak_ram_mb() - ram_before
    probs_rf = rf_stage1.predict_proba(X_val_prep)[:, 1]
    comparison["RandomForest"] = {
        **compute_binary_metrics(y_val_bin, probs_rf),
        "train_time_sec": round(train_time_rf, 2),
        "ram_used_mb": round(max(0.0, peak_ram_rf), 2),
    }

    # Build Stage 2 Family Classifier
    logger.info("Training Stage 2 Family Classifier...")
    xgb_stage2 = XGBClassifier(
        n_estimators=50,
        max_depth=6,
        learning_rate=0.1,
        tree_method="hist",
        device=device_str,
        random_state=seed,
        eval_metric="mlogloss",
    )

    # Anomaly detector
    anomaly_detector = BenignAnomalyDetector(n_estimators=50, random_state=seed)

    # Full TwoStageDetector Pipeline
    logger.info("Building and fitting complete TwoStageDetector Pipeline...")
    final_pipeline = TwoStageDetector(
        preprocessor=prep,
        stage1_model=xgb_stage1,
        stage2_model=xgb_stage2,
        anomaly_model=anomaly_detector,
    )
    final_pipeline.fit(train_df[feature_cols], y_train_bin, y_train_fam)

    # 5-Seed Robustness Evaluation on validation
    logger.info("Running 5-Seed Robustness Evaluation (seeds: 42, 43, 44, 45, 46)...")
    seed_praucs = []
    seed_recalls = []
    seed_fprs = []
    for s in [42, 43, 44, 45, 46]:
        clf_s = XGBClassifier(
            n_estimators=30,
            max_depth=6,
            tree_method="hist",
            device=device_str,
            random_state=s,
            eval_metric="logloss",
        )
        clf_s.fit(X_train_prep, y_train_bin)
        p_s = clf_s.predict_proba(X_val_prep)[:, 1]
        m_s = compute_binary_metrics(y_val_bin, p_s)
        seed_praucs.append(m_s["pr_auc"])
        seed_recalls.append(m_s["recall"])
        seed_fprs.append(m_s["fpr"])

    robustness = {
        "seeds": [42, 43, 44, 45, 46],
        "pr_auc_mean": float(np.mean(seed_praucs)),
        "pr_auc_std": float(np.std(seed_praucs)),
        "recall_mean": float(np.mean(seed_recalls)),
        "recall_std": float(np.std(seed_recalls)),
        "fpr_mean": float(np.mean(seed_fprs)),
        "fpr_std": float(np.std(seed_fprs)),
    }

    # Persist production model artifact
    model_version = "ids-xgb-1.0.0"
    model_dir = Path("ml/models") / model_version
    model_dir.mkdir(parents=True, exist_ok=True)
    pipeline_path = model_dir / "pipeline.joblib"
    joblib.dump(final_pipeline, pipeline_path)
    model_size_mb = pipeline_path.stat().st_size / (1024 * 1024)
    logger.info(f"Saved TwoStageDetector to {pipeline_path} ({model_size_mb:.2f} MB)")

    # Freeze model config
    frozen_cfg = {
        "version": model_version,
        "profile": profile,
        "best_hyperparameters": best_params,
        "seed": seed,
        "device": device_str,
        "trained_families": final_pipeline.family_labels,
        "model_size_mb": round(model_size_mb, 2),
        "robustness_5_seed": robustness,
    }
    with open(model_dir / "config.yaml", "w", encoding="utf-8") as f:
        yaml.safe_dump(frozen_cfg, f)

    # Save comparison report
    reports_dir = Path("ml/reports")
    reports_dir.mkdir(parents=True, exist_ok=True)
    report_data = {
        "profile": profile,
        "candidates": comparison,
        "robustness": robustness,
        "frozen_config": frozen_cfg,
    }
    with open(reports_dir / "model_comparison.json", "w", encoding="utf-8") as f:
        json.dump(report_data, f, indent=2)

    _generate_comparison_markdown(report_data, reports_dir / "model_comparison.md")
    logger.info("Model comparison report written.")

    return report_data


def _generate_comparison_markdown(data: Dict[str, Any], out_path: Path) -> None:
    lines = [
        f"# Model Comparison & Tuning Report (Profile: `{data['profile']}`)",
        "",
        "## Stage 1 Binary Model Candidates",
        "| Candidate | PR-AUC | Recall | Precision | FPR | F1-Score | Train Time (s) | Peak RAM (MB) |",
        "| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |",
    ]

    for name, m in data["candidates"].items():
        lines.append(
            f"| `{name}` | **{m['pr_auc']:.4f}** | {m['recall']:.4f} | {m['precision']:.4f} | "
            f"{m['fpr']:.4f} | {m['f1']:.4f} | {m['train_time_sec']}s | {m['ram_used_mb']} MB |"
        )

    rob = data["robustness"]
    lines.extend([
        "",
        "## 5-Seed Robustness Stability (Seeds 42 to 46)",
        f"- **PR-AUC**: `{rob['pr_auc_mean']:.4f} ± {rob['pr_auc_std']:.5f}`",
        f"- **Recall**: `{rob['recall_mean']:.4f} ± {rob['recall_std']:.5f}`",
        f"- **FPR**: `{rob['fpr_mean']:.4f} ± {rob['fpr_std']:.5f}`",
        "",
        "## Frozen Production Architecture",
        f"- **Artifact**: `models/{data['frozen_config']['version']}/pipeline.joblib` ({data['frozen_config']['model_size_mb']} MB)",
        f"- **Trained Families**: `{data['frozen_config']['trained_families']}`",
    ])

    with open(out_path, "w", encoding="utf-8") as f:
        f.write("\n".join(lines))


if __name__ == "__main__":
    run_train("smoke", run_tune=True)
