"""
Varion End-to-End Cyber Defense Pipeline
=========================================
Orchestrates Layer 1 (Multi-Sensor Telemetry Normalization & Community ID Fusion)
and Layer 2 (Machine Learning Detection, Decision Policy, & SHAP XAI).

Supports:
- Offline PCAP ingestion (generating Zeek + Suricata logs)
- Direct multi-log association (conn, dns, http, ssl + eve.json)
- Batch classification and SOC alert scorecard generation
"""

import json
import os
import time
from pathlib import Path
from typing import Any, Dict, List, Optional, Union

from scripts.generate_sample_pcap import (
    generate_suricata_logs,
    generate_zeek_logs,
    write_sample_pcap,
)
from src.integration.adapter import Layer1ToLayer2Adapter
from src.integration.layer2_to_layer3 import Layer2ToLayer3Adapter
from src.layer1_telemetry.contracts.canonical_flow import StandardizedNetworkEventV1
from src.layer1_telemetry.normalizers.multi_log_associator import MultiLogEventAssociator
from src.layer1_telemetry.parsers.dns_parser import ZeekDnsParser
from src.layer1_telemetry.parsers.http_parser import ZeekHttpParser
from src.layer1_telemetry.parsers.ssl_parser import ZeekSslParser
from src.layer1_telemetry.parsers.suricata_parser import SuricataEveParser
from src.layer1_telemetry.parsers.zeek_parser import ZeekJsonParser
from varion_ml.serving.inference import InferenceEngine, get_inference_engine
from varion_ml.serving.schemas import DetectionResult, NormalizedEvent


class IntegratedSecurityEvent:
    """
    Unified Security Event combining Layer 1 context and Layer 2 ML verdict.
    """

    def __init__(
        self,
        canonical_event: StandardizedNetworkEventV1,
        detection_result: DetectionResult,
    ):
        self.canonical = canonical_event
        self.detection = detection_result

    def to_dict(self) -> Dict[str, Any]:
        c_dict = self.canonical.model_dump()
        d_dict = self.detection.model_dump()
        corr = c_dict.get("correlation_context", {})
        flow = c_dict.get("normalized_flow", {})
        env = c_dict.get("envelope", {})

        return {
            "event_id": env.get("event_id"),
            "timestamp": env.get("event_timestamp"),
            "community_id": corr.get("community_id"),
            "src_ip": corr.get("src_ip"),
            "src_port": corr.get("src_port"),
            "dst_ip": corr.get("dst_ip"),
            "dst_port": corr.get("dst_port"),
            "protocol": flow.get("protocol_type"),
            "service": flow.get("service"),
            "sensors": env.get("sensors_contributing", []),
            "suricata_alerts": corr.get("suricata_alerts", []),
            "ml_detection": {
                "prediction": d_dict.get("prediction"),
                "attack_type": d_dict.get("attack_type"),
                "decision": d_dict.get("decision"),
                "confidence": d_dict.get("confidence"),
                "anomaly_score": d_dict.get("anomaly_score"),
                "risk_score": d_dict.get("risk_score"),
                "auto_block": d_dict.get("auto_block"),
                "evidence": d_dict.get("evidence", []),
                "top_features": d_dict.get("top_features", []),
                "latency_ms": d_dict.get("latency_ms"),
                "data_quality": d_dict.get("data_quality", {}),
            },
        }


