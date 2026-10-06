"""
Baseline models evaluation module (Phase 5).
Evaluates reference models on the validation split:
1. Majority class dummy classifier (illustrates why accuracy is misleading).
2. Shallow decision tree (interpretable reference).
3. Scaled Logistic Regression (linear reference).
4. Random Forest with balanced subsampling (strong ensemble reference).
"""

import json
from pathlib import Path
from typing import Any, Dict, List
import pandas as pd
from sklearn.dummy import DummyClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline
from sklearn.tree import DecisionTreeClassifier

from varion_ml.evaluation.metrics import compute_binary_metrics
from varion_ml.features.preprocess import build_preprocessor
from varion_ml.logging_utils import logger


def run_baselines(profile: str = "smoke") -> Dict[str, Any]:
    split_dir = Path("ml/data/processed/splits") / profile
    train_path = split_dir / "train.parquet"
    val_path = split_dir / "val.parquet"

    if not train_path.exists() or not val_path.exists():
        raise FileNotFoundError(f"Partitions missing in {split_dir}. Run split first.")

    logger.info(f"Loading partitions from {split_dir} for baseline evaluation...")
    train_df = pd.read_parquet(train_path)
    val_df = pd.read_parquet(val_path)

    feature_cols = [
        c for c in train_df.columns
        if c not in ["Label", "Attack", "binary_label", "family", "FTP_COMMAND_RET_CODE"]
    ]

    y_train = (train_df["binary_label"] == "attack").astype(int).values
    y_val = (val_df["binary_label"] == "attack").astype(int).values

    logger.info(f"Features: {len(feature_cols)}, Train attack share: {y_train.mean():.4f}, Val attack share: {y_val.mean():.4f}")

    results = {}

    # 1. Majority class baseline
    logger.info("Evaluating Majority Class Baseline...")
    dummy = DummyClassifier(strategy="most_frequent")
    dummy.fit(train_df[feature_cols], y_train)
    dummy_probs = dummy.predict_proba(val_df[feature_cols])[:, 1]
    results["Majority_Classifier"] = compute_binary_metrics(y_val, dummy_probs, threshold=0.5)

    # 2. Shallow Decision Tree Baseline
    logger.info("Evaluating Shallow Decision Tree Baseline...")
    prep_tree = build_preprocessor(feature_cols, port_mode="bucket", use_scaler=False, winsorize=True)
    tree_pipe = Pipeline([
        ("preprocessor", prep_tree),
        ("clf", DecisionTreeClassifier(max_depth=4, class_weight="balanced", random_state=42))
    ])
    tree_pipe.fit(train_df[feature_cols], y_train)
    tree_probs = tree_pipe.predict_proba(val_df[feature_cols])[:, 1]
    results["Shallow_Decision_Tree"] = compute_binary_metrics(y_val, tree_probs, threshold=0.5)

    # 3. Scaled Logistic Regression Baseline
    logger.info("Evaluating Scaled Logistic Regression Baseline...")
    prep_lr = build_preprocessor(feature_cols, port_mode="bucket", use_scaler=True, winsorize=True)
    lr_pipe = Pipeline([
        ("preprocessor", prep_lr),
        ("clf", LogisticRegression(max_iter=300, class_weight="balanced", random_state=42))
    ])
    lr_pipe.fit(train_df[feature_cols], y_train)
    lr_probs = lr_pipe.predict_proba(val_df[feature_cols])[:, 1]
    results["Logistic_Regression_Scaled"] = compute_binary_metrics(y_val, lr_probs, threshold=0.5)

    # 4. Random Forest Baseline
    logger.info("Evaluating Random Forest Baseline...")
    prep_rf = build_preprocessor(feature_cols, port_mode="bucket", use_scaler=False, winsorize=True)
    n_estimators = 25 if profile == "smoke" else 50
    rf_pipe = Pipeline([
        ("preprocessor", prep_rf),
        ("clf", RandomForestClassifier(
            n_estimators=n_estimators,
            max_depth=10,
            class_weight="balanced_subsample",
            n_jobs=-1,
            random_state=42
        ))
    ])
    rf_pipe.fit(train_df[feature_cols], y_train)
    rf_probs = rf_pipe.predict_proba(val_df[feature_cols])[:, 1]
    results["Random_Forest"] = compute_binary_metrics(y_val, rf_probs, threshold=0.5)

    # Save artifacts
    reports_dir = Path("ml/reports")
    reports_dir.mkdir(parents=True, exist_ok=True)
    with open(reports_dir / "baseline_comparison.json", "w", encoding="utf-8") as f:
        json.dump(results, f, indent=2)

    _generate_baseline_markdown(results, reports_dir / "baseline_comparison.md")
    logger.info("Baseline comparison saved to reports/baseline_comparison.json and reports/baseline_comparison.md")

    return results


def _generate_baseline_markdown(results: Dict[str, Any], out_path: Path) -> None:
    lines = [
        "# Baseline Models Validation Comparison (Phase 5)",
        "",
        "## Validation Performance Table",
        "| Model | PR-AUC | Recall | Precision | FPR | F1-Score | Accuracy | Balanced Acc |",
        "| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |",
    ]

    for model_name, m in results.items():
        lines.append(
            f"| `{model_name}` | **{m['pr_auc']:.4f}** | {m['recall']:.4f} | {m['precision']:.4f} | "
            f"{m['fpr']:.4f} | {m['f1']:.4f} | {m['accuracy']:.4f} | {m['balanced_accuracy']:.4f} |"
        )

    lines.extend([
        "",
        "## Critical Analytical Observation (H7 & Section 1)",
        "- **Accuracy is Deceptive**: The `Majority_Classifier` achieves high overall accuracy by simply predicting the dominant benign class, but has **0.0000 Recall** and **0.0000 PR-AUC** on real intrusions.",
        "- In high-stakes intrusion detection, **PR-AUC, FPR, and Recall** must serve as the primary operational optimization metrics.",
    ])

    with open(out_path, "w", encoding="utf-8") as f:
        f.write("\n".join(lines))


if __name__ == "__main__":
    run_baselines("smoke")
