# VARION NIDS — Layer 2 ML Detection Deliverables Catalog

> **Microsoft Innovate 2026 — Team VARION (ID 422, Bennett University)**
> Generated from actual files verified on disk.

## Integration Contracts
| Status | File Path | Size (Bytes) | Description |
| :---: | :--- | :--- | :--- |
| **Verified** | `contracts/normalized_event.schema.json` | 2,027 | Verified present |
| **Verified** | `contracts/detection_result.schema.json` | 3,838 | Verified present |

## Configuration Profiles
| Status | File Path | Size (Bytes) | Description |
| :---: | :--- | :--- | :--- |
| **Verified** | `ml/configs/base.yaml` | 1,162 | Verified present |
| **Verified** | `ml/configs/smoke.yaml` | 315 | Verified present |
| **Verified** | `ml/configs/dev.yaml` | 319 | Verified present |
| **Verified** | `ml/configs/full.yaml` | 334 | Verified present |
| **Verified** | `ml/configs/datasets.yaml` | 1,037 | Verified present |
| **Verified** | `ml/configs/taxonomy.yaml` | 3,289 | Verified present |
| **Verified** | `ml/configs/evidence_templates.yaml` | 2,904 | Verified present |

## Production Model Artifacts (models/ids-xgb-1.0.0/)
| Status | File Path | Size (Bytes) | Description |
| :---: | :--- | :--- | :--- |
| **Verified** | `ml/models/registry.json` | 1,524 | Verified present |
| **Verified** | `ml/models/ids-xgb-1.0.0/pipeline.joblib` | 820,822 | Verified present |
| **Verified** | `ml/models/ids-xgb-1.0.0/calibrator.joblib` | 955 | Verified present |
| **Verified** | `ml/models/ids-xgb-1.0.0/config.yaml` | 606 | Verified present |
| **Verified** | `ml/models/ids-xgb-1.0.0/feature_schema.json` | 12,161 | Verified present |
| **Verified** | `ml/models/ids-xgb-1.0.0/taxonomy.json` | 3,893 | Verified present |
| **Verified** | `ml/models/ids-xgb-1.0.0/thresholds.json` | 4,606 | Verified present |
| **Verified** | `ml/models/ids-xgb-1.0.0/reference_profile.json` | 12,638 | Verified present |
| **Verified** | `ml/models/ids-xgb-1.0.0/metrics.json` | 3,011 | Verified present |
| **Verified** | `ml/models/ids-xgb-1.0.0/MODEL_CARD.md` | 4,101 | Verified present |

## Evaluation & Audit Reports (reports/)
| Status | File Path | Size (Bytes) | Description |
| :---: | :--- | :--- | :--- |
| **Verified** | `ml/reports/env_probe.json` | 931 | Verified present |
| **Verified** | `ml/reports/data_audit/nfcsecicids2018v2.json` | 16,595 | Verified present |
| **Verified** | `ml/reports/data_audit/nfcsecicids2018v2.md` | 3,121 | Verified present |
| **Verified** | `ml/reports/data_audit/unswnb15.json` | 12,575 | Verified present |
| **Verified** | `ml/reports/data_audit/schema_diff.json` | 3,453 | Verified present |
| **Verified** | `ml/reports/data_audit/schema_diff.md` | 1,852 | Verified present |
| **Verified** | `ml/reports/gates/phase_1.md` | 1,443 | Verified present |
| **Verified** | `ml/reports/gates/phase_4.md` | 1,089 | Verified present |
| **Verified** | `ml/reports/gates/phase_9.md` | 1,370 | Verified present |
| **Verified** | `ml/reports/cleaning_report.json` | 916 | Verified present |
| **Verified** | `ml/reports/column_map.json` | 1,814 | Verified present |
| **Verified** | `ml/reports/taxonomy_decisions.md` | 4,527 | Verified present |
| **Verified** | `ml/reports/leakage_review.md` | 2,960 | Verified present |
| **Verified** | `ml/reports/feature_ablation.md` | 1,126 | Verified present |
| **Verified** | `ml/reports/imbalance_experiments.md` | 939 | Verified present |
| **Verified** | `ml/reports/model_comparison.json` | 3,160 | Verified present |
| **Verified** | `ml/reports/model_comparison.md` | 820 | Verified present |
| Pending | `ml/reports/calibration.json` | — | Missing |
| Pending | `ml/reports/calibration.md` | — | Missing |
| Pending | `ml/reports/thresholds_selection.md` | — | Missing |
| **Verified** | `ml/reports/abstain_policy.json` | 433 | Verified present |
| **Verified** | `ml/reports/abstain_policy.md` | 790 | Verified present |
| Pending | `ml/reports/risk_score_evaluation.md` | — | Missing |
| **Verified** | `ml/reports/error_analysis.json` | 710 | Verified present |
| **Verified** | `ml/reports/error_analysis.md` | 784 | Verified present |
| **Verified** | `ml/reports/ood_eval.json` | 749 | Verified present |
| **Verified** | `ml/reports/ood_eval.md` | 1,066 | Verified present |
| **Verified** | `ml/reports/final_eval.json` | 3,011 | Verified present |
| **Verified** | `ml/reports/FINAL_REPORT.md` | 3,354 | Verified present |
| **Verified** | `ml/reports/drift/drift_replay_summary.json` | 1,263 | Verified present |
| **Verified** | `ml/reports/drift/drift_replay_summary.md` | 1,158 | Verified present |
| **Verified** | `ml/reports/latency.json` | 1,052 | Verified present |
| **Verified** | `ml/reports/latency.md` | 827 | Verified present |
| **Verified** | `ml/reports/api_schema.json` | 12,161 | Verified present |

