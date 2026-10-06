"""
Phase 3 Taxonomy and Schema Tests
"""

import json
from pathlib import Path
import pytest

from varion_ml.data.taxonomy import TaxonomyMapper, generate_taxonomy_decisions_report


def test_taxonomy_covers_all_observed_labels():
    mapper = TaxonomyMapper()

    # Load audit files for all observed labels
    p1_audit = Path("ml/reports/data_audit/nfcsecicids2018v2.json")
    assert p1_audit.exists()
    with open(p1_audit, "r", encoding="utf-8") as f:
        d1 = json.load(f)

    observed_attacks_p1 = list(d1["class_distributions"]["Attack"]["counts"].keys())
    for raw_label in observed_attacks_p1:
        bin_lbl, family = mapper.map_label(raw_label)
        assert bin_lbl in ["benign", "attack"], f"Invalid binary label {bin_lbl} for {raw_label}"
        assert family in mapper.families, f"Family {family} not in canonical list for {raw_label}"

    p2_audit = Path("ml/reports/data_audit/unswnb15.json")
    if p2_audit.exists():
        with open(p2_audit, "r", encoding="utf-8") as f:
            d2 = json.load(f)
        observed_attacks_p2 = list(d2["class_distributions"]["attack_cat"]["counts"].keys())
        for raw_label in observed_attacks_p2:
            bin_lbl, family = mapper.map_label(raw_label)
            assert bin_lbl in ["benign", "attack"]
            assert family in mapper.families


def test_taxonomy_unmapped_raises_error():
    mapper = TaxonomyMapper()
    with pytest.raises(ValueError, match="Unmapped raw label"):
        mapper.map_label("completely_unknown_novel_alien_attack_123")


def test_severity_weights_range():
    mapper = TaxonomyMapper()
    for fam in mapper.families:
        sev = mapper.get_severity(fam)
        assert 0 <= sev <= 100, f"Severity out of range for {fam}: {sev}"


def test_feature_schema_valid():
    schema_path = Path("ml/models/ids-xgb-1.0.0/feature_schema.json")
    assert schema_path.exists()
    with open(schema_path, "r", encoding="utf-8") as f:
        schema = json.load(f)
    assert schema["feature_count_for_model"] >= 38
    assert "IN_BYTES" in schema["fields"]
    assert "OUT_BYTES" in schema["fields"]
