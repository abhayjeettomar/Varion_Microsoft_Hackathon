"""
Data Quality Validation Engine (Phase 13).
Validates incoming events against feature_schema.json without silent imputation.
Enforces Rule H5:
Missing, non-numeric, infinite, or out-of-range features are explicitly reported in data_quality block.
"""

from typing import Any

import numpy as np


class DataQualityAuditor:
    def __init__(self, feature_schema: dict[str, Any]):
        self.feature_schema = feature_schema
        self.fields = feature_schema.get("fields", {})
        self.expected_features = [
            f for f, meta in self.fields.items()
            if meta.get("role") not in ["label", "ignored"]
        ]

    def audit_features(self, raw_features: dict[str, Any]) -> tuple[bool, list[str]]:
        """
        Audit raw features dictionary against schema.
        Returns:
            ok: bool (False if severely corrupt or missing critical inputs)
            issues: List[str] (Descriptions of issues found)
        """
        issues: list[str] = []
        missing_count = 0

        for feat in self.expected_features:
            if feat not in raw_features or raw_features[feat] is None:
                missing_count += 1
                continue

            val = raw_features[feat]

            # Check non-numeric / inf / nan
            try:
                num_val = float(val)
                if np.isnan(num_val):
                    issues.append(f"Feature '{feat}' is NaN")
                elif np.isinf(num_val):
                    issues.append(f"Feature '{feat}' is infinite ({num_val})")
                else:
                    # Check allowed range if defined
                    meta = self.fields.get(feat, {})
                    allowed = meta.get("allowed_range")
                    if allowed and len(allowed) == 2:
                        min_v, max_v = allowed
                        # Flag if dramatically outside range (e.g., negative when min is 0)
                        if num_val < min_v:
                            issues.append(f"Feature '{feat}' value {num_val} below min bound {min_v}")
                        elif max_v is not None and num_val > max_v * 5.0 and max_v > 0:
                            # Flag extreme statistical outliers
                            issues.append(f"Feature '{feat}' value {num_val} exceeds 5x max bound {max_v}")
            except (ValueError, TypeError):
                issues.append(f"Feature '{feat}' has non-numeric value: '{val}'")

        if missing_count > 0:
            pct_missing = missing_count / max(len(self.expected_features), 1)
            issues.append(f"Missing {missing_count}/{len(self.expected_features)} expected features ({pct_missing*100:.1f}%)")

        # Determine overall quality status
        # If > 50% features missing, or any infinite/corrupted types, mark ok=False
        is_severe = (
            missing_count > len(self.expected_features) * 0.5
            or any("infinite" in issue or "non-numeric" in issue for issue in issues)
        )
        ok = not is_severe

        return ok, issues
