"""
Phase 2 Cleaning Tests:
1. Cleaning is idempotent (clean(clean(df)) == clean(df)).
2. Labels are never altered.
3. Inf values are converted to NaN.
4. Impossible negatives are clipped.
"""

import numpy as np
import pandas as pd

from varion_ml.data.clean import clean_dataframe


def test_clean_idempotence():
    df = pd.DataFrame(
        {
            "IN_BYTES": [100.0, -50.0, np.inf, 200.0],
            "OUT_BYTES": [50.0, 0.0, -10.0, 400.0],
            "Label": [0, 1, 0, 1],
            "Attack": ["Benign", "Bot", "Benign", "DDoS attacks-LOIC-HTTP"],
        }
    )

    cleaned1, _stats1 = clean_dataframe(df)
    cleaned2, stats2 = clean_dataframe(cleaned1)

    # Values must be identical
    pd.testing.assert_frame_equal(cleaned1, cleaned2)
    # Second pass must have 0 infs and 0 negatives to fix
    assert stats2["inf_replaced_count"] == 0
    assert stats2["negative_values_clipped_count"] == 0


def test_clean_preserves_labels():
    df = pd.DataFrame(
        {
            "IN_BYTES": [10.0, 20.0, -5.0, np.inf],
            "Label": [0, 1, 0, 1],
            "Attack": ["Benign", "SSH-Bruteforce", "Benign", "DDOS attack-HOIC"],
        }
    )

    original_labels = df["Label"].copy()
    original_attacks = df["Attack"].copy()

    cleaned, _ = clean_dataframe(df)

    pd.testing.assert_series_equal(cleaned["Label"], original_labels)
    pd.testing.assert_series_equal(cleaned["Attack"], original_attacks)


def test_clean_inf_and_negative_rules():
    df = pd.DataFrame(
        {
            "IN_BYTES": [-100.0, np.inf, -np.inf, 50.0],
            "FLOW_DURATION_MILLISECONDS": [-10.0, 100.0, 200.0, 300.0],
            "Label": [0, 0, 1, 1],
            "Attack": ["Benign", "Benign", "Bot", "Bot"],
        }
    )

    cleaned, stats = clean_dataframe(df)
    assert stats["inf_replaced_count"] == 2
    assert stats["negative_values_clipped_count"] >= 2
    assert not np.isinf(cleaned["IN_BYTES"]).any()
    assert (cleaned["IN_BYTES"].dropna() >= 0).all()
    assert (cleaned["FLOW_DURATION_MILLISECONDS"] >= 0).all()