class EndToEndPipeline:
    """
    Seamlessly executes Layer 1 parsing & association, followed by Layer 2 detection.
    """

    def __init__(self, engine: Optional[InferenceEngine] = None):
        self.engine = engine or get_inference_engine("ids-xgb-1.0.0")

    def process_pcap(
        self,
        pcap_path: str = "data/pcaps/sample.pcap",
        work_dir: str = "data/raw",
        output_jsonl: Optional[str] = "data/detected/detected_events.jsonl",
    ) -> List[Dict[str, Any]]:
        """
        Runs complete pipeline from offline PCAP to detected security alerts.
        """
        if not os.path.exists(pcap_path):
            write_sample_pcap(pcap_path)

        zeek_dir = os.path.join(work_dir, "zeek")
        suricata_file = os.path.join(work_dir, "suricata", "eve.json")
        os.makedirs(zeek_dir, exist_ok=True)
        os.makedirs(os.path.dirname(suricata_file), exist_ok=True)

        generate_zeek_logs(pcap_path, zeek_dir)
        if not os.path.exists(suricata_file):
            generate_suricata_logs(suricata_file)

        return self.process_logs(
            conn_log=os.path.join(zeek_dir, "conn.log"),
            dns_log=os.path.join(zeek_dir, "dns.log"),
            http_log=os.path.join(zeek_dir, "http.log"),
            ssl_log=os.path.join(zeek_dir, "ssl.log"),
            suricata_eve=suricata_file,
            output_jsonl=output_jsonl,
        )

    def process_logs(
        self,
        conn_log: str = "data/raw/zeek/conn.log",
        dns_log: str = "data/raw/zeek/dns.log",
        http_log: str = "data/raw/zeek/http.log",
        ssl_log: str = "data/raw/zeek/ssl.log",
        suricata_eve: str = "data/raw/suricata/eve.json",
        output_jsonl: Optional[str] = "data/detected/detected_events.jsonl",
    ) -> List[Dict[str, Any]]:
        """
        Executes multi-log association and ML inference across all correlated flows.
        """
        # Layer 1 Parsers
        conn_parser = ZeekJsonParser()
        dns_parser = ZeekDnsParser()
        http_parser = ZeekHttpParser()
        ssl_parser = ZeekSslParser()
        suricata_parser = SuricataEveParser()

        parsed_conn = conn_parser.parse_file(conn_log) if os.path.exists(conn_log) else []
        parsed_dns = dns_parser.parse_file(dns_log) if os.path.exists(dns_log) else []
        parsed_http = http_parser.parse_file(http_log) if os.path.exists(http_log) else []
        parsed_ssl = ssl_parser.parse_file(ssl_log) if os.path.exists(ssl_log) else []
        parsed_suricata = (
            suricata_parser.parse_file(suricata_eve) if os.path.exists(suricata_eve) else []
        )

        associator = MultiLogEventAssociator(window_seconds=2.0)
        canonical_events = associator.associate_and_normalize(
            conn_records=parsed_conn,
            dns_records=parsed_dns,
            http_records=parsed_http,
            ssl_records=parsed_ssl,
            suricata_records=parsed_suricata,
        )

        return self.classify_canonical_events(canonical_events, output_jsonl=output_jsonl)

    def classify_canonical_events(
        self,
        events: List[StandardizedNetworkEventV1],
        output_jsonl: Optional[str] = None,
        forward_to_soc: bool = False,
        soc_api_url: str = "http://127.0.0.1:8000",
    ) -> List[Dict[str, Any]]:
        """
        Runs ML detection on a list of Layer 1 canonical events.
        """
        results: List[Dict[str, Any]] = []

        if output_jsonl:
            os.makedirs(os.path.dirname(output_jsonl), exist_ok=True)
            out_file = open(output_jsonl, "w", encoding="utf-8")
        else:
            out_file = None

        try:
            for c_event in events:
                ml_event = Layer1ToLayer2Adapter.to_normalized_event(c_event)
                detection = self.engine.predict_single(ml_event)
                integrated = IntegratedSecurityEvent(c_event, detection).to_dict()
                results.append(integrated)

                if out_file:
                    out_file.write(json.dumps(integrated) + "\n")
        finally:
            if out_file:
                out_file.close()

        if forward_to_soc and results:
            self.forward_results_to_soc(results, soc_api_url=soc_api_url)

        return results

    def classify_jsonl_file(
        self,
        input_jsonl: str,
        output_jsonl: Optional[str] = "data/detected/detected_events.jsonl",
        forward_to_soc: bool = False,
        soc_api_url: str = "http://127.0.0.1:8000",
    ) -> List[Dict[str, Any]]:
        """
        Classifies an existing JSONL file produced by Layer 1.
        """
        results: List[Dict[str, Any]] = []

        if output_jsonl:
            os.makedirs(os.path.dirname(output_jsonl), exist_ok=True)
            out_file = open(output_jsonl, "w", encoding="utf-8")
        else:
            out_file = None

        try:
            with open(input_jsonl, "r", encoding="utf-8") as f:
                for line in f:
                    line = line.strip()
                    if not line:
                        continue
                    raw_event = json.loads(line)
                    c_event = StandardizedNetworkEventV1.model_validate(raw_event)
                    ml_event = Layer1ToLayer2Adapter.to_normalized_event(c_event)
                    detection = self.engine.predict_single(ml_event)
                    integrated = IntegratedSecurityEvent(c_event, detection).to_dict()
                    results.append(integrated)

                    if out_file:
                        out_file.write(json.dumps(integrated) + "\n")
        finally:
            if out_file:
                out_file.close()

        if forward_to_soc and results:
            self.forward_results_to_soc(results, soc_api_url=soc_api_url)

        return results

    def forward_results_to_soc(
        self,
        results: List[Dict[str, Any]],
        soc_api_url: str = "http://127.0.0.1:8000",
    ) -> Dict[str, Any]:
        """
        Transmits detected threats and correlated security events to Layer 3 SOC platform.
        Dual mode:
        1. Attempts HTTP POST to {soc_api_url}/api/v1/alerts/ingest
        2. Falls back seamlessly to direct database ingestion into soc_nids.db if offline
        """
        forwarded_count = 0
        ingested_alerts = []
        errors = []
        use_direct_db = False

        import urllib.request

        for item in results:
            if not Layer2ToLayer3Adapter.should_forward_to_soc(item):
                continue

            alert_payload = Layer2ToLayer3Adapter.to_alert_create(item)
            payload_dict = alert_payload.model_dump(mode="json")
            forwarded_count += 1

            if not use_direct_db:
                try:
                    url = f"{soc_api_url.rstrip('/')}/api/v1/alerts/ingest"
                    data_bytes = json.dumps(payload_dict).encode("utf-8")
                    req = urllib.request.Request(
                        url,
                        data=data_bytes,
                        headers={"Content-Type": "application/json", "Accept": "application/json"},
                        method="POST",
                    )
                    with urllib.request.urlopen(req, timeout=2.0) as resp:
                        res_data = json.loads(resp.read().decode("utf-8"))
                        ingested_alerts.append(res_data)
                except Exception:
                    # Switch to direct DB fallback
                    use_direct_db = True

            if use_direct_db:
                try:
                    # Direct in-process fallback into soc_nids.db
                    from database.db import get_session_factory, init_db
                    from ingestion.alert_receiver import ingest_alert
                    init_db()
                    SessionLocal = get_session_factory()
                    db = SessionLocal()
                    try:
                        res = ingest_alert(alert_payload, db=db)
                        ingested_alerts.append(res.model_dump(mode="json"))
                    finally:
                        db.close()
                except Exception as db_ex:
                    errors.append(str(db_ex))

        return {
            "total_candidates": len(results),
            "total_forwarded": forwarded_count,
            "total_ingested": len(ingested_alerts),
            "ingested_alerts": ingested_alerts,
            "errors": errors,
            "mode": "http" if not use_direct_db else "direct_db_fallback",
        }

