"""
Population Stability Index (PSI) Module (Phase 12).
Measures distributional shift of numeric features against training reference bins.
Handles empty bins gracefully using Laplace smoothing / epsilon.
"""

from typing import Tuple
import numpy as np


def calculate_psi(
    expected: np.ndarray,
    actual: np.ndarray,
    num_bins: int = 10,
    epsilon: float = 1e-4,
) -> float:
    """
    Calculate Population Stability Index (PSI) between reference (expected) and current (actual).
    Rule of thumb:
      PSI < 0.10: No significant change
      0.10 <= PSI < 0.20: Moderate shift (warning)
      PSI >= 0.20: Significant distribution drift
    """
    exp_clean = expected[~np.isnan(expected)]
    act_clean = actual[~np.isnan(actual)]

    if len(exp_clean) == 0 or len(act_clean) == 0:
        return 0.0

    # Determine quantile bin edges from reference (expected)
    percentiles = np.linspace(0, 100, num_bins + 1)
    bin_edges = np.percentile(exp_clean, percentiles)
    # Ensure strictly increasing bins
    bin_edges = np.unique(bin_edges)
    if len(bin_edges) < 2:
        return 0.0

    # Add margins to edges to cover all ranges
    bin_edges[0] = -np.inf
    bin_edges[-1] = np.inf

    # Calculate counts
    exp_counts, _ = np.histogram(exp_clean, bins=bin_edges)
    act_counts, _ = np.histogram(act_clean, bins=bin_edges)

    # Normalize to proportions with epsilon smoothing
    exp_props = (exp_counts / len(exp_clean)) + epsilon
    act_props = (act_counts / len(act_clean)) + epsilon

    # Re-normalize
    exp_props /= np.sum(exp_props)
    act_props /= np.sum(act_props)

    # PSI Formula: sum((Actual - Expected) * ln(Actual / Expected))
    psi_val = np.sum((act_props - exp_props) * np.log(act_props / exp_props))
    return float(max(0.0, psi_val))
