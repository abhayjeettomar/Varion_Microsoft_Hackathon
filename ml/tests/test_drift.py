"""
Phase 12 Drift Monitoring & Statistical Testing Unit Tests
"""

import numpy as np
import pytest

from varion_ml.drift.ks import benjamini_hochberg_correction, calculate_ks_2samp
from varion_ml.drift.psi import calculate_psi


def test_psi_identical_and_shifted():
    # Identical distributions -> PSI ~ 0
    ref = np.random.normal(loc=10.0, scale=2.0, size=2000)
    cur_same = np.random.normal(loc=10.0, scale=2.0, size=2000)
    psi_same = calculate_psi(ref, cur_same)
    assert psi_same < 0.05, f"Expected small PSI for identical distribution, got {psi_same}"

    # Heavily shifted distribution -> large PSI
    cur_shifted = np.random.normal(loc=50.0, scale=2.0, size=2000)
    psi_shifted = calculate_psi(ref, cur_shifted)
    assert psi_shifted > 0.25, f"Expected large PSI for shifted distribution, got {psi_shifted}"


def test_ks_and_benjamini_hochberg():
    ref = np.random.uniform(0, 100, 1000)
    cur = np.random.uniform(0, 100, 1000)
    _, p_val = calculate_ks_2samp(ref, cur)
    assert p_val > 0.01  # Should not reject null for identical distributions

    p_values = [0.0001, 0.002, 0.04, 0.20, 0.80]
    rejections = benjamini_hochberg_correction(p_values, alpha=0.05)
    assert rejections[0] is True  # 0.0001 should reject
    assert rejections[-1] is False  # 0.80 should not reject
