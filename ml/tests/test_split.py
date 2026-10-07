"""
Phase 4 Split and Leakage-Safeguard Tests
"""

import hashlib
from pathlib import Path

import pandas as pd
import pytest


def _row_hash(row, cols):
    val_str = "|".join(str(row[c]) for c in cols)
    return hashlib.md5(val_str.encode("utf-8")).hexdigest()


def test_split_files_exist():
    split_dir = Path("ml/data/processed/splits/smoke")
    if not split_dir.exists():
        pytest.skip("Smoke splits not yet created.")

    assert (split_dir / "train.parquet").exists()
    assert (split_dir / "val.parquet").exists()
    assert (split_dir / "test.parquet").exists()
    assert (split_dir / "zero_day_holdout.parquet").exists()
    assert (split_dir / "split_summary.json").exists()


def test_no_feature_hash_leakage():
    split_dir = Path("ml/data/processed/splits/smoke")
    if not (split_dir / "train.parquet").exists():
        pytest.skip("Smoke splits not yet created.")

    train_df = pd.read_parquet(split_dir / "train.parquet")
    val_df = pd.read_parquet(split_dir / "val.parquet")
    test_df = pd.read_parquet(split_dir / "test.parquet")

    feature_cols = [
        c for c in train_df.columns
        if c not in ["Label", "Attack", "binary_label", "family", "FTP_COMMAND_RET_CODE"]
    ]

    train_hashes = set(train_df[feature_cols].apply(lambda r: _row_hash(r, feature_cols), axis=1))
    val_hashes = set(val_df[feature_cols].apply(lambda r: _row_hash(r, feature_cols), axis=1))
    test_hashes = set(test_df[feature_cols].apply(lambda r: _row_hash(r, feature_cols), axis=1))

    # Assert ZERO intersection between train and val
    val_overlap = train_hashes.intersection(val_hashes)
    assert len(val_overlap) == 0, f"Found {len(val_overlap)} leaking hashes between train and val"

    # Assert ZERO intersection between train and test
    test_overlap = train_hashes.intersection(test_hashes)
    assert len(test_overlap) == 0, f"Found {len(test_overlap)} leaking hashes between train and test"


def test_zero_day_holdout_quarantine():
    split_dir = Path("ml/data/processed/splits/smoke")
    if not (split_dir / "train.parquet").exists():
        pytest.skip("Smoke splits not yet created.")

    train_df = pd.read_parquet(split_dir / "train.parquet")
    zero_day_df = pd.read_parquet(split_dir / "zero_day_holdout.parquet")

    # Assert bot and infiltration are completely absent from training
    train_families = set(train_df["family"].unique())
    assert "bot" not in train_families, "Bot must be held out for zero-day evaluation"
    assert "infiltration" not in train_families, "Infiltration must be held out for zero-day evaluation"

    # Assert zero_day_df has held-out families
    zd_families = set(zero_day_df["family"].unique())
    assert "bot" in zd_families or "infiltration" in zd_families
