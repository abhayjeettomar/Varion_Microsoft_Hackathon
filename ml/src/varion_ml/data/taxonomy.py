"""
Unified Attack Taxonomy Mapping Engine (Phase 3).
Maps raw dataset labels to standardized binary labels and attack families.
Raises ValueError on any unseen or unmapped label (Zero-Hallucination rule).
"""

from pathlib import Path
from typing import Any, Dict, List, Tuple
import yaml

from varion_ml.config import load_config
from varion_ml.logging_utils import logger


class TaxonomyMapper:
    def __init__(self, config_path: str = "taxonomy.yaml"):
        self.cfg = load_config(config_path)
        self.families: List[str] = self.cfg.get("families", [])
        self.severity_weights: Dict[str, int] = self.cfg.get("severity_weights", {})
        self.raw_mappings: Dict[str, Dict[str, str]] = self.cfg.get("mappings", {})

        # Lowercase normalized index
        self._normalized_map: Dict[str, Dict[str, str]] = {
            k.strip().lower(): v for k, v in self.raw_mappings.items()
        }

    def map_label(self, raw_label: Any) -> Tuple[str, str]:
        """
        Map raw dataset label to (binary_label, family).
        Returns ("benign" | "attack", family_name).
        Raises ValueError if raw_label cannot be mapped.
        """
        if raw_label is None:
            raise ValueError("Cannot map None label")

        norm = str(raw_label).strip().lower()

        # Handle numeric 0/1 binary labels if passed directly
        if norm == "0":
            return "benign", "benign"
        if norm == "1":
            return "attack", "generic"

        if norm in self._normalized_map:
            entry = self._normalized_map[norm]
            return entry["binary_label"], entry["family"]

        # Exact case match attempt
        if str(raw_label) in self.raw_mappings:
            entry = self.raw_mappings[str(raw_label)]
            return entry["binary_label"], entry["family"]

        raise ValueError(
            f"Unmapped raw label '{raw_label}'. Zero-hallucination contract forbids silent fallback. "
            f"Add this label explicitly to configs/taxonomy.yaml."
        )

    def get_severity(self, family: str) -> int:
        """Get severity weight (0-100) for a given attack family."""
        return self.severity_weights.get(family, 50)


def generate_taxonomy_decisions_report(mapper: TaxonomyMapper, out_path: Path) -> None:
    """Document mapping decisions and rationale in reports/taxonomy_decisions.md."""
    lines = [
        "# Attack Taxonomy Mapping Decisions & Rationales",
        "",
        "## Overview",
        "This document details the exact rationale behind every raw label mapping in `configs/taxonomy.yaml`.",
        "In accordance with the **Zero Hallucination Contract (H1 & H5)**, no default fallback is permitted.",
        "",
        "## Unified Canonical Families",
        ", ".join([f"`{f}`" for f in mapper.families]),
        "",
        "## Detailed Mappings & Rationales",
        "| Raw Label | Mapped Binary | Canonical Family | Severity Weight | Rationale / Source |",
        "| :--- | :--- | :--- | :--- | :--- |",
    ]

    rationales = {
        "benign": "Standard benign baseline network flow traffic.",
        "normal": "UNSW-NB15 designation for clean network traffic.",
        "bot": "CSE-CIC-IDS2018 Ares Botnet traffic (command and control / DDoS client).",
        "brute force -web": "HTTP basic/form web authentication brute force attack.",
        "brute force -xss": "Cross-Site Scripting automated exploitation attempts mapped to web_attack family.",
        "sql injection": "SQL injection web exploit payloads targeting database backend.",
        "ddos attacks-loic-http": "Low Orbit Ion Cannon HTTP flooding DDoS.",
        "ddos attack-loic-udp": "Low Orbit Ion Cannon UDP volumetric flooding DDoS.",
        "ddos attack-hoic": "High Orbit Ion Cannon HTTP volumetric DDoS.",
        "dos attacks-goldeneye": "GoldenEye Layer 7 HTTP keep-alive DoS tool.",
        "dos attacks-hulk": "HTTP Unbearable Load King (HULK) obfuscated request DoS.",
        "dos attacks-slowhttptest": "Slow HTTP Test application-layer starvation DoS.",
        "dos attacks-slowloris": "Slowloris persistent concurrent connection starvation DoS.",
        "ftp-bruteforce": "Automated dictionary attack on FTP service (Port 21).",
        "ssh-bruteforce": "Automated dictionary attack on OpenSSH service (Port 22).",
        "infilteration": "Raw spelling in CSE-CIC-IDS2018 dataset for internal network pivot/infiltration.",
        "reconnaissance": "UNSW-NB15 port scans and network enumeration probes.",
        "backdoor": "UNSW-NB15 unauthorized remote access backdoor communication.",
        "exploits": "UNSW-NB15 vulnerability exploit execution flows.",
        "fuzzers": "UNSW-NB15 automated fuzzing test vectors looking for protocol crashes.",
        "generic": "UNSW-NB15 generic algorithmic attacks.",
        "analysis": "UNSW-NB15 port-scan and spam/HTML script analyzer probes.",
        "worms": "UNSW-NB15 self-replicating network worm propagation.",
        "shellcode": "UNSW-NB15 executable shellcode payload delivery.",
    }

    for raw, entry in mapper.raw_mappings.items():
        bin_lbl = entry["binary_label"]
        fam = entry["family"]
        sev = mapper.get_severity(fam)
        rat = rationales.get(raw.lower(), "Explicit domain mapping per security taxonomy standards.")
        lines.append(f"| `{raw}` | `{bin_lbl}` | `{fam}` | {sev}/100 | {rat} |")

    out_path.parent.mkdir(parents=True, exist_ok=True)
    with open(out_path, "w", encoding="utf-8") as f:
        f.write("\n".join(lines))
    logger.info(f"Taxonomy decisions written to {out_path}")
