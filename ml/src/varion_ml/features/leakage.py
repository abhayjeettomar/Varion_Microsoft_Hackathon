"""
Data Leakage Review Module (Phase 3).
Computes single-feature AUC against binary label, evaluates near-perfect separators,
identifies testbed-specific artifacts, and writes reports/leakage_review.md.
"""

import json
from pathlib import Path
from typing import Any, Dict, List
import numpy as np
import pandas as pd
from sklearn.metrics import roc_auc_score

from varion_ml.logging_utils import logger


def evaluate_feature_leakage(sample_df: pd.DataFrame, label_col: str = "Label") -> Dict[str, Any]:
    """
    Computes single-feature ROC-AUC for every feature against label_col.
    Flags features with single-feature AUC > 0.98 or < 0.02 (near perfect separation).
    """
    y = sample_df[label_col].values
    results: Dict[str, float] = {}
    flagged: List[Dict[str, Any]] = []

    numeric_cols = [
        c for c in sample_df.select_dtypes(include=[np.number]).columns
        if c not in [label_col, "Attack", "FTP_COMMAND_RET_CODE"]
    ]

    for col in numeric_cols:
        x = sample_df[col].fillna(0).values
        # If constant, skip AUC
        if np.all(x == x[0]):
            continue
        try:
            auc = roc_auc_score(y, x)
            # Normalize so AUC is >= 0.5 (indicates separation in either direction)
            sep_score = max(auc, 1.0 - auc)
            results[col] = float(sep_score)

            if sep_score >= 0.98:
                flagged.append({
                    "feature": col,
                    "separation_auc": float(sep_score),
                    "reason": "Single-feature AUC >= 0.98 indicates potential testbed artifact or strong separator.",
                    "recommended_action": "Evaluate in Phase 5 ablation; consider binning or scaling."
                })
        except Exception as e:
            logger.debug(f"Could not compute AUC for {col}: {e}")

    return {
        "feature_auc_scores": results,
        "flagged_features": flagged,
    }


def run_leakage_review(dataset_name: str = "nfcsecicids2018v2") -> Dict[str, Any]:
    raw_file = Path("ml/data/raw") / dataset_name / "NF-CSE-CIC-IDS2018-V2.parquet"
    if not raw_file.exists():
        raise FileNotFoundError(f"{raw_file} not found.")

    logger.info(f"Loading sample from {raw_file} for leakage evaluation...")
    df = pd.read_parquet(raw_file).head(100000)

    leakage_res = evaluate_feature_leakage(df, label_col="Label")

    out_dir = Path("ml/reports")
    out_dir.mkdir(parents=True, exist_ok=True)
    json_path = out_dir / "leakage_review.json"
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump(leakage_res, f, indent=2)

    # Generate Markdown Report
    md_path = out_dir / "leakage_review.md"
    _generate_leakage_markdown(leakage_res, md_path)

    logger.info(f"Leakage review written to {md_path}")
    return leakage_res


def _generate_leakage_markdown(res: Dict[str, Any], out_path: Path) -> None:
    lines = [
        "# Feature Leakage & Single-Feature Discriminative Power Review",
        "",
        "## Summary",
        "This review evaluates single-feature AUC against binary ground truth (`Label`).",
        "A feature with single-feature AUC near 1.0 (or 0.0) can indicate an artificial testbed artifact,",
        "label leakage, or extreme class separation.",
        "",
        "## Flagged High-Separation Features (AUC >= 0.98)",
    ]

    flagged = res.get("flagged_features", [])
    if not flagged:
        lines.append("- **No features flagged with extreme leakage (AUC >= 0.98).**")
    else:
        for f in flagged:
            lines.append(f"- **`{f['feature']}`**: AUC = {f['separation_auc']:.4f}. {f['reason']} Action: {f['recommended_action']}")

    lines.extend([
        "",
        "## All Evaluated Features Single-Feature Separation AUC",
        "| Feature | Separation AUC | Status |",
        "| :--- | :--- | :--- |",
    ])

    sorted_scores = sorted(res.get("feature_auc_scores", {}).items(), key=lambda x: x[1], reverse=True)
    for feat, score in sorted_scores:
        status = "⚠️ Flagged" if score >= 0.98 else ("High" if score >= 0.85 else "Moderate/Normal")
        lines.append(f"| `{feat}` | {score:.4f} | {status} |")

    lines.extend([
        "",
        "## Identifier & Port Policy Decision",
        "- **IP Addresses & Timestamps**: Excluded from model features by default (prevents testbed subnet memorization).",
        "- **L4 Ports (`L4_SRC_PORT`, `L4_DST_PORT`)**: Retained as port category / bucketing candidates.",
        "  - Well-known services (0-1023), Registered (1024-49151), Ephemeral (49152-65535).",
        "  - Ablated in Phase 5 to prevent overfitting to specific target server ports.",
    ])

    with open(out_path, "w", encoding="utf-8") as f:
        f.write("\n".join(lines))
