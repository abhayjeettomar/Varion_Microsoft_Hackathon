"""
Kolmogorov-Smirnov (KS) Drift Test & Multiple-Testing Correction (Phase 12).
Computes two-sample KS statistic and p-value.
Applies Benjamini-Hochberg False Discovery Rate (FDR) adjustment across all evaluated features.
"""

from typing import Any, Dict, List, Tuple
import numpy as np
from scipy import stats


def calculate_ks_2samp(reference: np.ndarray, current: np.ndarray) -> Tuple[float, float]:
    """
    Computes two-sample Kolmogorov-Smirnov test statistic and asymptotic p-value.
    Returns (statistic, p_value).
    """
    ref_clean = reference[~np.isnan(reference)]
    cur_clean = current[~np.isnan(current)]

    if len(ref_clean) < 5 or len(cur_clean) < 5:
        return 0.0, 1.0

    res = stats.ks_2samp(ref_clean, cur_clean)
    return float(res.statistic), float(res.pvalue)


def benjamini_hochberg_correction(p_values: List[float], alpha: float = 0.05) -> List[bool]:
    """
    Benjamini-Hochberg (BH) False Discovery Rate (FDR) control for multiple hypothesis testing.
    Returns a boolean list indicating which hypotheses (p-values) reject the null (significant drift).
    """
    n = len(p_values)
    if n == 0:
        return []

    # Sort p-values with original indices
    sorted_pairs = sorted(enumerate(p_values), key=lambda x: x[1])
    rejects = [False] * n

    # Find the largest k such that P(k) <= (k / n) * alpha
    max_k = -1
    for rank, (orig_idx, p_val) in enumerate(sorted_pairs, start=1):
        crit_val = (rank / n) * alpha
        if p_val <= crit_val:
            max_k = rank

    if max_k > 0:
        for rank in range(1, max_k + 1):
            orig_idx = sorted_pairs[rank - 1][0]
            rejects[orig_idx] = True

    return rejects
