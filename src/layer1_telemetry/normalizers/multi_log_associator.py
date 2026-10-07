"""
Multi-Log Event Associator & Cross-Sensor Fusion (Layer 1 Milestone 3)
======================================================================
Associates protocol-specific telemetry from Zeek and signature security events from Suricata:
  conn.log + dns.log + http.log + ssl.log + eve.json -> StandardizedNetworkEventV1

Association Strategy:
1. Primary Intra-Sensor (Zeek): Connection UID (`uid`) for HTTP and SSL sessions matching the underlying TCP flow.
2. Primary Cross-Sensor (Zeek + Suricata): Open Community ID v1 flow hash matching Suricata alerts/flows to Zeek transport flows.
3. Multi-Alert Preservation: Preserves all Suricata signature alerts on the same flow within `correlation_context.suricata_alerts`.
4. Feature Imputation: Enforces consistent, fixed 57-dimensional feature space where missing protocols/alerts default
   to explicit baseline indicators (0.0 for numerical, "none" for categorical).
"""

from typing import Any, Dict, List, Optional
from src.layer1_telemetry.contracts.canonical_flow import (
    StandardizedNetworkEventV1,
    DNSInvestigationContext,
    HTTPInvestigationContext,
    SSLInvestigationContext,
    SuricataInvestigationContext,
)
from src.layer1_telemetry.normalizers.zeek_normalizer import (
    ZeekNormalizer,
    classify_direction,
    classify_port,
    compute_community_id_v1,
)
from src.layer1_telemetry.parsers.dns_parser import ZeekDnsParser
from src.layer1_telemetry.parsers.http_parser import ZeekHttpParser
from src.layer1_telemetry.parsers.ssl_parser import ZeekSslParser
from src.layer1_telemetry.parsers.suricata_parser import SuricataEveParser

# Baseline defaults for protocol features when protocol not present in flow
DEFAULT_DNS_NUMERICAL = {
    "dns_query_len": 0.0,
    "dns_label_count": 0.0,
    "dns_subdomain_depth": 0.0,
    "dns_digit_ratio": 0.0,
    "dns_query_entropy": 0.0,
    "dns_answer_count": 0.0,
    "dns_is_nxdomain": 0.0,
    "dns_is_rejected": 0.0,
    "dns_ttl_mean": 0.0,
}
DEFAULT_DNS_CATEGORICAL = {
    "dns_qtype": "none",
    "dns_rcode": "none",
}

DEFAULT_HTTP_NUMERICAL = {
    "http_uri_len": 0.0,
    "http_path_depth": 0.0,
    "http_req_bytes": 0.0,
    "http_resp_bytes": 0.0,
    "http_uri_entropy": 0.0,
    "http_has_query_params": 0.0,
}
DEFAULT_HTTP_CATEGORICAL = {
    "http_method": "none",
    "http_status_category": "none",
    "http_user_agent_category": "none",
}

DEFAULT_SSL_NUMERICAL = {
    "ssl_established": 0.0,
    "ssl_resumed": 0.0,
    "ssl_sni_len": 0.0,
    "ssl_sni_entropy": 0.0,
}
DEFAULT_SSL_CATEGORICAL = {
    "ssl_version": "none",
    "ssl_cipher": "none",
    "ssl_validation_status": "none",
}

DEFAULT_SURICATA_NUMERICAL = {
    "suricata_alert_present": 0.0,
    "suricata_alert_count": 0.0,
    "suricata_high_severity_count": 0.0,
    "suricata_medium_severity_count": 0.0,
    "suricata_low_severity_count": 0.0,
    "suricata_unique_signature_count": 0.0,
    "suricata_unique_category_count": 0.0,
    "suricata_block_action_present": 0.0,
}


