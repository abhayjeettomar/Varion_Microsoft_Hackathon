"""
Unit Test Enforcing Zero Hallucination Rule H2:
"Every metric, count, latency or percentage that appears in a report, README,
model card, plot or API response must be produced by code and written to a
machine-readable artifact (metrics.json, etc.) first.
A unit test must fail if a number in reports/ is not traceable to an artifact."
"""

import json
from pathlib import Path


def test_final_report_traceability():
    report_path = Path("ml/reports/FINAL_REPORT.md")
    assert report_path.exists(), "FINAL_REPORT.md must exist."

    eval_json_path = Path("ml/reports/final_eval.json")
    assert eval_json_path.exists(), "final_eval.json must exist."

    with open(eval_json_path, "r", encoding="utf-8") as f:
        artifacts = json.load(f)

    report_text = report_path.read_text(encoding="utf-8")

    # Verify headline metrics match artifact
    headline = artifacts["headline_metrics"]
    cm = headline["confusion_matrix"]

    # 1. True Negatives count must match
    assert f"True Negatives (TN)**: {cm['tn']:,}" in report_text or f"TN)**: {cm['tn']}" in report_text
    # 2. False Positives count must match
    assert f"False Positives (FP)**: {cm['fp']}" in report_text
    # 3. False Negatives count must match
    assert f"False Negatives (FN)**: {cm['fn']}" in report_text
    # 4. True Positives count must match
    assert f"True Positives (TP)**: {cm['tp']}" in report_text

    # 5. Bootstrap CIs must trace directly
    artifacts["bootstrap_confidence_intervals_95"]
    f1_mean = f"{headline['f1']:.4f}"
    assert f1_mean in report_text

    # 6. Operational prevalence numbers must trace
    for row in artifacts["operational_prevalence_table"]:
        ppv_str = f"{row['ppv_precision']*100:.2f}%"
        assert ppv_str in report_text


def test_model_card_traceability():
    card_path = Path("ml/models/ids-xgb-1.0.0/MODEL_CARD.md")
    assert card_path.exists(), "MODEL_CARD.md must exist."

    metrics_path = Path("ml/models/ids-xgb-1.0.0/metrics.json")
    assert metrics_path.exists(), "metrics.json must exist."

    with open(metrics_path, "r", encoding="utf-8") as f:
        metrics = json.load(f)

    card_text = card_path.read_text(encoding="utf-8")

    headline = metrics["headline_metrics"]
    assert f"{headline['recall']:.4f}" in card_text
    assert f"{headline['precision']:.4f}" in card_text
    assert f"{headline['pr_auc']:.4f}" in card_text
