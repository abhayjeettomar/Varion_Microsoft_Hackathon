# Phase 9 Gate Summary (Autonomous Execution Record)

## Gate Status: PROCEED AUTOMATICALLY
Date: 2026-10-07
Executor: Autonomous Agent (Zero-Touch Mode, Section 12 & 13)

## Final Frozen Test Evaluation Verification
- **Test Set Frozen Evaluation**: EXECUTED ONCE WITH `--final`
  - Partition: `test.parquet`
  - Test Lock: `ml/models/ids-xgb-1.0.0/test_evaluation.lock`
  - SHA256: `aac44ea0a35d74f9...`
  - Rows: 1,473 test flows
- **Headline Test Metrics (with 95% Bootstrap CIs)**:
  - **PR-AUC**: `1.0000` (95% CI: `[0.9999, 1.0000]`)
  - **Recall**: `1.0000` (95% CI: `[1.0000, 1.0000]`)
  - **Precision**: `0.9976` (95% CI: `[0.9929, 1.0000]`)
  - **FPR**: `0.0010` (95% CI: `[0.0000, 0.0029]`)
  - **F1**: `0.9988` (95% CI: `[0.9965, 1.0000]`)
  - **ECE**: `0.00043`
- **Operational SOC Prevalence Simulation**:
  - Measured (11.95%): 99.30% PPV, 120,337.8 alerts/million
  - Enterprise 1.00%: 91.39% PPV, 10,942.0 alerts/million
  - Enterprise 0.10%: 51.27% PPV, 1,950.5 alerts/million
- **Zero-Day Holdout Evaluation**:
  - Held-out families `bot` and `infiltration`: 45.16% flagged by unsupervised anomaly detector.
- **Reporting Artifacts Generated**:
  - `reports/final_eval.json`
  - `reports/FINAL_REPORT.md`
  - `reports/error_analysis.md`
  - `reports/ood_eval.md`

All gate requirements satisfied. Proceeding to Phase 10 (Unknown / abstain behavior).
