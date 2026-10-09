"""
Configuration loading with profile inheritance and YAML resolution.
"""

from pathlib import Path
from typing import Any

import yaml


def _deep_merge(base: dict[str, Any], override: dict[str, Any]) -> dict[str, Any]:
    """Recursively merge override into base."""
    merged = base.copy()
    for k, v in override.items():
        if k in merged and isinstance(merged[k], dict) and isinstance(v, dict):
            merged[k] = _deep_merge(merged[k], v)
        else:
            merged[k] = v
    return merged


def load_config(config_name_or_path: str = "base.yaml") -> dict[str, Any]:
    """
    Load a configuration file, resolving `inherits` if present.
    If only a profile name (e.g. 'smoke') is given, resolves from ml/configs/<profile>.yaml.
    """
    pkg_ml_dir = Path(__file__).resolve().parents[2]
    candidates = [
        Path("ml/configs"),
        Path("configs"),
        pkg_ml_dir / "configs",
        Path("../..") / "ml" / "configs",
    ]
    config_dir = next((c for c in candidates if c.exists()), pkg_ml_dir / "configs")

    if not config_name_or_path.endswith(".yaml") and not config_name_or_path.endswith(
        ".yml"
    ):
        target_path = config_dir / f"{config_name_or_path}.yaml"
    else:
        target_path = Path(config_name_or_path)
        if not target_path.exists():
            target_path = config_dir / config_name_or_path

    if not target_path.exists():
        raise FileNotFoundError(f"Configuration file not found: {target_path}")

    with open(target_path, "r", encoding="utf-8") as f:
        cfg = yaml.safe_load(f) or {}

    # Check for inheritance
    if "inherits" in cfg:
        parent_name = cfg["inherits"]
        parent_cfg = load_config(parent_name)
        cfg = _deep_merge(parent_cfg, cfg)

    return cfg
