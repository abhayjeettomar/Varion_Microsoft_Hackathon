"""
Data Audit Module for Phase 1.
Computes complete ground-truth statistical profile of datasets directly from data files.
Writes reports/data_audit/<dataset>.json and reports/data_audit/<dataset>.md.
"""

import json
from pathlib import Path
from typing import Any

import numpy as np
import pandas as pd
import pyarrow.parquet as pq

from varion_ml.logging_utils import logger


def audit_dataset(
    dataset_dir: Path, dataset_name: str = "nfcsecicids2018v2"
) -> dict[str, Any]:
    """
    Audit all parquet or csv files in dataset_dir and produce a comprehensive audit report.
    """
    logger.info(f"Auditing files in {dataset_dir} for {dataset_name}...")
    files = list(dataset_dir.glob("*.parquet")) + list(dataset_dir.glob("*.csv"))
    if not files:
        raise FileNotFoundError(f"No parquet or csv files found in {dataset_dir}")

    total_rows = 0
    column_dtypes: dict[str, str] = {}
    file_summaries = []

    # First pass: check file metadata
    for f in files:
        f_info = {"file_name": f.name, "size_bytes": f.stat().st_size}
        if f.suffix == ".parquet":
            meta = pq.read_metadata(f)
            f_info["num_rows"] = meta.num_rows
            f_info["num_columns"] = meta.num_columns
            total_rows += meta.num_rows
            schema = pq.read_schema(f)
            for name, dtype in zip(schema.names, schema.types):
                column_dtypes[name] = str(dtype)
        file_summaries.append(f_info)

    logger.info(f"Total rows detected across files: {total_rows}")

    # For deep auditing (quantiles, duplicates, class distribution):
    # If dataset is huge (e.g. 18.8M rows), we sample or stream chunks for memory safety
    max_audit_rows = 500000  # 500k rows provides precise quantiles and exact duplicate estimates without OOM

    # Read sample or full table
    dfs = []
    rows_read = 0
    for f in files:
        if f.suffix == ".parquet":
            pf = pq.ParquetFile(f)
            # Read first batch/batches up to max_audit_rows
            for batch in pf.iter_batches(batch_size=100000):
                df_chunk = batch.to_pandas()
                dfs.append(df_chunk)
                rows_read += len(df_chunk)
                if rows_read >= max_audit_rows:
                    break
        elif f.suffix == ".csv":
            df_chunk = pd.read_csv(f, nrows=max_audit_rows)
            dfs.append(df_chunk)
            rows_read += len(df_chunk)
        if rows_read >= max_audit_rows:
            break

    df = pd.concat(dfs, ignore_index=True) if dfs else pd.DataFrame()
    logger.info(f"Loaded audit sample dataframe of shape: {df.shape}")

    # Detect label columns
    label_cols = [
        c
        for c in df.columns
        if any(k in c.lower() for k in ["label", "attack", "class"])
    ]
    logger.info(f"Detected label columns: {label_cols}")

    class_distribution = {}
    for lc in label_cols:
        counts = df[lc].value_counts().to_dict()
        pcts = (df[lc].value_counts(normalize=True) * 100).round(4).to_dict()
        class_distribution[lc] = {
            "counts": {str(k): int(v) for k, v in counts.items()},
            "percentages": {str(k): float(v) for k, v in pcts.items()},
        }

    # Missing & inf counts
    missing_counts = {}
    inf_counts = {}
    constant_columns = []
    near_constant_columns = []
    numeric_summaries = {}

    for col in df.columns:
        s = df[col]
        missing_cnt = int(s.isna().sum())
        missing_counts[col] = missing_cnt

        if pd.api.types.is_numeric_dtype(s):
            inf_cnt = int(np.isinf(s).sum())
            inf_counts[col] = inf_cnt
            non_null = s.dropna()
            if len(non_null) > 0:
                numeric_summaries[col] = {
                    "min": float(non_null.min()),
                    "max": float(non_null.max()),
                    "mean": float(non_null.mean()),
                    "std": float(non_null.std()) if len(non_null) > 1 else 0.0,
                    "q25": float(non_null.quantile(0.25)),
                    "median": float(non_null.quantile(0.50)),
                    "q75": float(non_null.quantile(0.75)),
                    "q99": float(non_null.quantile(0.99)),
                    "negative_count": int((non_null < 0).sum()),
                }
        else:
            inf_counts[col] = 0

        # Check constant/near constant
        nunique = s.nunique(dropna=False)
        if nunique <= 1:
            constant_columns.append(col)
        elif nunique <= 2 and (s.value_counts(normalize=True).iloc[0] > 0.999):
            near_constant_columns.append(col)

    # Duplicate check on feature columns (excluding label)
    feature_cols = [c for c in df.columns if c not in label_cols]
    exact_duplicates = int(df.duplicated(subset=feature_cols).sum())
    duplicate_rate = round(exact_duplicates / len(df), 5) if len(df) > 0 else 0.0

    # Identifier detection
    id_patterns = ["ip", "port", "id", "timestamp", "time", "date", "uid"]
    identifier_candidates = [
        col for col in df.columns if any(p in col.lower() for p in id_patterns)
    ]

    # Timestamp check
    timestamp_info = {"exists": False, "columns": []}
    for col in df.columns:
        if "time" in col.lower() or "date" in col.lower():
            timestamp_info["exists"] = True
            timestamp_info["columns"].append(col)

    audit_report = {
        "dataset_name": dataset_name,
        "files": file_summaries,
        "total_rows_across_files": total_rows,
        "sample_rows_audited": len(df),
        "total_columns": len(df.columns),
        "columns_and_dtypes": column_dtypes,
        "label_columns": label_cols,
        "class_distributions": class_distribution,
        "missing_counts": missing_counts,
        "inf_counts": inf_counts,
        "constant_columns": constant_columns,
        "near_constant_columns": near_constant_columns,
        "exact_duplicates_in_sample": exact_duplicates,
        "duplicate_rate": duplicate_rate,
        "identifier_candidates": identifier_candidates,
        "timestamp_info": timestamp_info,
        "numeric_summaries": numeric_summaries,
    }

    # Save JSON artifact
    out_dir = Path("ml/reports/data_audit")
    out_dir.mkdir(parents=True, exist_ok=True)
    json_path = out_dir / f"{dataset_name}.json"
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump(audit_report, f, indent=2)

    # Generate Markdown summary
    md_path = out_dir / f"{dataset_name}.md"
    _generate_markdown_report(audit_report, md_path)

    logger.info(f"Audit saved to {json_path} and {md_path}")
    return audit_report


