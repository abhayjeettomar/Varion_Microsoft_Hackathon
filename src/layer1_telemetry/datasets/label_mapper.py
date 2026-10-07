"""
Ground-Truth Label Mapper (Layer 1 Milestone 4)
===============================================
Maps heterogeneous, raw dataset labels (from CIC-IDS2017, UNSW-NB15, CSE-CIC-IDS2018)
into standardized, versioned ground-truth categories while preserving original labels
for auditing. Never guesses silently: unmapped labels map strictly to 'other'.
"""

from typing import Any, Dict, Optional, Tuple
from src.layer1_telemetry.contracts.canonical_flow import GroundTruthAnnotation

# Standard Multiclass Categories
VALID_MULTICLASS_LABELS = {
    "benign",
    "dos",
    "ddos",
    "port_scan",
    "brute_force",
    "web_attack",
    "infiltration",
    "botnet",
    "other",
}

# Standard Attack Families
VALID_ATTACK_FAMILIES = {
    "benign",
    "denial_of_service",
    "reconnaissance",
    "credential_access",
    "web_exploitation",
    "initial_access",
    "command_and_control",
    "other",
}

# CIC-IDS2017 Label Mappings
# Format: raw_label.lower().strip() -> (binary_label, normalized_multiclass, attack_family)
CICIDS2017_LABEL_MAP: Dict[str, Tuple[str, str, str]] = {
    "benign": ("normal", "benign", "benign"),
    "portscan": ("attack", "port_scan", "reconnaissance"),
    "ddos": ("attack", "ddos", "denial_of_service"),
    "dos hulk": ("attack", "dos", "denial_of_service"),
    "dos goldeneye": ("attack", "dos", "denial_of_service"),
    "dos slowloris": ("attack", "dos", "denial_of_service"),
    "dos slowhttptest": ("attack", "dos", "denial_of_service"),
    "ftp-patator": ("attack", "brute_force", "credential_access"),
    "ssh-patator": ("attack", "brute_force", "credential_access"),
    "web attack - brute force": ("attack", "web_attack", "web_exploitation"),
    "web attack - xss": ("attack", "web_attack", "web_exploitation"),
    "web attack - sql injection": ("attack", "web_attack", "web_exploitation"),
    "bot": ("attack", "botnet", "command_and_control"),
    "infiltration": ("attack", "infiltration", "initial_access"),
    "heartbleed": ("attack", "other", "other"),
}

# UNSW-NB15 Label Mappings
UNSW_NB15_LABEL_MAP: Dict[str, Tuple[str, str, str]] = {
    "normal": ("normal", "benign", "benign"),
    "fuzzers": ("attack", "other", "other"),
    "analysis": ("attack", "port_scan", "reconnaissance"),
    "backdoors": ("attack", "botnet", "command_and_control"),
    "dos": ("attack", "dos", "denial_of_service"),
    "exploits": ("attack", "other", "other"),
    "generic": ("attack", "other", "other"),
    "reconnaissance": ("attack", "port_scan", "reconnaissance"),
    "shellcode": ("attack", "other", "other"),
    "worms": ("attack", "other", "other"),
}

# CSE-CIC-IDS2018 Label Mappings
CICIDS2018_LABEL_MAP: Dict[str, Tuple[str, str, str]] = {
    "benign": ("normal", "benign", "benign"),
    "ftp-bruteforce": ("attack", "brute_force", "credential_access"),
    "ssh-bruteforce": ("attack", "brute_force", "credential_access"),
    "dos-attacks-goldeneye": ("attack", "dos", "denial_of_service"),
    "dos-attacks-slowloris": ("attack", "dos", "denial_of_service"),
    "dos-attacks-hulk": ("attack", "dos", "denial_of_service"),
    "dos-attacks-slowhttptest": ("attack", "dos", "denial_of_service"),
    "ddos-attacks-loic-http": ("attack", "ddos", "denial_of_service"),
    "ddos-attacks-hoic": ("attack", "ddos", "denial_of_service"),
    "brute force -web": ("attack", "web_attack", "web_exploitation"),
    "brute force -xss": ("attack", "web_attack", "web_exploitation"),
    "sql injection": ("attack", "web_attack", "web_exploitation"),
    "infiltration": ("attack", "infiltration", "initial_access"),
    "bot": ("attack", "botnet", "command_and_control"),
}


class LabelMapper:
    """
    Standardizes raw dataset labels into structured GroundTruthAnnotation instances.
    """

    DATASET_MAPPINGS = {
        "cic-ids2017": CICIDS2017_LABEL_MAP,
        "unsw-nb15": UNSW_NB15_LABEL_MAP,
        "cse-cic-ids2018": CICIDS2018_LABEL_MAP,
    }

    @classmethod
    def map_label(
        cls, dataset_name: str, raw_label: Any
    ) -> GroundTruthAnnotation:
        clean_raw = str(raw_label).strip()
        key = clean_raw.lower()

        dataset_key = dataset_name.lower().replace("_", "-")
        mapping = cls.DATASET_MAPPINGS.get(dataset_key, {})

        if key in mapping:
            binary, multi, family = mapping[key]
            confidence = 1.0
        elif key in ["0", "benign", "normal"]:
            binary, multi, family = "normal", "benign", "benign"
            confidence = 1.0
        elif key in ["1", "attack", "anomaly"]:
            binary, multi, family = "attack", "other", "other"
            confidence = 0.8
        else:
            # Safe fallback for unknown/unmapped labels - NEVER GUESS SILENTLY
            binary = "attack"
            multi = "other"
            family = "other"
            confidence = 0.5

        return GroundTruthAnnotation(
            binary_label=binary,
            normalized_attack_label=multi,
            source_dataset=dataset_name,
            original_label=clean_raw,
            attack_family=family,
            confidence=confidence,
        )
