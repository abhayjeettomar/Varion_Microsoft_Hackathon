"""
Cleaning and normalization rules module (Phase 2).
Enforces deterministic data sanitization:
1. Replaces +/- inf with NaN.
2. Identifies and clips/flags impossible negative values.
3. Downcasts integer and float types for memory efficiency.
4. Generates a consistent column naming map and saves it to column_map.json.
5. Emits a cleaning audit report recording counts affected per rule.
"""

import json
from pathlib import Path
from typing import Any

import numpy as np
import pandas as pd

from varion_ml.logging_utils import logger


def generate_column_map(columns: list[str]) -> dict[str, str]:
    """Generate consistent uppercase/standardized column mapping."""
    col_map = {}
    for c in columns:
        clean_name = c.strip()
        col_map[c] = clean_name
    return col_map


def clean_dataframe(
    df: pd.DataFrame,
    is_training: bool = False,
    drop_constant_cols: list[str] | None = None,
) -> tuple[pd.DataFrame, dict[str, Any]]:
    """
    Apply deterministic cleaning rules to df.
    Returns cleaned dataframe and a statistics dictionary of affected rows/cells.
    """
    stats: dict[str, Any] = {
        "initial_rows": len(df),
        "initial_cols": len(df.columns),
        "inf_replaced_count": 0,
        "negative_values_clipped_count": 0,
        "nan_count_post_clean": 0,
        "constant_cols_dropped": [],
        "dtypes_downcasted": {},
    }

    df_clean = df.copy()

    # Rule 1: Replace +/- inf with NaN
    numeric_cols = df_clean.select_dtypes(include=[np.number]).columns.tolist()
    for col in numeric_cols:
        inf_mask = np.isinf(df_clean[col])
        inf_count = int(inf_mask.sum())
        if inf_count > 0:
            stats["inf_replaced_count"] += inf_count
            df_clean.loc[inf_mask, col] = np.nan

    # Rule 2: Flag and clip impossible negative values in non-negative physical flow metrics
    non_negative_prefixes = [
        "IN_",
        "OUT_",
        "FLOW_DURATION",
        "DURATION_",
        "NUM_PKTS",
        "MIN_",
        "MAX_",
        "TCP_WIN",
    ]
    for col in numeric_cols:
        if any(col.startswith(p) for p in non_negative_prefixes):
            neg_mask = df_clean[col] < 0
            neg_cnt = int(neg_mask.sum())
            if neg_cnt > 0:
                stats["negative_values_clipped_count"] += neg_cnt
                df_clean.loc[neg_mask, col] = 0

    # Rule 3: Drop constant columns if specified (e.g. FTP_COMMAND_RET_CODE)
    if drop_constant_cols:
        to_drop = [c for c in drop_constant_cols if c in df_clean.columns]
        if to_drop:
            df_clean.drop(columns=to_drop, inplace=True)
            stats["constant_cols_dropped"] = to_drop

    # Rule 4: Downcast feature dtypes for memory optimization (exclude label columns)
    label_cols = ["Label", "Attack", "label", "attack", "attack_cat", "class"]
    for col in df_clean.select_dtypes(include=["int64", "float64"]).columns:
        if col.lower() in [lc.lower() for lc in label_cols]:
            continue
        old_dtype = str(df_clean[col].dtype)
        if "int" in old_dtype:
            # Check min/max to fit in int32 or int16
            c_min = df_clean[col].min()
            c_max = df_clean[col].max()
            if c_min >= 0 and c_max <= np.iinfo(np.uint32).max:
                df_clean[col] = pd.to_numeric(df_clean[col], downcast="unsigned")
            else:
                df_clean[col] = pd.to_numeric(df_clean[col], downcast="integer")
        elif "float" in old_dtype:
            df_clean[col] = df_clean[col].astype(np.float32)
        new_dtype = str(df_clean[col].dtype)
        if old_dtype != new_dtype:
            stats["dtypes_downcasted"][col] = {"from": old_dtype, "to": new_dtype}

    stats["final_rows"] = len(df_clean)
    stats["final_cols"] = len(df_clean.columns)
    stats["nan_count_post_clean"] = int(df_clean.isna().sum().sum())

    return df_clean, stats


def run_clean(dataset_name: str = "nfcsecicids2018v2") -> dict[str, Any]:
    """Run cleaning on raw dataset and output reports/cleaning_report.json."""
    raw_dir = Path("ml/data/raw") / dataset_name
    parquet_files = list(raw_dir.glob("*.parquet"))
    if not parquet_files:
        raise FileNotFoundError(f"No parquet files in {raw_dir}")

    # Read schema/columns
    first_file = parquet_files[0]
    df_sample = pd.read_parquet(first_file).head(10000)

    col_map = generate_column_map(df_sample.columns.tolist())
    reports_dir = Path("ml/reports")
    reports_dir.mkdir(parents=True, exist_ok=True)

    with open(reports_dir / "column_map.json", "w", encoding="utf-8") as f:
        json.dump(col_map, f, indent=2)

    _cleaned_sample, stats = clean_dataframe(df_sample, is_training=True)

    clean_report = {
        "dataset_name": dataset_name,
        "sample_cleaned_rows": len(df_sample),
        "rules_applied": [
            "inf_to_nan",
            "clip_negative_physical_metrics",
            "downcast_numeric_dtypes",
            "standardize_column_map",
        ],
        "statistics": stats,
    }

    with open(reports_dir / "cleaning_report.json", "w", encoding="utf-8") as f:
        json.dump(clean_report, f, indent=2)

    logger.info(f"Cleaning report saved to {reports_dir / 'cleaning_report.json'}")
    return clean_report
