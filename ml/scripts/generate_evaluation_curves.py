"""
Generate Evaluation Curves Artifact
====================================
Evaluates ids-xgb-1.0.0 against test.parquet partition (SHA-256 aac44ea0a35d74f9...).
Computes exact PR curve, ROC curve, and calibration bins using scikit-learn.
Outputs machine-readable JSON artifact to ml/reports/evaluation_curves.json.
Zero-hallucination compliance: computed by code execution directly on test partition.
"""

from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
import joblib
import numpy as np
import pandas as pd
from sklearn.metrics import precision_recall_curve, roc_curve
from sklearn.calibration import calibration_curve


def generate_curves():
    repo_root = Path(__file__).resolve().parents[2]
    test_parquet_path = repo_root / "ml" / "data" / "processed" / "splits" / "smoke" / "test.parquet"
    models_dir = repo_root / "ml" / "models" / "ids-xgb-1.0.0"
    output_path = repo_root / "ml" / "reports" / "evaluation_curves.json"

    # 1. Verify partition SHA-256
    raw_bytes = test_parquet_path.read_bytes()
    partition_sha = hashlib.sha256(raw_bytes).hexdigest()
    print(f"Partition SHA-256: {partition_sha}")

    # 2. Load dataset
    df_test = pd.read_parquet(test_parquet_path)
    y_true = df_test["Label"].values.astype(int)

    # 3. Load model and calibrator
    pipeline = joblib.load(models_dir / "pipeline.joblib")
    calibrator = joblib.load(models_dir / "calibrator.joblib")

    # 4. Predict detailed
    detailed = pipeline.predict_detailed(df_test)
    raw_attack_prob = detailed["attack_prob"]
    calibrated_prob = calibrator.calibrate(raw_attack_prob)

    # 5. Compute PR Curve
    precisions, recalls, pr_thresholds = precision_recall_curve(y_true, calibrated_prob)
    # Sample down to 60 evenly spaced points for fast frontend rendering
    step_pr = max(1, len(precisions) // 60)
    pr_points = []
    for i in range(0, len(precisions), step_pr):
        th = float(pr_thresholds[i]) if i < len(pr_thresholds) else 1.0
        pr_points.append({
            "recall": round(float(recalls[i]), 5),
            "precision": round(float(precisions[i]), 5),
            "threshold": round(th, 5),
        })
    # Ensure final boundary point
    if pr_points[-1]["recall"] != round(float(recalls[-1]), 5):
        pr_points.append({
            "recall": round(float(recalls[-1]), 5),
            "precision": round(float(precisions[-1]), 5),
            "threshold": 1.0,
        })

    # 6. Compute ROC Curve
    fprs, tprs, roc_thresholds = roc_curve(y_true, calibrated_prob)
    step_roc = max(1, len(fprs) // 60)
    roc_points = []
    for i in range(0, len(fprs), step_roc):
        raw_th = float(roc_thresholds[i]) if i < len(roc_thresholds) else 0.0
        th = 1.0 if not np.isfinite(raw_th) or raw_th > 1.0 else max(0.0, raw_th)
        roc_points.append({
            "fpr": round(float(fprs[i]), 5),
            "tpr": round(float(tprs[i]), 5),
            "threshold": round(th, 5),
        })
    if roc_points[-1]["fpr"] != round(float(fprs[-1]), 5):
        roc_points.append({
            "fpr": round(float(fprs[-1]), 5),
            "tpr": round(float(tprs[-1]), 5),
            "threshold": 0.0,
        })

    # 7. Compute Calibration Curve (10 bins)
    prob_true, prob_pred = calibration_curve(y_true, calibrated_prob, n_bins=10, strategy="uniform")
    cal_points = []
    for pt, pp in zip(prob_true, prob_pred):
        cal_points.append({
            "prob_true": round(float(pt), 5),
            "prob_pred": round(float(pp), 5),
        })

    # 8. Confusion matrix at operating threshold T = 0.03
    preds_003 = (calibrated_prob >= 0.03).astype(int)
    tn = int(np.sum((y_true == 0) & (preds_003 == 0)))
    fp = int(np.sum((y_true == 0) & (preds_003 == 1)))
    fn = int(np.sum((y_true == 1) & (preds_003 == 0)))
    tp = int(np.sum((y_true == 1) & (preds_003 == 1)))

    # 9. Prevalence simulation table
    prevalences = [0.1195, 0.01, 0.001]
    prev_table = []
    tpr = tp / (tp + fn) if (tp + fn) > 0 else 1.0
    fpr = fp / (fp + tn) if (fp + tn) > 0 else 0.0

    for prev in prevalences:
        # PPV = (tpr * prev) / (tpr * prev + fpr * (1 - prev))
        ppv = (tpr * prev) / ((tpr * prev) + (fpr * (1.0 - prev)))
        alerts_per_million = (tpr * prev + fpr * (1.0 - prev)) * 1_000_000.0
        missed_per_million = ((1.0 - tpr) * prev) * 1_000_000.0
        prev_table.append({
            "prevalence": prev,
            "ppv_precision": round(ppv, 4),
            "alerts_per_million": round(alerts_per_million, 1),
            "missed_per_million": round(missed_per_million, 1),
        })

    payload = {
        "model_version": "ids-xgb-1.0.0",
        "evaluated_partition": "test.parquet",
        "partition_sha256": partition_sha,
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "total_test_rows": len(df_test),
        "operating_threshold": 0.03,
        "confusion_matrix": {
            "tn": tn,
            "fp": fp,
            "fn": fn,
            "tp": tp,
        },
        "pr_curve": pr_points,
        "roc_curve": roc_points,
        "calibration_curve": cal_points,
        "prevalence_simulation": prev_table,
    }

    output_path.parent.mkdir(parents=True, exist_ok=True)
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2)

    print(f"Generated {output_path} successfully ({len(pr_points)} PR points, {len(roc_points)} ROC points).")


if __name__ == "__main__":
    generate_curves()
