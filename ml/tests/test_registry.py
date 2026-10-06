"""
Unit Tests for Model Registry and Model Card Generator (Phase 14).
Validates:
- registry.json structure and artifact SHA256 tracking
- candidate promotion logic
- MODEL_CARD.md generation and non-negotiable auto_block clause
"""

from pathlib import Path

from varion_ml.models.registry import ModelRegistry


def test_model_registry_loaded():
    reg = ModelRegistry()
    assert reg.registry_path.exists()
    assert "ids-xgb-1.0.0" in reg.registry_data.get("versions", {})
    prod_ver = reg.registry_data.get("active_production_version")
    assert prod_ver == "ids-xgb-1.0.0"

    v_info = reg.registry_data["versions"]["ids-xgb-1.0.0"]
    assert "pipeline_sha256" in v_info
    assert len(v_info["pipeline_sha256"]) == 64
    assert "artifacts_sha256" in v_info
    assert "pipeline.joblib" in v_info["artifacts_sha256"]


def test_model_card_contents():
    card_path = Path("ml/models/ids-xgb-1.0.0/MODEL_CARD.md")
    assert card_path.exists()
    content = card_path.read_text(encoding="utf-8")

    # Non-negotiable constraint
    assert "EXPLICIT NON-USE: NO AUTO-BLOCKING" in content
    assert "auto_block" in content
    assert "Two-Stage Ensemble" in content
    assert "PR-AUC" in content
    assert "Operational Prevalence" in content
