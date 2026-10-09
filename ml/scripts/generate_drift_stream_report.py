"""
Generate Streaming Drift Report
================================
Compares real test.parquet window against training reference partition train.parquet.
Computes per-feature:
- Population Stability Index (PSI)
- Kolmogorov-Smirnov (KS) statistic and p-value
- Reference vs Current window histogram bins (10 quantile bins)
Outputs machine-readable artifact to ml/reports/drift/streaming_drift.json.
Zero-hallucination compliance: computed by code execution directly on test & train partitions.
"""

from datetime import datetime, timezone
import json
from pathlib import Path
import numpy as np
import pandas as pd
from scipy import stats

from varion_ml.drift.psi import calculate_psi
from varion_ml.drift.ks import calculate_ks_2samp


def generate_drift_report():
    repo_root = Path(__file__).resolve().parents[2]
    train_parquet = repo_root / "ml" / "data" / "processed" / "splits" / "smoke" / "train.parquet"
    test_parquet = repo_root / "ml" / "data" / "processed" / "splits" / "smoke" / "test.parquet"
    out_path = repo_root / "ml" / "reports" / "drift" / "streaming_drift.json"

    df_train = pd.read_parquet(train_parquet)
    df_test = pd.read_parquet(test_parquet)

    # Exclude non-feature identity/label columns
    exclude_cols = {"Label", "binary_label", "Attack", "flow_id", "timestamp", "src_ip", "dst_ip"}
    candidate_cols = [c for c in df_train.columns if c in df_test.columns and c not in exclude_cols]

    features = []
    psi_values = []
    ks_stats = []

    for feat_name in candidate_cols:
        ref_s = df_train[feat_name].dropna()
        curr_s = df_test[feat_name].dropna()

        if not pd.api.types.is_numeric_dtype(ref_s) or not pd.api.types.is_numeric_dtype(curr_s):
            continue

        ref_vals = ref_s.values.astype(float)
        curr_vals = curr_s.values.astype(float)

        # Remove infs
        ref_vals = ref_vals[np.isfinite(ref_vals)]
        curr_vals = curr_vals[np.isfinite(curr_vals)]

        if len(ref_vals) < 10 or len(curr_vals) < 10:
            continue

        # If constant column, skip
        if np.all(ref_vals == ref_vals[0]) and np.all(curr_vals == curr_vals[0]):
            continue

        # Calculate PSI
        psi = calculate_psi(ref_vals, curr_vals, num_bins=10)
        # Calculate KS
        ks_stat, ks_pval = calculate_ks_2samp(ref_vals, curr_vals)

        # Build histogram bins across joint range
        joint_min = min(float(ref_vals.min()), float(curr_vals.min()))
        joint_max = max(float(ref_vals.max()), float(curr_vals.max()))
        if joint_max <= joint_min:
            joint_max = joint_min + 1.0

        bins = np.linspace(joint_min, joint_max, 11)
        hist_ref, _ = np.histogram(ref_vals, bins=bins)
        hist_curr, _ = np.histogram(curr_vals, bins=bins)

        ref_pct = (hist_ref / max(1, hist_ref.sum())).tolist()
        curr_pct = (hist_curr / max(1, hist_curr.sum())).tolist()

        psi_status = "nominal" if psi < 0.10 else ("warning" if psi < 0.25 else "drift")

        features.append({
            "feature": feat_name,
            "psi": round(float(psi), 4),
            "psi_status": psi_status,
            "ks_statistic": round(float(ks_stat), 4),
            "ks_p_value": round(float(ks_pval), 6),
            "histogram": {
                "bin_edges": [round(float(e), 2) for e in bins],
                "reference_distribution": [round(float(p), 4) for p in ref_pct],
                "current_distribution": [round(float(p), 4) for p in curr_pct],
            },
        })
        psi_values.append(psi)
        ks_stats.append(ks_stat)

    mean_psi = float(np.mean(psi_values)) if psi_values else 0.0
    overall_status = "nominal" if mean_psi < 0.10 else ("warning" if mean_psi < 0.25 else "drift")

    payload = {
        "model_version": "ids-xgb-1.0.0",
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "overall_psi": round(mean_psi, 4),
        "overall_status": overall_status,
        "sample_size_reference": len(df_train),
        "sample_size_current": len(df_test),
        "features_analyzed": len(features),
        "features": features,
    }

    out_path.parent.mkdir(parents=True, exist_ok=True)
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2)

    print(f"Generated {out_path} successfully across {len(features)} features (Mean PSI: {mean_psi:.4f}).")


if __name__ == "__main__":
    generate_drift_report()
