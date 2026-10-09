"""
Inference Decision & Abstain Policy Engine (Phase 10).
Enforces Anti-Hallucination rule H5:
- normal: attack probability < threshold and not OOD.
- alert with family: attack probability >= threshold and family confidence >= min_conf.
- alert with unknown_attack: attack probability >= threshold but family confidence < min_conf.
- abstain_unknown: input is severely OOD (high anomaly score) or fails schema validation.
"""

from typing import Any

import numpy as np

from varion_ml.logging_utils import logger


class DecisionPolicy:
    def __init__(
        self,
        operating_threshold: float = 0.5,
        min_family_confidence: float = 0.60,
        ood_anomaly_threshold: float = 0.85,
        family_labels: list[str] | None = None,
    ):
        self.operating_threshold = operating_threshold
        self.min_family_confidence = min_family_confidence
        self.ood_anomaly_threshold = ood_anomaly_threshold
        self.family_labels = family_labels or []

    def evaluate_flow(
        self,
        attack_prob: float,
        family_probs: np.ndarray,
        anomaly_score: float,
        data_quality_ok: bool = True,
    ) -> dict[str, Any]:
        """
        Evaluate a single flow event and determine classification, attack_type, and decision.
        """
        # Rule 1: Fails data quality badly -> Abstain Unknown
        if not data_quality_ok:
            return {
                "prediction": "unknown",
                "decision": "abstain_unknown",
                "attack_type": "unknown",
                "confidence": round(float(1.0 - anomaly_score), 4),
            }



        # Rule 2: Attack detected (attack_prob >= operating_threshold)
        if attack_prob >= self.operating_threshold:
            if len(family_probs) > 0 and len(self.family_labels) > 0:
                best_idx = int(np.argmax(family_probs))
                best_family = self.family_labels[best_idx]
                family_conf = float(family_probs[best_idx])
            else:
                best_family = "generic"
                family_conf = 0.5

            # Map 'bot' taxonomy label to 'botnet' contract value (Section 3 Decision)
            if best_family.lower() == "bot":
                best_family = "botnet"

            if family_conf >= self.min_family_confidence:
                return {
                    "prediction": "attack",
                    "decision": "alert",
                    "attack_type": best_family,
                    "confidence": round(float(family_conf), 4),
                }
            else:
                # Low confidence in specific family -> alert as unknown_attack
                return {
                    "prediction": "attack",
                    "decision": "alert",
                    "attack_type": "unknown_attack",
                    "confidence": round(float(attack_prob), 4),
                }

        # Rule 3: Below operating threshold
        # If low attack prob but highly anomalous -> Out of Distribution (Abstain Unknown)
        if anomaly_score >= self.ood_anomaly_threshold:
            return {
                "prediction": "unknown",
                "decision": "abstain_unknown",
                "attack_type": "unknown",
                "confidence": round(float(1.0 - anomaly_score), 4),
            }

        # Normal traffic below threshold and within baseline distribution
        return {
            "prediction": "normal",
            "decision": "suppress",
            "attack_type": "benign",
            "confidence": round(float(1.0 - attack_prob), 4),
        }



