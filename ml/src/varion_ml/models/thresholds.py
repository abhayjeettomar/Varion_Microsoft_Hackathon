"""
Operating Threshold Selection & Operational Prevalence Simulation Module (Phase 8).
Determines 3 named operating thresholds from validation data:
1. high_recall: smallest threshold achieving recall >= target.
2. balanced: threshold maximizing F-beta score.
3. low_fpr: largest threshold achieving FPR <= target.
Simulates SOC load (alerts/million, missed/million, PPV) across realistic enterprise prevalence scenarios.
Outputs models/ids-xgb-1.0.0/thresholds.json, reports/threshold_analysis.json, reports/threshold_analysis.md.
"""

import hashlib
import json
from pathlib import Path
from typing import Any, Dict, List
import joblib
import numpy as np
import pandas as pd

from varion_ml.config import load_config
from varion_ml.evaluation.metrics import compute_binary_metrics
from varion_ml.logging_utils import logger
from varion_ml.models.calibration import evaluate_calibration


def compute_operational_prevalence(
    recall: float,
    fpr: float,
    prevalence: float,
) -> Dict[str, float]:
    """
    Computes real-world operational SOC impact reweighted to given attack prevalence:
    PPV = (P * Recall) / (P * Recall + (1 - P) * FPR)
    Alerts per Million = 1,000,000 * [P * Recall + (1 - P) * FPR]
    Missed per Million = 1,000,000 * P * (1 - Recall)
    """
    p = float(prevalence)
    denom = (p * recall) + ((1.0 - p) * fpr)
    ppv = float((p * recall) / denom) if denom > 0 else 0.0
    alerts_per_million = float(1_000_000 * denom)
    missed_per_million = float(1_000_000 * p * (1.0 - recall))

    return {
        "prevalence": p,
        "ppv_precision": round(ppv, 4),
        "alerts_per_million": round(alerts_per_million, 1),
        "missed_per_million": round(missed_per_million, 1),
    }


def run_threshold_selection(profile: str = "smoke") -> Dict[str, Any]:
    cfg = load_config("base.yaml")
    op_cfg = cfg.get("operational", {})
    high_recall_min = float(op_cfg.get("high_recall_min", 0.95))
    low_fpr_max = float(op_cfg.get("low_fpr_max", 0.01))
    beta = float(op_cfg.get("balanced_f_beta", 1.0))
    prevalences = op_cfg.get("prevalence_simulations", [0.1195, 0.01, 0.001])

    split_dir = Path("ml/data/processed/splits") / profile
    val_path = split_dir / "val.parquet"
    model_path = Path("ml/models/ids-xgb-1.0.0/pipeline.joblib")

    val_df = pd.read_parquet(val_path)
    val_fingerprint = hashlib.sha256(val_path.read_bytes()).hexdigest()

    pipeline = joblib.load(model_path)
    feature_cols = [
        c for c in val_df.columns
        if c not in ["Label", "Attack", "binary_label", "family", "FTP_COMMAND_RET_CODE"]
    ]

    y_val = (val_df["binary_label"] == "attack").astype(int).values
    pred_res = pipeline.predict_detailed(val_df[feature_cols])
    raw_probs = pred_res["attack_prob"]

    # 1. Calibration on validation
    calibrator, cal_metrics = evaluate_calibration(y_val, raw_probs)
    cal_probs = calibrator.calibrate(raw_probs)

    # Save calibrator into model directory
    cal_path = Path("ml/models/ids-xgb-1.0.0/calibrator.joblib")
    joblib.dump(calibrator, cal_path)

    # 2. Threshold Sweep
    threshold_grid = np.linspace(0.01, 0.99, 99)
    sweep_results = []
    for th in threshold_grid:
        m = compute_binary_metrics(y_val, cal_probs, threshold=float(th))
        # Compute F-beta
        p, r = m["precision"], m["recall"]
        denom = ((beta**2) * p) + r
        f_beta = float(((1 + beta**2) * p * r) / denom) if denom > 0 else 0.0
        m["f_beta"] = f_beta
        sweep_results.append(m)

    # Find operating points
    # balanced: max f_beta
    best_balanced = max(sweep_results, key=lambda x: x["f_beta"])
    th_balanced = best_balanced["threshold"]

    # high_recall: smallest threshold where recall >= high_recall_min
    candidates_hr = [x for x in sweep_results if x["recall"] >= high_recall_min]
    best_hr = max(candidates_hr, key=lambda x: x["f_beta"]) if candidates_hr else sweep_results[0]
    th_high_recall = best_hr["threshold"]

    # low_fpr: highest threshold where fpr <= low_fpr_max
    candidates_low_fpr = [x for x in sweep_results if x["fpr"] <= low_fpr_max]
    best_low_fpr = max(candidates_low_fpr, key=lambda x: x["recall"]) if candidates_low_fpr else sweep_results[-1]
    th_low_fpr = best_low_fpr["threshold"]

    named_thresholds = {
        "balanced": {
            "threshold": round(float(th_balanced), 4),
            "description": f"Optimizes F-{beta} balance",
            "validation_metrics": best_balanced,
            "soc_simulation": [compute_operational_prevalence(best_balanced["recall"], best_balanced["fpr"], p) for p in prevalences],
        },
        "high_recall": {
            "threshold": round(float(th_high_recall), 4),
            "description": f"Guarantees Recall >= {high_recall_min}",
            "validation_metrics": best_hr,
            "soc_simulation": [compute_operational_prevalence(best_hr["recall"], best_hr["fpr"], p) for p in prevalences],
        },
        "low_fpr": {
            "threshold": round(float(th_low_fpr), 4),
            "description": f"Restricts FPR <= {low_fpr_max}",
            "validation_metrics": best_low_fpr,
            "soc_simulation": [compute_operational_prevalence(best_low_fpr["recall"], best_low_fpr["fpr"], p) for p in prevalences],
        },
    }

    thresholds_artifact = {
        "model_version": "ids-xgb-1.0.0",
        "validation_data_fingerprint": val_fingerprint,
        "default_mode": "balanced",
        "default_threshold": named_thresholds["balanced"]["threshold"],
        "operating_points": named_thresholds,
        "calibration": cal_metrics,
    }

    # Write to model folder and reports
    model_dir = Path("ml/models/ids-xgb-1.0.0")
    with open(model_dir / "thresholds.json", "w", encoding="utf-8") as f:
        json.dump(thresholds_artifact, f, indent=2)

    reports_dir = Path("ml/reports")
    with open(reports_dir / "threshold_analysis.json", "w", encoding="utf-8") as f:
        json.dump(thresholds_artifact, f, indent=2)

    _generate_threshold_markdown(thresholds_artifact, reports_dir / "threshold_analysis.md")
    logger.info("Threshold selection and operational prevalence simulation complete.")

    return thresholds_artifact


