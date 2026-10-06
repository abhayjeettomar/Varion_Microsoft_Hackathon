"""
Stratified Bootstrap Confidence Interval Computation (Phase 9).
Computes 95% confidence intervals (2.5% and 97.5% percentiles) across bootstrap replicates.
"""

from typing import Any, Dict, List
import numpy as np
from sklearn.utils import resample

from varion_ml.evaluation.metrics import compute_binary_metrics


def compute_bootstrap_cis(
    y_true: np.ndarray,
    probs: np.ndarray,
    threshold: float = 0.5,
    n_resamples: int = 100,
    random_state: int = 42,
) -> Dict[str, Dict[str, float]]:
    """
    Perform stratified bootstrap resampling to compute 95% CIs.
    """
    rng = np.random.RandomState(random_state)
    boot_metrics: Dict[str, List[float]] = {
        "pr_auc": [],
        "roc_auc": [],
        "f1": [],
        "recall": [],
        "precision": [],
        "fpr": [],
    }

    n_samples = len(y_true)
    for i in range(n_resamples):
        # Stratified bootstrap resample indices
        idx_pos = np.where(y_true == 1)[0]
        idx_neg = np.where(y_true == 0)[0]

        res_pos = rng.choice(idx_pos, size=len(idx_pos), replace=True)
        res_neg = rng.choice(idx_neg, size=len(idx_neg), replace=True)
        sample_idx = np.concatenate([res_pos, res_neg])

        y_b = y_true[sample_idx]
        p_b = probs[sample_idx]

        m = compute_binary_metrics(y_b, p_b, threshold=threshold)
        for k in boot_metrics:
            boot_metrics[k].append(m[k])

    ci_results = {}
    for metric_name, values in boot_metrics.items():
        arr = np.array(values)
        ci_results[metric_name] = {
            "mean": float(np.mean(arr)),
            "std": float(np.std(arr)),
            "ci_lower_2.5": float(np.percentile(arr, 2.5)),
            "ci_upper_97.5": float(np.percentile(arr, 97.5)),
        }

    return ci_results