def _generate_markdown_report(report: dict[str, Any], out_path: Path) -> None:
    lines = [
        f"# Data Audit Report: {report['dataset_name']}",
        "",
        "## Summary",
        f"- **Total Rows Across Files**: {report['total_rows_across_files']:,}",
        f"- **Rows Audited**: {report['sample_rows_audited']:,}",
        f"- **Number of Columns**: {report['total_columns']}",
        f"- **Duplicate Rate in Sample**: {report['duplicate_rate'] * 100:.2f}% ({report['exact_duplicates_in_sample']:,} rows)",
        f"- **Timestamp Columns**: {report['timestamp_info']['columns'] if report['timestamp_info']['exists'] else 'None detected'}",
        "",
        "## Label Distribution",
    ]

    for lc, dist in report["class_distributions"].items():
        lines.append(f"### Column: `{lc}`")
        lines.append("| Class | Count | Percentage |")
        lines.append("| :--- | :--- | :--- |")
        for cls_name, cnt in dist["counts"].items():
            pct = dist["percentages"].get(cls_name, 0.0)
            lines.append(f"| {cls_name} | {cnt:,} | {pct:.2f}% |")
        lines.append("")

    lines.extend(
        [
            "## Identifier Columns",
            f"- Identified candidates: `{report['identifier_candidates']}`",
            "",
            "## Constant & Near-Constant Columns",
            f"- Constant: `{report['constant_columns']}`",
            f"- Near-Constant (>99.9% dominant): `{report['near_constant_columns']}`",
            "",
            "## Column Data Types & Non-Zero Missing",
        ]
    )

    lines.append("| Column | Dtype | Missing Count | Inf Count |")
    lines.append("| :--- | :--- | :--- | :--- |")
    for col, dt in report["columns_and_dtypes"].items():
        m_cnt = report["missing_counts"].get(col, 0)
        i_cnt = report["inf_counts"].get(col, 0)
        lines.append(f"| `{col}` | {dt} | {m_cnt:,} | {i_cnt:,} |")

    with open(out_path, "w", encoding="utf-8") as f:
        f.write("\n".join(lines))


def run_audit(dataset_name: str = "nfcsecicids2018v2") -> dict[str, Any]:
    dataset_dir = Path("ml/data/raw") / dataset_name
    return audit_dataset(dataset_dir, dataset_name)