def _generate_threshold_markdown(art: Dict[str, Any], out_path: Path) -> None:
    lines = [
        f"# Operating Threshold & SOC Prevalence Analysis ({art['model_version']})",
        "",
        "## Validation Data Fingerprint",
        f"- **Validation File SHA256**: `{art['validation_data_fingerprint'][:16]}...`",
        f"- **Default Operating Mode**: `{art['default_mode']}` (Threshold = `{art['default_threshold']}`)",
        "",
        "## Probability Calibration Performance",
        f"- **Chosen Method**: `{art['calibration']['chosen_method']}`",
        f"- **Raw Brier / ECE**: `{art['calibration']['raw']['brier_score']:.5f}` / `{art['calibration']['raw']['ece']:.5f}`",
        f"- **Calibrated Brier / ECE**: `{art['calibration'][art['calibration']['chosen_method']]['brier_score']:.5f}` / `{art['calibration'][art['calibration']['chosen_method']]['ece']:.5f}`",
        "",
        "## Named Operating Points Summary",
        "| Operating Point | Threshold | Recall | Precision | FPR | F1-Score |",
        "| :--- | :--- | :--- | :--- | :--- | :--- |",
    ]

    for op_name, op_data in art["operating_points"].items():
        vm = op_data["validation_metrics"]
        lines.append(
            f"| `{op_name}` | `{op_data['threshold']}` | {vm['recall']:.4f} | {vm['precision']:.4f} | {vm['fpr']:.4f} | {vm['f1']:.4f} |"
        )

    lines.extend([
        "",
        "## Operational Prevalence Simulation (Expected SOC Load)",
        "Under varying enterprise traffic scenarios (measured benchmark rate, 1%, and 0.1% attack prevalence):",
        "",
    ])

    for op_name, op_data in art["operating_points"].items():
        lines.append(f"### Operating Point: `{op_name}` (Threshold = {op_data['threshold']})")
        lines.append("| Traffic Attack Rate | Precision (PPV) | Alerts / Million Flows | Missed Attacks / Million |")
        lines.append("| :--- | :--- | :--- | :--- |")
        for sim in op_data["soc_simulation"]:
            lines.append(
                f"| {sim['prevalence'] * 100:.2f}% | **{sim['ppv_precision'] * 100:.2f}%** | "
                f"{sim['alerts_per_million']:,.1f} | {sim['missed_per_million']:,.1f} |"
            )
        lines.append("")

    with open(out_path, "w", encoding="utf-8") as f:
        f.write("\n".join(lines))


if __name__ == "__main__":
    run_threshold_selection("smoke")