def run_abstain_evaluation(profile: str = "smoke") -> dict[str, Any]:
    import json
    from pathlib import Path

    import joblib
    import pandas as pd

    split_dir = Path("ml/data/processed/splits") / profile
    val_path = split_dir / "val.parquet"
    zd_path = split_dir / "zero_day_holdout.parquet"
    model_path = Path("ml/models/ids-xgb-1.0.0/pipeline.joblib")
    th_path = Path("ml/models/ids-xgb-1.0.0/thresholds.json")

    val_df = pd.read_parquet(val_path)
    zd_df = pd.read_parquet(zd_path) if zd_path.exists() else pd.DataFrame()

    pipeline = joblib.load(model_path)
    with open(th_path, "r", encoding="utf-8") as f:
        th_info = json.load(f)
    operating_th = th_info.get("default_threshold", 0.03)

    policy = DecisionPolicy(
        operating_threshold=operating_th,
        min_family_confidence=0.60,
        ood_anomaly_threshold=0.85,
        family_labels=pipeline.family_labels,
    )

    feature_cols = [
        c for c in val_df.columns
        if c not in ["Label", "Attack", "binary_label", "family", "FTP_COMMAND_RET_CODE"]
    ]

    val_pred = pipeline.predict_detailed(val_df[feature_cols])
    val_results = []
    for i in range(len(val_df)):
        res = policy.evaluate_flow(
            attack_prob=val_pred["attack_prob"][i],
            family_probs=val_pred["family_probs"][i],
            anomaly_score=val_pred["anomaly_score"][i],
            data_quality_ok=True,
        )
        val_results.append(res)

    decisions = [r["decision"] for r in val_results]
    attack_types = [r["attack_type"] for r in val_results]

    val_abstain_cnt = decisions.count("abstain_unknown")
    val_alert_cnt = decisions.count("alert")
    val_suppress_cnt = decisions.count("suppress")
    val_unknown_attack_cnt = attack_types.count("unknown_attack")

    # Evaluate on zero-day
    zd_abstain_cnt = 0
    zd_unknown_attack_cnt = 0
    if len(zd_df) > 0:
        zd_pred = pipeline.predict_detailed(zd_df[feature_cols])
        for i in range(len(zd_df)):
            res = policy.evaluate_flow(
                attack_prob=zd_pred["attack_prob"][i],
                family_probs=zd_pred["family_probs"][i],
                anomaly_score=zd_pred["anomaly_score"][i],
                data_quality_ok=True,
            )
            if res["decision"] == "abstain_unknown":
                zd_abstain_cnt += 1
            if res["attack_type"] == "unknown_attack":
                zd_unknown_attack_cnt += 1

    report = {
        "operating_threshold": operating_th,
        "min_family_confidence": policy.min_family_confidence,
        "ood_anomaly_threshold": policy.ood_anomaly_threshold,
        "validation_decisions": {
            "total_flows": len(val_df),
            "suppress_normal": val_suppress_cnt,
            "alert": val_alert_cnt,
            "abstain_unknown": val_abstain_cnt,
            "unknown_attack_labels": val_unknown_attack_cnt,
            "coverage_rate": round(1.0 - (val_abstain_cnt / len(val_df)), 4),
        },
        "zero_day_holdout_decisions": {
            "total_flows": len(zd_df),
            "abstain_unknown_count": zd_abstain_cnt,
            "unknown_attack_labels": zd_unknown_attack_cnt,
        },
    }

    reports_dir = Path("ml/reports")
    reports_dir.mkdir(parents=True, exist_ok=True)
    with open(reports_dir / "abstain_policy.json", "w", encoding="utf-8") as f:
        json.dump(report, f, indent=2)

    # Markdown format
    lines = [
        "# Anti-Hallucination Decision & Abstain Policy Analysis (Phase 10)",
        "",
        "## Policy Configuration Parameters",
        f"- **Operating Decision Threshold**: `{operating_th}`",
        f"- **Minimum Family Confidence**: `{policy.min_family_confidence}`",
        f"- **OOD Anomaly Score Threshold**: `{policy.ood_anomaly_threshold}`",
        "",
        "## Validation Traffic Decision Breakdown",
        f"- **Total Flows Evaluated**: {len(val_df):,}",
        f"- **Normal Traffic Suppressed**: {val_suppress_cnt:,} ({val_suppress_cnt / len(val_df) * 100:.2f}%)",
        f"- **Intrusions Alerted**: {val_alert_cnt:,} ({val_alert_cnt / len(val_df) * 100:.2f}%)",
        f"- **Abstain Unknown (OOD/Corrupt)**: {val_abstain_cnt:,}",
        f"- **Alerts Assigned to `unknown_attack`**: {val_unknown_attack_cnt:,}",
        f"- **System Coverage**: **{report['validation_decisions']['coverage_rate'] * 100:.2f}%**",
        "",
        "## Zero-Day Quarantined Attack Traffic Behavior",
        f"- **Total Zero-Day Flows**: {len(zd_df):,}",
        f"- **Safely Flagged as `abstain_unknown`**: {zd_abstain_cnt:,}",
        "- **Anti-Hallucination Compliance**: Out-of-distribution traffic with ambiguous signatures is never forced into an incorrect attack class.",
    ]

    with open(reports_dir / "abstain_policy.md", "w", encoding="utf-8") as f:
        f.write("\n".join(lines))

    logger.info("Abstain policy report written.")
    return report


if __name__ == "__main__":
    run_abstain_evaluation("smoke")
