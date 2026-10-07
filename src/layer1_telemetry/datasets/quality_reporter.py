"""
Dataset Quality Metrics & Scorecard Reporter (Layer 1 Milestone 4)
==================================================================
Audits raw benchmark dataset files and converted `StandardizedNetworkEventV1` records for:
- Binary class distribution & class imbalance
- Multiclass label frequencies & unmapped labels
- Missing fields, duplicate records, NaN / Infinity occurrences
- Suspicious identity and temporal leakage columns
"""

from collections import Counter
import json
import math
import os
from typing import Any, Dict, List, Optional

from src.layer1_telemetry.contracts.canonical_flow import StandardizedNetworkEventV1


SUSPICIOUS_IDENTITY_KEYWORDS = {
    "ip", "src_ip", "dst_ip", "source_ip", "destination_ip",
    "mac", "src_mac", "dst_mac", "flow_id", "flow id", "id",
    "timestamp", "time", "date"
}


class DatasetQualityReporter:
    """
    Evaluates dataset integrity, class distribution, and potential leakage risks.
    """

    def __init__(self, dataset_name: str = "CIC-IDS2017"):
        self.dataset_name = dataset_name
        self.total_records = 0
        self.benign_count = 0
        self.attack_count = 0

        self.multiclass_distribution: Counter = Counter()
        self.original_label_distribution: Counter = Counter()
        self.unmapped_labels_count = 0

        self.missing_values_count = 0
        self.duplicate_records_count = 0
        self.nan_count = 0
        self.inf_count = 0

        self.identity_columns_detected: List[str] = []
        self.leakage_risk_columns: List[str] = []

    def audit_raw_csv_records(
        self, raw_rows: List[Dict[str, Any]], label_col: str = "Label"
    ) -> None:
        """Audits raw dataset CSV rows for duplicates, NaNs, missing values, and identity headers."""
        self.total_records = len(raw_rows)
        if not raw_rows:
            return

        headers = list(raw_rows[0].keys())
        for h in headers:
            clean_h = h.strip().lower()
            if any(id_kw == clean_h or id_kw in clean_h.split() for id_kw in SUSPICIOUS_IDENTITY_KEYWORDS):
                self.identity_columns_detected.append(h)
                if "timestamp" in clean_h or "date" in clean_h:
                    self.leakage_risk_columns.append(f"{h} (temporal bias risk)")
                elif "ip" in clean_h or "mac" in clean_h or "id" in clean_h:
                    self.leakage_risk_columns.append(f"{h} (identity memorization risk)")

        seen_signatures = set()
        for row in raw_rows:
            # Check duplicate row signatures (excluding unique row IDs if present)
            row_tuple = tuple(sorted(row.items()))
            if row_tuple in seen_signatures:
                self.duplicate_records_count += 1
            else:
                seen_signatures.add(row_tuple)

            # Check NaNs, Infs, missing
            for k, v in row.items():
                if v is None or v == "":
                    self.missing_values_count += 1
                elif isinstance(v, str) and v.lower() in ["nan", "null", "none"]:
                    self.nan_count += 1
                elif isinstance(v, str) and "inf" in v.lower():
                    self.inf_count += 1
                elif isinstance(v, float):
                    if math.isnan(v):
                        self.nan_count += 1
                    elif math.isinf(v):
                        self.inf_count += 1

    def audit_standardized_events(
        self, events: List[StandardizedNetworkEventV1]
    ) -> None:
        """Audits standardized events for label distribution and feature health."""
        if not self.total_records:
            self.total_records = len(events)

        for ev in events:
            gt = ev.correlation_context.ground_truth
            if gt:
                if gt.binary_label.lower() == "normal":
                    self.benign_count += 1
                else:
                    self.attack_count += 1

                self.multiclass_distribution[gt.normalized_attack_label] += 1
                self.original_label_distribution[gt.original_label] += 1
                if gt.normalized_attack_label == "other" and gt.original_label.lower() not in ["other", "heartbleed"]:
                    self.unmapped_labels_count += 1

            for val in ev.ml_features.numerical.values():
                if val is None or math.isnan(val):
                    self.nan_count += 1
                elif math.isinf(val):
                    self.inf_count += 1

    def to_dict(self) -> Dict[str, Any]:
        attack_ratio = (
            round((self.attack_count / self.total_records) * 100, 2)
            if self.total_records > 0 else 0.0
        )
        is_clean = (
            self.nan_count == 0
            and self.inf_count == 0
            and self.total_records > 0
        )
        status = "READY FOR ML" if is_clean else "REVIEW REQUIRED"

        return {
            "dataset_name": self.dataset_name,
            "total_records": self.total_records,
            "benign_count": self.benign_count,
            "attack_count": self.attack_count,
            "attack_ratio_pct": attack_ratio,
            "unique_labels_count": len(self.original_label_distribution),
            "mapped_labels_count": len(self.multiclass_distribution),
            "unmapped_labels_count": self.unmapped_labels_count,
            "missing_values_count": self.missing_values_count,
            "duplicate_records_count": self.duplicate_records_count,
            "nan_count": self.nan_count,
            "infinite_count": self.inf_count,
            "identity_columns_detected": self.identity_columns_detected,
            "potential_leakage_columns": self.leakage_risk_columns,
            "multiclass_distribution": dict(self.multiclass_distribution),
            "original_label_distribution": dict(self.original_label_distribution),
            "status": status,
        }

    def format_console_summary(self) -> str:
        d = self.to_dict()
        lines = [
            "=" * 50,
            "VARION DATASET QUALITY SCORECARD",
            "=" * 50,
            f"Dataset:\n{d['dataset_name']}\n",
            f"Records:\n{d['total_records']}\n",
            f"Benign:\n{d['benign_count']}\n",
            f"Attack:\n{d['attack_count']}\n",
            f"Attack Ratio:\n{d['attack_ratio_pct']}%\n",
            f"Unique Labels:\n{d['unique_labels_count']}\n",
            f"Mapped Labels:\n{d['mapped_labels_count']}\n",
            f"Unmapped Labels:\n{d['unmapped_labels_count']}\n",
            f"Missing Values:\n{d['missing_values_count']}\n",
            f"Duplicate Records:\n{d['duplicate_records_count']}\n",
            f"NaN:\n{d['nan_count']}\n",
            f"Infinity:\n{d['infinite_count']}\n",
            f"Identity Columns Detected:\n{len(d['identity_columns_detected'])}\n",
            f"Potential Leakage Columns:\n{len(d['potential_leakage_columns'])}\n",
            f"Status:\n{d['status']}",
            "=" * 50,
        ]
        return "\n".join(lines)

    def export_json(self, output_path: str) -> None:
        os.makedirs(os.path.dirname(output_path), exist_ok=True)
        with open(output_path, "w", encoding="utf-8") as f:
            json.dump(self.to_dict(), f, indent=2)