class MultiLogEventAssociator:
    """
    Indexes and joins multi-protocol Zeek telemetry and Suricata signature security events
    into unified, standardized network events.
    """

    def __init__(self, window_seconds: float = 2.0):
        self.normalizer = ZeekNormalizer(window_seconds=window_seconds)
        self.matched_suricata_count = 0
        self.unmatched_suricata_count = 0
        self.suricata_association_rate_pct = 100.0

    def associate_and_normalize(
        self,
        conn_records: List[Dict[str, Any]],
        dns_records: Optional[List[Dict[str, Any]]] = None,
        http_records: Optional[List[Dict[str, Any]]] = None,
        ssl_records: Optional[List[Dict[str, Any]]] = None,
        suricata_records: Optional[List[Dict[str, Any]]] = None,
        output_jsonl: str = "",
    ) -> List[StandardizedNetworkEventV1]:
        dns_records = dns_records or []
        http_records = http_records or []
        ssl_records = ssl_records or []
        suricata_records = suricata_records or []

        # 1. Index Zeek protocol logs by uid
        dns_by_uid: Dict[str, Dict[str, Any]] = {}
        for d in dns_records:
            uid = d.get("uid")
            if uid:
                dns_by_uid[str(uid)] = d

        http_by_uid: Dict[str, Dict[str, Any]] = {}
        for h in http_records:
            uid = h.get("uid")
            if uid:
                http_by_uid[str(uid)] = h

        ssl_by_uid: Dict[str, Dict[str, Any]] = {}
        for s in ssl_records:
            uid = s.get("uid")
            if uid:
                ssl_by_uid[str(uid)] = s

        # 2. Index Suricata records by Community ID v1
        suricata_by_comm_id: Dict[str, List[Dict[str, Any]]] = {}
        suricata_records_with_comm_id = 0
        for s_rec in suricata_records:
            comm_id = s_rec.get("_resolved_community_id") or s_rec.get("community_id")
            if not comm_id:
                # Compute if missing
                src_ip = s_rec.get("src_ip")
                dest_ip = s_rec.get("dest_ip")
                src_port = s_rec.get("src_port", 0)
                dest_port = s_rec.get("dest_port", 0)
                proto = s_rec.get("proto", "tcp")
                if src_ip and dest_ip:
                    try:
                        comm_id = compute_community_id_v1(
                            src_ip=str(src_ip),
                            dst_ip=str(dest_ip),
                            src_port=int(src_port),
                            dst_port=int(dest_port),
                            proto=str(proto),
                        )
                    except Exception:
                        comm_id = None
            if comm_id:
                suricata_by_comm_id.setdefault(comm_id, []).append(s_rec)
                suricata_records_with_comm_id += 1

        # Track which Suricata records matched any Zeek flow
        matched_suricata_recs: set = set()

        # Sort conn records chronologically by packet timestamp
        sorted_conn = sorted(conn_records, key=lambda r: float(r.get("ts", 0.0)))
        events: List[StandardizedNetworkEventV1] = []

        for c_rec in sorted_conn:
            event = self.normalizer.normalize_record(c_rec)
            uid = event.correlation_context.zeek_uid
            comm_id = event.correlation_context.community_id

            # Initialize baseline protocol & security features to guarantee uniform schema dimensionality
            event.ml_features.numerical.update(DEFAULT_DNS_NUMERICAL)
            event.ml_features.categorical.update(DEFAULT_DNS_CATEGORICAL)
            event.ml_features.numerical.update(DEFAULT_HTTP_NUMERICAL)
            event.ml_features.categorical.update(DEFAULT_HTTP_CATEGORICAL)
            event.ml_features.numerical.update(DEFAULT_SSL_NUMERICAL)
            event.ml_features.categorical.update(DEFAULT_SSL_CATEGORICAL)
            event.ml_features.numerical.update(DEFAULT_SURICATA_NUMERICAL)

            # Associate DNS if present for this UID
            if uid in dns_by_uid:
                dns_rec = dns_by_uid[uid]
                ctx, num, cat = ZeekDnsParser.extract_features(dns_rec)
                event.correlation_context.dns_context = ctx
                event.ml_features.numerical.update(num)
                event.ml_features.categorical.update(cat)
                if "dns" not in event.envelope.telemetry_types:
                    event.envelope.telemetry_types.append("dns")

            # Associate HTTP if present for this UID
            if uid in http_by_uid:
                http_rec = http_by_uid[uid]
                ctx, num, cat = ZeekHttpParser.extract_features(http_rec)
                event.correlation_context.http_context = ctx
                event.ml_features.numerical.update(num)
                event.ml_features.categorical.update(cat)
                if "http" not in event.envelope.telemetry_types:
                    event.envelope.telemetry_types.append("http")

            # Associate SSL if present for this UID
            if uid in ssl_by_uid:
                ssl_rec = ssl_by_uid[uid]
                ctx, num, cat = ZeekSslParser.extract_features(ssl_rec)
                event.correlation_context.ssl_context = ctx
                event.ml_features.numerical.update(num)
                event.ml_features.categorical.update(cat)
                if "ssl" not in event.envelope.telemetry_types:
                    event.envelope.telemetry_types.append("ssl")

            # Associate Suricata alerts / flow telemetry via Community ID v1
            if comm_id in suricata_by_comm_id:
                matching_recs = suricata_by_comm_id[comm_id]
                flow_alerts: List[SuricataInvestigationContext] = []
                has_suricata_telemetry = False

                for s_rec in matching_recs:
                    matched_suricata_recs.add(id(s_rec))
                    has_suricata_telemetry = True
                    if s_rec.get("event_type") == "alert":
                        alert_ctx = SuricataEveParser.extract_alert_context(s_rec)
                        if alert_ctx:
                            flow_alerts.append(alert_ctx)

                if flow_alerts:
                    # Support multiple alerts on one flow
                    event.correlation_context.suricata_alerts = flow_alerts
                    suricata_features = SuricataEveParser.compute_aggregate_features(flow_alerts)
                    event.ml_features.numerical.update(suricata_features)
                    if "alert" not in event.envelope.telemetry_types:
                        event.envelope.telemetry_types.append("alert")

                if has_suricata_telemetry:
                    if "suricata" not in event.envelope.sensors_contributing:
                        event.envelope.sensors_contributing.append("suricata")
                    event.correlation_context.correlation_status = "MATCHED"
                    event.correlation_context.association_reason = "zeek_suricata_community_id_match"

            events.append(event)

        # 3. Process unmatched Suricata alerts (Milestone 6: Standalone Security Telemetry)
        unmatched_suricata_recs = [s for s in suricata_records if id(s) not in matched_suricata_recs]
        unmatched_groups: Dict[str, List[Dict[str, Any]]] = {}
        for u_rec in unmatched_suricata_recs:
            if u_rec.get("event_type") == "alert":
                comm = u_rec.get("_resolved_community_id") or u_rec.get("community_id")
                if not comm:
                    s_ip = u_rec.get("src_ip")
                    d_ip = u_rec.get("dest_ip")
                    s_p = u_rec.get("src_port", 0)
                    d_p = u_rec.get("dest_port", 0)
                    pr = u_rec.get("proto", "tcp")
                    if s_ip and d_ip:
                        try:
                            comm = compute_community_id_v1(str(s_ip), str(d_ip), int(s_p), int(d_p), str(pr))
                        except Exception:
                            comm = None
                g_key = comm or str(u_rec.get("flow_id")) or f"unmatched_{id(u_rec)}"
                unmatched_groups.setdefault(g_key, []).append(u_rec)

        unmatched_events: List[StandardizedNetworkEventV1] = []
        for g_key, recs in unmatched_groups.items():
            ev = self.normalize_unmatched_suricata_group(g_key, recs)
            if ev:
                unmatched_events.append(ev)

        self.unmatched_emitted_count = len(unmatched_events)
        events.extend(unmatched_events)

        # Correlation statistics
        self._last_matched_suricata_ids = set(matched_suricata_recs)
        self.matched_suricata_count = len(matched_suricata_recs)
        self.unmatched_suricata_count = len(suricata_records) - self.matched_suricata_count
        if len(suricata_records) > 0:
            self.suricata_association_rate_pct = round(
                (self.matched_suricata_count / len(suricata_records)) * 100, 2
            )
        else:
            self.suricata_association_rate_pct = 100.0

        if output_jsonl:
            import os
            os.makedirs(os.path.dirname(output_jsonl), exist_ok=True)
            with open(output_jsonl, "w", encoding="utf-8") as f:
                for ev in events:
                    f.write(ev.model_dump_json() + "\n")

        return events

    def normalize_unmatched_suricata_group(
        self,
        group_key: str,
        records: List[Dict[str, Any]],
        pipeline_mode: str = "pcap_replay",
    ) -> Optional[StandardizedNetworkEventV1]:
        """
        Normalizes a cluster of unmatched Suricata security alerts on the same flow
        into a standalone StandardizedNetworkEventV1 without fabricating flow kinematics.
        """
        from datetime import datetime, timezone
        from src.layer1_telemetry.contracts.canonical_flow import (
            EnvelopeMetadata,
            CorrelationContext,
            NormalizedFlow,
            MLFeatures,
        )

        if not records:
            return None

        # Extract alerts and deduplicate within group
        flow_alerts: List[SuricataInvestigationContext] = []
        seen_alert_sigs: set = set()

        for r in records:
            if r.get("event_type") == "alert":
                alert_ctx = SuricataEveParser.extract_alert_context(r)
                if alert_ctx:
                    sig_tuple = (
                        alert_ctx.signature_id,
                        alert_ctx.signature,
                        alert_ctx.severity,
                        alert_ctx.action,
                        str(r.get("timestamp", "")),
                    )
                    if sig_tuple not in seen_alert_sigs:
                        seen_alert_sigs.add(sig_tuple)
                        flow_alerts.append(alert_ctx)

        if not flow_alerts:
            return None

        first_rec = records[0]

        # Timestamp normalization
        raw_ts = first_rec.get("timestamp")
        if raw_ts:
            try:
                dt = datetime.fromisoformat(str(raw_ts).replace("Z", "+00:00"))
                event_ts = dt.astimezone(timezone.utc).isoformat()
            except Exception:
                event_ts = datetime.now(timezone.utc).isoformat()
        else:
            event_ts = datetime.now(timezone.utc).isoformat()

        # 5-tuple
        src_ip = str(first_rec.get("src_ip", "0.0.0.0"))
        dest_ip = str(first_rec.get("dest_ip", "0.0.0.0"))
        try:
            src_port = int(first_rec.get("src_port", 0))
        except (ValueError, TypeError):
            src_port = 0
        try:
            dest_port = int(first_rec.get("dest_port", 0))
        except (ValueError, TypeError):
            dest_port = 0

        proto = str(first_rec.get("proto", "unknown")).lower()

        # Community ID
        comm_id = first_rec.get("_resolved_community_id") or first_rec.get("community_id")
        if not comm_id:
            try:
                comm_id = compute_community_id_v1(src_ip, dest_ip, src_port, dest_port, proto)
            except Exception:
                comm_id = "none"

        # Direction classification
        net_dir = classify_direction(src_ip, dest_ip)

        # Service categorization
        service_str = f"port_{dest_port}" if dest_port > 0 else "none"

        # Envelope
        envelope = EnvelopeMetadata(
            schema_version="1.0.0",
            feature_set_version="3.0.0",
            event_timestamp=event_ts,
            pipeline_mode=pipeline_mode,
            sensors_contributing=["suricata"],
            telemetry_types=["alert"],
        )

        # Correlation Context
        corr_ctx = CorrelationContext(
            community_id=comm_id,
            zeek_uid="none",
            src_ip=src_ip,
            src_port=src_port,
            dst_ip=dest_ip,
            dst_port=dest_port,
            network_direction=net_dir,
            raw_ref=f"eve.json:unmatched_alert_{first_rec.get('flow_id', group_key)}",
            suricata_alerts=flow_alerts,
            correlation_status="UNMATCHED",
            association_reason="suricata_standalone_unmatched",
        )

        # Normalized Flow - flow_telemetry_available=False, conn_state="none"
        norm_flow = NormalizedFlow(
            protocol_type=proto,
            service=service_str,
            conn_state="none",
            duration=0.0,
            src_bytes=0,
            dst_bytes=0,
            src_pkts=0,
            dst_pkts=0,
            missed_bytes=0,
            tcp_history="",
            flow_telemetry_available=False,
        )

        # ML Features
        cat_features: Dict[str, str] = {
            "protocol_type": proto,
            "service": "none",
            "conn_state": "not_observed",
            "dst_port_class": classify_port(dest_port),
            "dns_qtype": "none",
            "dns_rcode": "none",
            "http_method": "none",
            "http_status_category": "none",
            "http_user_agent_category": "none",
            "ssl_version": "none",
            "ssl_cipher": "none",
            "ssl_validation_status": "none",
        }

        # Baseline numerical features (all 0.0 for missing flow kinematics)
        num_features: Dict[str, float] = {
            "duration": 0.0,
            "src_bytes": 0.0,
            "dst_bytes": 0.0,
            "total_bytes": 0.0,
            "src_pkts": 0.0,
            "dst_pkts": 0.0,
            "bytes_asymmetry_ratio": 0.0,
            "pkts_asymmetry_ratio": 0.0,
            "bytes_per_sec": 0.0,
            "pkts_per_sec": 0.0,
            "land": 0.0,
            "missed_bytes": 0.0,
            "count_2s": 0.0,
            "srv_count_2s": 0.0,
            "serror_rate_2s": 0.0,
            "rerror_rate_2s": 0.0,
            "same_srv_rate_2s": 0.0,
            "diff_srv_rate_2s": 0.0,
        }
        num_features.update(DEFAULT_DNS_NUMERICAL)
        num_features.update(DEFAULT_HTTP_NUMERICAL)
        num_features.update(DEFAULT_SSL_NUMERICAL)

        # Suricata aggregate features computed strictly from alerts
        suricata_features = SuricataEveParser.compute_aggregate_features(flow_alerts)
        num_features.update(suricata_features)

        ml_feats = MLFeatures(
            categorical=cat_features,
            numerical=num_features,
        )

        return StandardizedNetworkEventV1(
            envelope=envelope,
            correlation_context=corr_ctx,
            normalized_flow=norm_flow,
            ml_features=ml_feats,
        )
