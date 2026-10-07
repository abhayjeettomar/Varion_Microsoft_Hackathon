"""
Deterministic Feature Attribution & Evidence Generation Engine (Phase 11).
Computes exact Shapley feature attributions pushing toward attack score.
Generates human-interpretable evidence statements strictly using evidence_templates.yaml.
Zero-hallucination: No generative LLM text; template-driven deterministic synthesis only.
"""

from typing import Any

import numpy as np
import xgboost as xgb

from varion_ml.config import load_config


class EvidenceExplainer:
    def __init__(self, templates_path: str = "evidence_templates.yaml"):
        cfg = load_config(templates_path)
        self.templates: dict[str, str] = cfg.get("templates", {})
        self.default_template: str = cfg.get(
            "default_template", "{feature} contributed to attack confidence (value: {value})"
        )

    def explain_instance(
        self,
        booster: xgb.Booster | Any,
        transformed_row: np.ndarray,
        feature_names: list[str],
        raw_feature_values: dict[str, Any] | None = None,
        top_k: int = 3,
    ) -> tuple[list[str], list[dict[str, Any]]]:
        """
        Compute top positive Shapley attributions pushing toward attack.
        Returns:
          evidence_strings: List of human-readable statements.
          top_features: List of [{"feature": str, "shap": float, "value": Any}]
        """
        # Ensure row is 2D
        row_2d = transformed_row.reshape(1, -1)
        dmat = xgb.DMatrix(row_2d)

        # Get actual XGBoost booster
        raw_booster = getattr(booster, "get_booster", lambda: booster)()
        # Compute exact tree attributions
        contribs = raw_booster.predict(dmat, pred_contribs=True)[0]
        # Last element is bias
        feature_contribs = contribs[:-1]

        # Find indices pushing toward attack (positive shap value)
        sorted_indices = np.argsort(feature_contribs)[::-1]

        top_features = []
        evidence_strings = []

        raw_dict = raw_feature_values or {}

        for idx in sorted_indices[:top_k]:
            shap_val = float(feature_contribs[idx])
            # If contribution is not pushing towards attack, stop adding
            if shap_val <= 0 and len(top_features) >= 1:
                break

            feat_name = feature_names[idx] if idx < len(feature_names) else f"feature_{idx}"
            # Extract base column name if name has prefix from ColumnTransformer
            base_col = feat_name.split("__")[-1]

            # If base_col has category suffix (e.g., L4_SRC_PORT_0 or PROTOCOL_6.0), resolve root feature
            raw_key = base_col
            for cand in raw_dict:
                if base_col.startswith(f"{cand}_") or base_col == cand:
                    raw_key = cand
                    break

            raw_val = raw_dict.get(raw_key, round(float(row_2d[0, idx]), 2))

            top_features.append({
                "feature": base_col,
                "shap": round(shap_val, 4),
                "value": raw_val,
            })

            # Template render
            tpl_key = raw_key if raw_key in self.templates else base_col
            if tpl_key in self.templates:
                tpl = self.templates[tpl_key]
                rendered = tpl.replace("{value}", str(raw_val)).replace("{feature}", tpl_key)
            else:
                rendered = self.default_template.replace("{value}", str(raw_val)).replace("{feature}", base_col)
            evidence_strings.append(rendered)

        if not evidence_strings:
            evidence_strings = ["Flow parameters remained within expected baseline distributions."]

        return evidence_strings, top_features
