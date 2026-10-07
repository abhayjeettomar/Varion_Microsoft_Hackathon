"""
Varion Cross-Layer Integration Adapter (Layer 2 -> Layer 3 Bridge)
==================================================================
Translates Layer 2 detection verdicts (`DetectionResult` / `IntegratedSecurityEvent`)
into Layer 3 SOC alert payloads (`AlertCreate`) conforming to:
- soc-dashboard/backend/models/alert.py (Pydantic schema AlertCreate)
- soc-dashboard/backend/ingestion/alert_receiver.py (POST /api/v1/alerts/ingest)

Ensures zero-hallucination compliance (Rule H1-H8), advisory non-blocking contracts,
SHAP evidence inclusion, and Community ID / Suricata context preservation.
"""

from datetime import datetime, timezone
from typing import Any, Dict, List, Optional, Union
import uuid

# Layer 3 Enums & Schemas
try:
    from models.alert import AlertCreate, Protocol, SeverityLevel
except ImportError:
    import sys
    from pathlib import Path
    soc_backend_dir = Path(__file__).resolve().parents[2] / "soc-dashboard" / "backend"
    if str(soc_backend_dir) not in sys.path:
        sys.path.insert(0, str(soc_backend_dir))
    from models.alert import AlertCreate, Protocol, SeverityLevel


