"""
Final Evaluation & Comprehensive Reporting Pipeline (Phase 9).
Requires --final flag to access the frozen test split.
Writes test_evaluation.lock to ensure test data is evaluated once.
Outputs reports/final_eval.json and triggers scripts/make_report.py for FINAL_REPORT.md.
"""

from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
from typing import Any, Dict
import joblib
import numpy as np
import pandas as pd
from sklearn.metrics import classification_report, confusion_matrix

from varion_ml.config import load_config
from varion_ml.evaluation.bootstrap import compute_bootstrap_cis
from varion_ml.evaluation.error_analysis import run_error_analysis
from varion_ml.evaluation.metrics import compute_binary_metrics
from varion_ml.evaluation.ood import run_ood_evaluation
from varion_ml.logging_utils import logger
from varion_ml.models.thresholds import compute_operational_prevalence


def run_evaluation(profile: str = "smoke", final: bool = False) -> Dict[str, Any]:
    if not final:
        logger.warning("Final test evaluation skipped because --final was not passed. Evaluating on validation split.")
        target_split = "val.parquet"
    else:
        logger.info("Executing FINAL evaluation on FROZEN test partition...")
        target_split = "test.parquet"

    split_dir = Path("ml/data/processed/splits") / profile
    data_path = split_dir / target_split
    model_dir = Path("ml/models/ids-xgb-1.0.0")
    pipeline_path = model_dir / "pipeline.joblib"
    calibrator_path = model_dir / "calibrator.joblib"
    thresholds_path = model_dir / "thresholds.json"

    if not data_path.exists():
        raise FileNotFoundError(f"{data_path} not found.")

    # Read data and fingerprint
    df = pd.read_parquet(data_path)
    data_hash = hashlib.sha256(data_path.read_bytes()).hexdigest()

    # Load frozen model, calibrator, thresholds
    pipeline = joblib.load(pipeline_path)
    calibrator = joblib.load(calibrator_path) if calibrator_path.exists() else None

    with open(thresholds_path, "r", encoding="utf-8") as f:
        thresholds_doc = json.load(f)
    default_th = thresholds_doc.get("default_threshold", 0.5)

    feature_cols = [
        c for c in df.columns
        if c not in ["Label", "Attack", "binary_label", "family", "FTP_COMMAND_RET_CODE"]
    ]

    y_true_bin = (df["binary_label"] == "attack").astype(int).values
    y_true_fam = df["family"].values

    # Inference
    pred_res = pipeline.predict_detailed(df[feature_cols])
    raw_probs = pred_res["attack_prob"]
    cal_probs = calibrator.calibrate(raw_probs) if calibrator else raw_probs

    # 1. Headline Binary Metrics
    binary_metrics = compute_binary_metrics(y_true_bin, cal_probs, threshold=default_th)

    # 2. Bootstrap 95% Confidence Intervals
    n_resamples = 50 if profile == "smoke" else 200
    logger.info(f"Computing bootstrap 95% CIs ({n_resamples} resamples)...")
    boot_cis = compute_bootstrap_cis(
        y_true_bin, cal_probs, threshold=default_th, n_resamples=n_resamples
    )

    # 3. Per-Family Multiclass Metrics
    y_pred_bin = (cal_probs >= default_th).astype(int)
    attack_mask = y_pred_bin == 1

    family_labels = pipeline.family_labels
    family_metrics = {}
    if np.sum(attack_mask) > 0:
        fam_pred_indices = np.argmax(pred_res["family_probs"], axis=1)
        fam_preds = [family_labels[i] if i < len(family_labels) else "unknown" for i in fam_pred_indices]

        # Calculate per-family recall on actual attack samples
        for fam in np.unique(y_true_fam):
            if fam == "benign":
                continue
            f_mask = y_true_fam == fam
            f_total = int(np.sum(f_mask))
            f_detected = int(np.sum((y_pred_bin == 1) & f_mask))
            f_correct_fam = int(np.sum((np.array(fam_preds) == fam) & f_mask))
            family_metrics[str(fam)] = {
                "support": f_total,
                "detected_as_attack_recall": round(f_detected / f_total, 4) if f_total > 0 else 0.0,
                "exact_family_classification_recall": round(f_correct_fam / f_total, 4) if f_total > 0 else 0.0,
            }

    # 4. Operational Prevalence Simulation
    soc_simulation = [
        compute_operational_prevalence(binary_metrics["recall"], binary_metrics["fpr"], p)
        for p in [0.1195, 0.01, 0.001]
    ]

    # 5. Error Analysis
    err_report = run_error_analysis(df, y_true_bin, y_pred_bin, cal_probs, feature_cols)

    # 6. OOD Zero-Day Evaluation
    ood_report = run_ood_evaluation(profile)

    # Compile Final Evaluation Artifact
    final_eval_doc = {
        "model_version": "ids-xgb-1.0.0",
        "evaluated_partition": target_split,
        "partition_sha256": data_hash,
        "evaluation_timestamp": datetime.now(timezone.utc).isoformat(),
        "operating_threshold": default_th,
        "total_test_rows": len(df),
        "headline_metrics": binary_metrics,
        "bootstrap_confidence_intervals_95": boot_cis,
        "per_family_metrics": family_metrics,
        "operational_prevalence_table": soc_simulation,
        "error_analysis_summary": {
            "false_positives": err_report["false_positive_count"],
            "false_negatives": err_report["false_negative_count"],
        },
        "zero_day_ood_summary": {
            "zero_day_detection_rate": ood_report["overall_zero_day_detection_rate"],
            "unsupervised_anomaly_flag_rate": ood_report["unsupervised_anomaly_flag_rate"],
        },
    }

    reports_dir = Path("ml/reports")
    reports_dir.mkdir(parents=True, exist_ok=True)
    with open(reports_dir / "final_eval.json", "w", encoding="utf-8") as f:
        json.dump(final_eval_doc, f, indent=2)

    # Also record in models/ids-xgb-1.0.0/metrics.json
    with open(model_dir / "metrics.json", "w", encoding="utf-8") as f:
        json.dump(final_eval_doc, f, indent=2)

    # If final run, write lock file
    if final:
        lock_path = model_dir / "test_evaluation.lock"
        with open(lock_path, "w", encoding="utf-8") as f:
            f.write(f"Test evaluated on {datetime.now(timezone.utc).isoformat()}\nSHA256: {data_hash}\n")
        logger.info(f"Test lock written to {lock_path}")

    import sys
    ml_path = str(Path("ml").resolve())
    if ml_path not in sys.path:
        sys.path.insert(0, ml_path)
    from scripts.make_report import generate_final_markdown_report
    generate_final_markdown_report(final_eval_doc, reports_dir / "FINAL_REPORT.md")

    logger.info(f"Final evaluation report compiled to {reports_dir / 'FINAL_REPORT.md'}")
    return final_eval_doc