## Serving & Container Deployment
| Status | File Path | Size (Bytes) | Description |
| :---: | :--- | :--- | :--- |
| **Verified** | `ml/Dockerfile` | 1,290 | Verified present |
| **Verified** | `ml/docker-compose.yml` | 435 | Verified present |
| **Verified** | `ml/Makefile` | 726 | Verified present |
| **Verified** | `ml/pyproject.toml` | 1,115 | Verified present |
| **Verified** | `ml/requirements.lock` | 1,567 | Verified present |

## Source Implementation (src/varion_ml/)
| Status | File Path | Size (Bytes) | Description |
| :---: | :--- | :--- | :--- |
| **Verified** | `ml/src/varion_ml/cli.py` | 4,980 | Verified present |
| **Verified** | `ml/src/varion_ml/data/audit.py` | 8,822 | Verified present |
| **Verified** | `ml/src/varion_ml/data/clean.py` | 5,288 | Verified present |
| **Verified** | `ml/src/varion_ml/data/split.py` | 9,291 | Verified present |
| **Verified** | `ml/src/varion_ml/data/taxonomy.py` | 5,613 | Verified present |
| **Verified** | `ml/src/varion_ml/features/preprocess.py` | 6,861 | Verified present |
| **Verified** | `ml/src/varion_ml/features/leakage.py` | 4,767 | Verified present |
| **Verified** | `ml/src/varion_ml/models/two_stage.py` | 3,622 | Verified present |
| **Verified** | `ml/src/varion_ml/models/anomaly.py` | 2,102 | Verified present |
| **Verified** | `ml/src/varion_ml/models/baselines.py` | 5,777 | Verified present |
| **Verified** | `ml/src/varion_ml/models/calibration.py` | 4,309 | Verified present |
| **Verified** | `ml/src/varion_ml/models/thresholds.py` | 8,594 | Verified present |
| **Verified** | `ml/src/varion_ml/models/registry.py` | 12,562 | Verified present |
| **Verified** | `ml/src/varion_ml/explain/shap_evidence.py` | 3,358 | Verified present |
| **Verified** | `ml/src/varion_ml/explain/risk_score.py` | 1,527 | Verified present |
| **Verified** | `ml/src/varion_ml/drift/psi.py` | 1,795 | Verified present |
| **Verified** | `ml/src/varion_ml/drift/ks.py` | 1,707 | Verified present |
| **Verified** | `ml/src/varion_ml/drift/monitor.py` | 7,336 | Verified present |
| **Verified** | `ml/src/varion_ml/drift/replay.py` | 5,078 | Verified present |
| **Verified** | `ml/src/varion_ml/serving/api.py` | 8,034 | Verified present |
| **Verified** | `ml/src/varion_ml/serving/inference.py` | 18,331 | Verified present |
| **Verified** | `ml/src/varion_ml/serving/decision.py` | 7,967 | Verified present |
| **Verified** | `ml/src/varion_ml/serving/quality.py` | 3,070 | Verified present |
| **Verified** | `ml/src/varion_ml/serving/schemas.py` | 5,760 | Verified present |
| **Verified** | `ml/src/varion_ml/serving/metrics_endpoint.py` | 4,419 | Verified present |

## Comprehensive Test Suite (tests/)
| Status | File Path | Size (Bytes) | Description |
| :---: | :--- | :--- | :--- |
| **Verified** | `ml/tests/test_bootstrap.py` | 1,605 | Verified present |
| **Verified** | `ml/tests/test_clean.py` | 2,063 | Verified present |
| **Verified** | `ml/tests/test_split.py` | 2,760 | Verified present |
| **Verified** | `ml/tests/test_taxonomy.py` | 2,111 | Verified present |
| **Verified** | `ml/tests/test_baselines.py` | 1,708 | Verified present |
| **Verified** | `ml/tests/test_imbalance.py` | 626 | Verified present |
| **Verified** | `ml/tests/test_models.py` | 1,109 | Verified present |
| **Verified** | `ml/tests/test_thresholds.py` | 1,597 | Verified present |
| **Verified** | `ml/tests/test_decision.py` | 2,037 | Verified present |
| **Verified** | `ml/tests/test_explain.py` | 1,773 | Verified present |
| **Verified** | `ml/tests/test_drift.py` | 1,316 | Verified present |
| **Verified** | `ml/tests/test_serving.py` | 5,323 | Verified present |
| **Verified** | `ml/tests/test_registry.py` | 1,284 | Verified present |
| **Verified** | `ml/tests/test_report_traceability.py` | 2,433 | Verified present |
