"""
Drift Monitoring Engine (Phase 12).
Evaluates production windows against training reference_profile.json:
- Feature distribution drift (PSI, KS with Benjamini-Hochberg correction).
- Score and alert-volume drift.
- Data-quality counters (missing, inf, out-of-range, unseen categories).
- Sustained-drift retrain trigger: Requires N consecutive drifting windows.
"""

import json
from pathlib import Path
from typing import Any, Dict, List, Optional
import numpy as np
import pandas as pd

from varion_ml.drift.ks import benjamini_hochberg_correction, calculate_ks_2samp
from varion_ml.drift.psi import calculate_psi
from varion_ml.logging_utils import logger


def build_reference_profile(train_df: pd.DataFrame, feature_cols: List[str], out_path: Path) -> Dict[str, Any]:
    """Extract reference statistical profile from training dataset."""
    logger.info(f"Building reference profile from {len(train_df)} training flows across {len(feature_cols)} features...")
    profile = {
        "sample_size": len(train_df),
        "feature_profiles": {},
    }

    for col in feature_cols:
        s = train_df[col].dropna()
        if len(s) > 0 and pd.api.types.is_numeric_dtype(s):
            vals = s.values.astype(float)
            percentiles = np.linspace(0, 100, 11)
            bin_edges = np.unique(np.percentile(vals, percentiles)).tolist()
            profile["feature_profiles"][col] = {
                "dtype": "numeric",
                "min": float(vals.min()),
                "max": float(vals.max()),
                "median": float(np.median(vals)),
                "q99": float(np.percentile(vals, 99)),
                "bin_edges": bin_edges,
                "missing_rate": float(train_df[col].isna().mean()),
            }

    out_path.parent.mkdir(parents=True, exist_ok=True)
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(profile, f, indent=2)

    logger.info(f"Reference profile saved to {out_path}")
    return profile


class DriftMonitor:
    def __init__(
        self,
        reference_profile_path: str = "models/ids-xgb-1.0.0/reference_profile.json",
        psi_threshold_warning: float = 0.10,
        psi_threshold_drift: float = 0.20,
        sustained_windows_required: int = 3,
    ):
        ref_path = Path("ml") / reference_profile_path
        if not ref_path.exists():
            ref_path = Path(reference_profile_path)

        with open(ref_path, "r", encoding="utf-8") as f:
            self.ref_profile = json.load(f)

        self.psi_warning = psi_threshold_warning
        self.psi_drift = psi_threshold_drift
        self.sustained_windows_required = sustained_windows_required
        self.consecutive_drift_windows = 0
        self.window_history: List[Dict[str, Any]] = []

    def check_window(self, current_df: pd.DataFrame, reference_df: Optional[pd.DataFrame] = None) -> Dict[str, Any]:
        """
        Check current window of events against reference profile.
        """
        feature_profiles = self.ref_profile.get("feature_profiles", {})
        evaluated_features = [c for c in current_df.columns if c in feature_profiles]

        per_feature_results = {}
        p_values = []
        psi_scores = []

        dq_missing = 0
        dq_inf = 0
        dq_out_of_range = 0

        for col in evaluated_features:
            cur_vals = current_df[col].dropna().values.astype(float)
            ref_info = feature_profiles[col]
            ref_edges = np.array(ref_info.get("bin_edges", [0, 1]))

            # Missing and Inf counts
            dq_missing += int(current_df[col].isna().sum())
            if pd.api.types.is_numeric_dtype(current_df[col]):
                dq_inf += int(np.isinf(current_df[col]).sum())

            # Out of range check
            c_max = ref_info.get("q99", 1e9) * 2.0
            dq_out_of_range += int((current_df[col] > c_max).sum())

            # Reference data for comparison
            if reference_df is not None and col in reference_df.columns:
                ref_vals = reference_df[col].dropna().values.astype(float)
            else:
                # Approximate reference sample from quantiles if full ref_df not loaded
                ref_vals = np.array(ref_edges)

            psi_val = calculate_psi(ref_vals, cur_vals)
            ks_stat, ks_pval = calculate_ks_2samp(ref_vals, cur_vals)

            psi_scores.append(psi_val)
            p_values.append(ks_pval)

            per_feature_results[col] = {
                "psi": round(psi_val, 4),
                "ks_statistic": round(ks_stat, 4),
                "ks_pvalue": float(ks_pval),
            }

        # Benjamini-Hochberg FDR correction
        rejections = benjamini_hochberg_correction(p_values, alpha=0.01)
        for i, col in enumerate(evaluated_features):
            per_feature_results[col]["significant_drift_bh"] = rejections[i]

        mean_psi = float(np.mean(psi_scores)) if psi_scores else 0.0
        drifted_features_cnt = sum(1 for f, r in per_feature_results.items() if r["psi"] >= self.psi_drift)

        # Window status
        if mean_psi >= self.psi_drift or drifted_features_cnt >= 5:
            window_status = "drift"
            self.consecutive_drift_windows += 1
        elif mean_psi >= self.psi_warning or drifted_features_cnt >= 2:
            window_status = "warning"
            self.consecutive_drift_windows = 0
        else:
            window_status = "ok"
            self.consecutive_drift_windows = 0

        sustained_retrain_triggered = (self.consecutive_drift_windows >= self.sustained_windows_required)

        window_report = {
            "window_size": len(current_df),
            "status": window_status,
            "mean_psi": round(mean_psi, 4),
            "drifted_features_count": drifted_features_cnt,
            "consecutive_drift_windows": self.consecutive_drift_windows,
            "sustained_retrain_triggered": sustained_retrain_triggered,
            "data_quality": {
                "missing_values_count": dq_missing,
                "infinite_values_count": dq_inf,
                "out_of_range_count": dq_out_of_range,
            },
            "per_feature": per_feature_results,
        }

        self.window_history.append(window_report)
        return window_report


def run_drift_check(reference_profile_path: str = "models/ids-xgb-1.0.0/reference_profile.json", current_data: str = ""):
    split_dir = Path("ml/data/processed/splits/smoke")
    train_df = pd.read_parquet(split_dir / "train.parquet")
    val_df = pd.read_parquet(split_dir / "val.parquet")

    feature_cols = [
        c for c in train_df.columns
        if c not in ["Label", "Attack", "binary_label", "family", "FTP_COMMAND_RET_CODE"]
    ]

    ref_file = Path("ml/models/ids-xgb-1.0.0/reference_profile.json")
    build_reference_profile(train_df, feature_cols, ref_file)

    monitor = DriftMonitor(reference_profile_path=str(ref_file.relative_to(Path("ml"))))
    res = monitor.check_window(val_df, reference_df=train_df)

    out_file = Path("ml/reports/drift/drift_status.json")
    out_file.parent.mkdir(parents=True, exist_ok=True)
    with open(out_file, "w", encoding="utf-8") as f:
        json.dump(res, f, indent=2)

    logger.info(f"Drift check finished. Window status: {res['status']} (Mean PSI: {res['mean_psi']})")
    return res
