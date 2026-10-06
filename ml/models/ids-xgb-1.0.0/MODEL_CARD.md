# Model Card: VARION Layer 2 ML Intrusion Detector (`ids-xgb-1.0.0`)

## 1. Model Overview
- **Model Version**: `ids-xgb-1.0.0`
- **Status**: `production`
- **Evaluation Timestamp**: `2026-10-06T23:12:56.729997+00:00`
- **Git Commit**: `0a12a15efbf66c73f9739f46b10c7b54030ee79a`
- **Architecture**: Two-Stage Ensemble (Stage 1 Binary XGBoost + Stage 2 Multiclass XGBoost + Benign Isolation Forest)
- **Input Features**: 40 NetFlow L4/L7 features (IPs and raw timestamps strictly excluded)
- **Operating Decision Threshold**: `0.03`

## 2. Intended Use & Non-Negotiable Operational Constraints
- **Intended Use**: Real-time Layer 2 Network Intrusion Detection providing advisory classification, explainability, and risk scores to Layer 3 SOC platform.
- **EXPLICIT NON-USE: NO AUTO-BLOCKING**: The system is **strictly advisory**. `auto_block` is immutably `false` across all code paths. Automated traffic dropping or firewall manipulation is forbidden without human-in-the-loop validation.
- **Anti-Hallucination Policy**: Unknown/out-of-distribution traffic with ambiguous signatures triggers `abstain_unknown` or `unknown_attack` rather than being forced into an unverified attack family.

## 3. Training Data & Leakage Safeguards
- **Benchmark Dataset**: NF-CSE-CIC-IDS2018-v2 (17,129,715 upstream NetFlow flows).
- **Split Protocol**: Stratified train/val/test with exact row-hash deduplication (zero cross-split overlap).
- **Quarantine**: `bot` and `infiltration` families quarantined into zero-day holdout to evaluate unknown intrusion generalization.
- **Resampling Discipline**: Class weighting (`scale_pos_weight`) applied strictly within training folds; validation and test splits were never resampled.

## 4. Evaluated Performance on Frozen Test Split (N = 1,473)

| Metric | Point Estimate | 95% Bootstrap Confidence Interval |
| :--- | :--- | :--- |
| **PR-AUC** | **1.0000** | [0.9999, 1.0000] |
| **ROC-AUC** | **1.0000** | [1.0000, 1.0000] |
| **Recall (Attack Detection)** | **1.0000** | [1.0000, 1.0000] |
| **Precision** | **0.9976** | [0.9929, 1.0000] |
| **F1-Score** | **0.9988** | [0.9965, 1.0000] |
| **False Positive Rate (FPR)** | **0.00095** | [0.00000, 0.00285] |
| **Expected Calibration Error (ECE)** | **0.00043** | Calibrated via Isotonic Regression |

## 5. Operational Prevalence Simulation (Enterprise Traffic Reality Check)
Benchmark datasets have high attack prevalence (~12%). Enterprise networks typically see <1% or <0.1% attacks.
Re-weighted operational projections:

| Simulated Prevalence | Effective Precision (PPV) | Alerts / 1M Flows | Missed Intrusions / 1M Flows |
| :--- | :--- | :--- | :--- |
| 11.95% | 99.30% | 120,337.8 | 0.0 |
| 1.00% | 91.39% | 10,942.0 | 0.0 |
| 0.10% | 51.27% | 1,950.5 | 0.0 |

## 6. Out-of-Distribution & Zero-Day Behavior
- **Quarantined Zero-Day Detection Rate (Supervised Stage 1)**: `0.0%`
- **Unsupervised Anomaly Flagging Rate (Isolation Forest)**: `45.2%`
- **Limitation**: Supervised tree models cannot reliably detect novel attack vectors with inverted flow features; the unsupervised novelty score acts as the primary safety net for unfamiliar traffic.

## 7. Explainability & Risk Scoring Formula
- **Evidence Engine**: Exact Tree SHAP attributions mapped through `evidence_templates.yaml`. Zero generative text hallucination.
- **Operational Risk Rating (0-100)**: `round(0.55 * P(attack)*100 + 0.25 * AnomalyScore*100 + 0.20 * Severity)`

## 8. Continuous Drift & Retraining Plan
- **Drift Monitoring**: Automated PSI (Population Stability Index) and two-sample Kolmogorov-Smirnov test with Benjamini-Hochberg FDR correction.
- **Sustained Drift Trigger**: Retraining recommendations are flagged only after sustained distribution shift across 3 consecutive observation windows.
- **Retraining Protocol**: Triggered via `python -m varion_ml.cli retrain --profile <profile>` which builds a candidate version without automatic promotion.

*All figures documented above are backed directly by machine-readable artifacts in `ml/models/` and `ml/reports/`.*
