"""
Probability Calibration Module (Phase 8).
Calibrates probabilities strictly on a validation slice (never on test data).
Compares Isotonic Regression vs Platt Scaling (Sigmoid).
Selects the optimal method based on Brier Score and Expected Calibration Error (ECE).
"""

from typing import Any, Dict, Tuple
import numpy as np
from sklearn.calibration import CalibratedClassifierCV
from sklearn.isotonic import IsotonicRegression
from sklearn.linear_model import LogisticRegression

from varion_ml.evaluation.metrics import compute_binary_metrics, compute_expected_calibration_error
from varion_ml.logging_utils import logger


class ProbabilityCalibrator:
    def __init__(self, method: str = "isotonic"):
        self.method = method
        self.calibrator_ = None
        self.is_fitted_ = False

    def fit(self, y_true: np.ndarray, raw_probs: np.ndarray):
        """Fit calibration curve on validation predictions."""
        logger.info(f"Fitting ProbabilityCalibrator using method='{self.method}' on {len(raw_probs)} validation scores...")
        if self.method == "isotonic":
            self.calibrator_ = IsotonicRegression(out_of_bounds="clip", y_min=0.0, y_max=1.0)
            self.calibrator_.fit(raw_probs, y_true)
        elif self.method == "sigmoid":
            # Platt scaling: LogisticRegression on log-odds
            eps = 1e-7
            p_clipped = np.clip(raw_probs, eps, 1.0 - eps)
            log_odds = np.log(p_clipped / (1.0 - p_clipped)).reshape(-1, 1)
            self.calibrator_ = LogisticRegression()
            self.calibrator_.fit(log_odds, y_true)
        else:
            raise ValueError(f"Unknown calibration method: {self.method}")

        self.is_fitted_ = True
        return self

    def calibrate(self, raw_probs: np.ndarray) -> np.ndarray:
        """Calibrate raw probabilities."""
        if not self.is_fitted_:
            return raw_probs

        if self.method == "isotonic":
            cal_probs = self.calibrator_.predict(raw_probs)
        elif self.method == "sigmoid":
            eps = 1e-7
            p_clipped = np.clip(raw_probs, eps, 1.0 - eps)
            log_odds = np.log(p_clipped / (1.0 - p_clipped)).reshape(-1, 1)
            cal_probs = self.calibrator_.predict_proba(log_odds)[:, 1]

        return np.clip(cal_probs, 0.0, 1.0)


def evaluate_calibration(
    y_true: np.ndarray,
    raw_probs: np.ndarray,
) -> Tuple[ProbabilityCalibrator, Dict[str, Any]]:
    """
    Evaluates raw, isotonic, and sigmoid calibration on validation set.
    Picks the best calibrator based on Brier Score.
    """
    raw_brier = compute_binary_metrics(y_true, raw_probs)["brier_score"]
    raw_ece = compute_expected_calibration_error(y_true, raw_probs)

    # Half split of validation for fitting calibrator and evaluating calibration
    n_val = len(y_true)
    split_idx = n_val // 2
    y_cal_fit, raw_fit = y_true[:split_idx], raw_probs[:split_idx]
    y_cal_eval, raw_eval = y_true[split_idx:], raw_probs[split_idx:]

    # Isotonic
    cal_iso = ProbabilityCalibrator(method="isotonic").fit(y_cal_fit, raw_fit)
    iso_eval_probs = cal_iso.calibrate(raw_eval)
    iso_brier = compute_binary_metrics(y_cal_eval, iso_eval_probs)["brier_score"]
    iso_ece = compute_expected_calibration_error(y_cal_eval, iso_eval_probs)

    # Sigmoid / Platt
    cal_sig = ProbabilityCalibrator(method="sigmoid").fit(y_cal_fit, raw_fit)
    sig_eval_probs = cal_sig.calibrate(raw_eval)
    sig_brier = compute_binary_metrics(y_cal_eval, sig_eval_probs)["brier_score"]
    sig_ece = compute_expected_calibration_error(y_cal_eval, sig_eval_probs)

    # Choose winner
    if iso_brier <= sig_brier:
        winner = "isotonic"
        best_calibrator = ProbabilityCalibrator(method="isotonic").fit(y_true, raw_probs)
    else:
        winner = "sigmoid"
        best_calibrator = ProbabilityCalibrator(method="sigmoid").fit(y_true, raw_probs)

    cal_report = {
        "raw": {"brier_score": raw_brier, "ece": raw_ece},
        "isotonic": {"brier_score": iso_brier, "ece": iso_ece},
        "sigmoid": {"brier_score": sig_brier, "ece": sig_ece},
        "chosen_method": winner,
    }

    logger.info(f"Calibration evaluated. Raw ECE: {raw_ece:.5f}, Chosen ({winner}) ECE: {cal_report[winner]['ece']:.5f}")
    return best_calibrator, cal_report
