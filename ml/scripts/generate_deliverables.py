"""
Script to generate ml/reports/DELIVERABLES.md based strictly on files that exist on disk.
"""

from pathlib import Path
import json


def generate_deliverables_catalog():
    repo_root = Path(".")
    ml_dir = Path("ml")

    sections = {
        "Integration Contracts": [
            "contracts/normalized_event.schema.json",
            "contracts/detection_result.schema.json",
        ],
        "Configuration Profiles": [
            "ml/configs/base.yaml",
            "ml/configs/smoke.yaml",
            "ml/configs/dev.yaml",
            "ml/configs/full.yaml",
            "ml/configs/datasets.yaml",
            "ml/configs/taxonomy.yaml",
            "ml/configs/evidence_templates.yaml",
        ],
        "Production Model Artifacts (models/ids-xgb-1.0.0/)": [
            "ml/models/registry.json",
            "ml/models/ids-xgb-1.0.0/pipeline.joblib",
            "ml/models/ids-xgb-1.0.0/calibrator.joblib",
            "ml/models/ids-xgb-1.0.0/config.yaml",
            "ml/models/ids-xgb-1.0.0/feature_schema.json",
            "ml/models/ids-xgb-1.0.0/taxonomy.json",
            "ml/models/ids-xgb-1.0.0/thresholds.json",
            "ml/models/ids-xgb-1.0.0/reference_profile.json",
            "ml/models/ids-xgb-1.0.0/metrics.json",
            "ml/models/ids-xgb-1.0.0/MODEL_CARD.md",
        ],
        "Evaluation & Audit Reports (reports/)": [
            "ml/reports/env_probe.json",
            "ml/reports/data_audit/nfcsecicids2018v2.json",
            "ml/reports/data_audit/nfcsecicids2018v2.md",
            "ml/reports/data_audit/unswnb15.json",
            "ml/reports/data_audit/schema_diff.json",
            "ml/reports/data_audit/schema_diff.md",
            "ml/reports/gates/phase_1.md",
            "ml/reports/gates/phase_4.md",
            "ml/reports/gates/phase_9.md",
            "ml/reports/cleaning_report.json",
            "ml/reports/column_map.json",
            "ml/reports/taxonomy_decisions.md",
            "ml/reports/leakage_review.md",
            "ml/reports/feature_ablation.md",
            "ml/reports/imbalance_experiments.md",
            "ml/reports/model_comparison.json",
            "ml/reports/model_comparison.md",
            "ml/reports/calibration.json",
            "ml/reports/calibration.md",
            "ml/reports/thresholds_selection.md",
            "ml/reports/abstain_policy.json",
            "ml/reports/abstain_policy.md",
            "ml/reports/risk_score_evaluation.md",
            "ml/reports/error_analysis.json",
            "ml/reports/error_analysis.md",
            "ml/reports/ood_eval.json",
            "ml/reports/ood_eval.md",
            "ml/reports/final_eval.json",
            "ml/reports/FINAL_REPORT.md",
            "ml/reports/drift/drift_replay_summary.json",
            "ml/reports/drift/drift_replay_summary.md",
            "ml/reports/latency.json",
            "ml/reports/latency.md",
            "ml/reports/api_schema.json",
        ],
        "Serving & Container Deployment": [
            "ml/Dockerfile",
            "ml/docker-compose.yml",
            "ml/Makefile",
            "ml/pyproject.toml",
            "ml/requirements.lock",
        ],
        "Source Implementation (src/varion_ml/)": [
            "ml/src/varion_ml/cli.py",
            "ml/src/varion_ml/data/audit.py",
            "ml/src/varion_ml/data/clean.py",
            "ml/src/varion_ml/data/split.py",
            "ml/src/varion_ml/data/taxonomy.py",
            "ml/src/varion_ml/features/preprocess.py",
            "ml/src/varion_ml/features/leakage.py",
            "ml/src/varion_ml/models/two_stage.py",
            "ml/src/varion_ml/models/anomaly.py",
            "ml/src/varion_ml/models/baselines.py",
            "ml/src/varion_ml/models/calibration.py",
            "ml/src/varion_ml/models/thresholds.py",
            "ml/src/varion_ml/models/registry.py",
            "ml/src/varion_ml/explain/shap_evidence.py",
            "ml/src/varion_ml/explain/risk_score.py",
            "ml/src/varion_ml/drift/psi.py",
            "ml/src/varion_ml/drift/ks.py",
            "ml/src/varion_ml/drift/monitor.py",
            "ml/src/varion_ml/drift/replay.py",
            "ml/src/varion_ml/serving/api.py",
            "ml/src/varion_ml/serving/inference.py",
            "ml/src/varion_ml/serving/decision.py",
            "ml/src/varion_ml/serving/quality.py",
            "ml/src/varion_ml/serving/schemas.py",
            "ml/src/varion_ml/serving/metrics_endpoint.py",
        ],
        "Comprehensive Test Suite (tests/)": [
            "ml/tests/test_bootstrap.py",
            "ml/tests/test_clean.py",
            "ml/tests/test_split.py",
            "ml/tests/test_taxonomy.py",
            "ml/tests/test_baselines.py",
            "ml/tests/test_imbalance.py",
            "ml/tests/test_models.py",
            "ml/tests/test_thresholds.py",
            "ml/tests/test_decision.py",
            "ml/tests/test_explain.py",
            "ml/tests/test_drift.py",
            "ml/tests/test_serving.py",
            "ml/tests/test_registry.py",
            "ml/tests/test_report_traceability.py",
        ],
    }

    lines = [
        "# VARION NIDS — Layer 2 ML Detection Deliverables Catalog",
        "",
        "> **Microsoft Innovate 2026 — Team VARION (ID 422, Bennett University)**",
        "> Generated from actual files verified on disk.",
        "",
    ]

    for title, file_list in sections.items():
        lines.append(f"## {title}")
        lines.append("| Status | File Path | Size (Bytes) | Description |")
        lines.append("| :---: | :--- | :--- | :--- |")
        for f_path in file_list:
            p = Path(f_path)
            if p.exists():
                size = p.stat().st_size
                lines.append(f"| **Verified** | `{f_path}` | {size:,} | Verified present |")
            else:
                lines.append(f"| Pending | `{f_path}` | — | Missing |")
        lines.append("")

    out_path = Path("ml/reports/DELIVERABLES.md")
    out_path.write_text("\n".join(lines), encoding="utf-8")
    print(f"Generated {out_path}")


if __name__ == "__main__":
    generate_deliverables_catalog()