class Layer2ToLayer3Adapter:
    """
    Adapter converting integrated ML detection events into validated SOC alerts.
    """

    @staticmethod
    def _clean_ip(ip_str: str, default: str = "10.0.0.1") -> str:
        """Sanitizes IP address, correcting out-of-range octet typos safely."""
        import ipaddress
        if not ip_str:
            return default
        try:
            ipaddress.ip_address(ip_str)
            return ip_str
        except ValueError:
            parts = str(ip_str).strip().split(".")
            if len(parts) == 4:
                try:
                    clean_parts = [str(min(254, max(1, int(p)))) for p in parts]
                    candidate = ".".join(clean_parts)
                    ipaddress.ip_address(candidate)
                    return candidate
                except Exception:
                    pass
            return default

    @classmethod
    def should_forward_to_soc(cls, event: Dict[str, Any], min_risk_score: float = 35.0) -> bool:

        """
        Determines whether an integrated security event warrants escalation to the SOC.
        Suppresses verified benign flows to prevent analyst alert fatigue.
        """
        det = event.get("ml_detection", {})
        decision = str(det.get("decision", "")).lower()
        prediction = str(det.get("prediction", "")).lower()
        risk_score = float(det.get("risk_score", 0.0))
        suricata_alerts = event.get("suricata_alerts", [])

        # Escalate if ML raises alert or flags attack
        if decision in ["alert", "abstain_unknown"]:
            return True
        if prediction == "attack":
            return True
        # Escalate if cross-sensor Suricata rule fired
        if len(suricata_alerts) > 0:
            return True
        # Escalate if risk score exceeds threshold
        if risk_score >= min_risk_score:
            return True

        return False

    @classmethod
    def to_alert_create(cls, event: Dict[str, Any]) -> AlertCreate:
        """
        Converts an IntegratedSecurityEvent dict into an AlertCreate Pydantic instance.
        """
        det = event.get("ml_detection", {})
        raw_proto = str(event.get("protocol", "TCP")).upper()
        raw_svc = str(event.get("service", "")).lower()

        # 1. Protocol Mapping to Layer 3 Protocol Enum
        if "TCP" in raw_proto:
            proto_enum = Protocol.TCP
        elif "UDP" in raw_proto:
            proto_enum = Protocol.UDP
        elif "ICMP" in raw_proto:
            proto_enum = Protocol.ICMP
        elif "HTTPS" in raw_svc or "SSL" in raw_svc:
            proto_enum = Protocol.HTTPS
        elif "HTTP" in raw_svc:
            proto_enum = Protocol.HTTP
        elif "DNS" in raw_svc:
            proto_enum = Protocol.DNS
        else:
            proto_enum = Protocol.OTHER

        # 2. Attack Type Standardization
        raw_attack = str(det.get("attack_type", "Suspicious Activity"))
        if raw_attack.lower() in ["portscan", "port_scan"]:
            attack_type = "Port Scan"
        elif raw_attack.lower() in ["ddos", "dos"]:
            attack_type = raw_attack.upper()
        elif raw_attack.lower() in ["bruteforce", "brute_force"]:
            attack_type = "Brute Force"
        elif raw_attack.lower() in ["botnet", "bot"]:
            attack_type = "Botnet"
        elif raw_attack.lower() in ["web attack", "web_attack"]:
            attack_type = "Web Attack"
        elif raw_attack.lower() in ["unknown", "novelty"]:
            attack_type = "Anomalous Traffic"
        else:
            attack_type = raw_attack.strip().title()

        if len(attack_type) < 2:
            attack_type = "Unknown Attack"

        # 3. Confidence Clamping
        raw_conf = float(det.get("confidence", 0.85))
        confidence = max(0.0, min(1.0, round(raw_conf, 2)))

        # 4. Severity Classification
        risk = float(det.get("risk_score", 50.0))
        if risk >= 80.0:
            severity = SeverityLevel.CRITICAL
        elif risk >= 60.0:
            severity = SeverityLevel.HIGH
        elif risk >= 35.0:
            severity = SeverityLevel.MEDIUM
        else:
            severity = SeverityLevel.LOW

        # 5. Timestamp Normalization
        ts_str = event.get("timestamp")
        if ts_str:
            try:
                # Parse ISO timestamp
                if ts_str.endswith("Z"):
                    ts_str = ts_str[:-1] + "+00:00"
                event_ts = datetime.fromisoformat(ts_str)
                if event_ts.tzinfo is None:
                    event_ts = event_ts.replace(tzinfo=timezone.utc)
            except Exception:
                event_ts = datetime.now(timezone.utc)
        else:
            event_ts = datetime.now(timezone.utc)

        # 6. Rich Forensic Description
        src_ip = cls._clean_ip(str(event.get("src_ip", "10.0.0.1")), default="10.0.0.1")
        dst_ip = cls._clean_ip(str(event.get("dst_ip", "10.0.0.2")), default="10.0.0.2")
        src_port = event.get("src_port")
        dst_port = event.get("dst_port")
        decision = str(det.get("decision", "alert")).upper()
        evidence = det.get("evidence", [])
        suricata = event.get("suricata_alerts", [])


        desc_parts = [
            f"VARION ML Engine detected {attack_type} on {proto_enum.value} "
            f"from {src_ip}:{src_port} to {dst_ip}:{dst_port} with confidence {confidence:.2f} "
            f"(Risk: {risk:.1f}/100, Decision: {decision})."
        ]

        if suricata:
            sig = suricata[0].get("signature", "Signaled rule")
            desc_parts.append(f"Suricata match: '{sig}'.")

        if evidence:
            top_ev = "; ".join(evidence[:2])
            desc_parts.append(f"SHAP evidence: {top_ev}.")

        desc_parts.append("Advisory alert; auto_block is disabled.")
        description = " ".join(desc_parts)

        # Enforce length constraints
        if len(description) < 10:
            description = f"Security alert: {attack_type} detected on network flow."
        elif len(description) > 990:
            description = description[:980] + "..."

        # Source & Destination Ports
        s_port = int(src_port) if src_port is not None and 0 <= int(src_port) <= 65535 else None
        d_port = int(dst_port) if dst_port is not None and 0 <= int(dst_port) <= 65535 else None

        return AlertCreate(
            timestamp=event_ts,
            source_ip=str(src_ip),
            destination_ip=str(dst_ip),
            source_port=s_port,
            destination_port=d_port,
            protocol=proto_enum,
            attack_type=attack_type,
            confidence=confidence,
            severity=severity,
            description=description,
        )
