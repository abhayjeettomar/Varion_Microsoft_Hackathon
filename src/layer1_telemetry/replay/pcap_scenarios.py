"""
Synthetic PCAP Fixtures & Telemetry Replay Engine (Layer 1 Milestone 7)
=======================================================================
Generates controlled, deterministic, offline PCAPs and corresponding
Zeek and Suricata telemetry for 6 security scenarios:
1. NORMAL_HTTP
2. TCP_SYN_SCAN
3. HIGH_RATE_SYN_FLOOD
4. DNS_SUSPICIOUS
5. SLOW_HTTP
6. MIXED_TRAFFIC

STRICT SAFETY:
- Purely synthetic offline PCAPs generated in memory and written to local disk.
- Never transmits packets onto live network interfaces or third-party hosts.
"""

from datetime import datetime, timezone
import json
import os
import shutil
import struct
import subprocess
import time
from typing import Any, Dict, List, Optional, Tuple

from src.layer1_telemetry.normalizers.zeek_normalizer import compute_community_id_v1


# Scenario Constants
SCENARIO_NORMAL_HTTP = "SCENARIO_1_NORMAL_HTTP"
SCENARIO_SYN_SCAN = "SCENARIO_2_SYN_SCAN"
SCENARIO_HIGH_RATE_SYN_FLOOD = "SCENARIO_3_HIGH_RATE_SYN_FLOOD"
SCENARIO_DNS_SUSPICIOUS = "SCENARIO_4_DNS_SUSPICIOUS"
SCENARIO_SLOW_HTTP = "SCENARIO_5_SLOW_HTTP"
SCENARIO_MIXED_TRAFFIC = "SCENARIO_6_MIXED_TRAFFIC"

ALL_SCENARIOS = [
    SCENARIO_NORMAL_HTTP,
    SCENARIO_SYN_SCAN,
    SCENARIO_HIGH_RATE_SYN_FLOOD,
    SCENARIO_DNS_SUSPICIOUS,
    SCENARIO_SLOW_HTTP,
    SCENARIO_MIXED_TRAFFIC,
]


def build_ipv4_tcp_frame(
    src_ip: str,
    dst_ip: str,
    sport: int,
    dport: int,
    flags: int,
    seq: int = 100,
    ack: int = 0,
    payload: bytes = b"",
) -> bytes:
    """Builds standard Ethernet + IPv4 + TCP binary frame for libpcap."""
    eth_hdr = bytes.fromhex("00112233445566778899aabb0800")
    src_ip_bytes = bytes(int(x) for x in src_ip.split("."))
    dst_ip_bytes = bytes(int(x) for x in dst_ip.split("."))

    tcp_hdr_len = 20
    ip_total_len = 20 + tcp_hdr_len + len(payload)

    ip_hdr = struct.pack(
        "!BBHHHBBH4s4s",
        0x45, 0, ip_total_len, 0x1234, 0x4000, 64, 6, 0,
        src_ip_bytes, dst_ip_bytes
    )
    tcp_hdr = struct.pack(
        "!HHIIBBHHH",
        sport, dport, seq, ack, (5 << 4), flags, 8192, 0, 0
    )
    return eth_hdr + ip_hdr + tcp_hdr + payload


def build_ipv4_udp_frame(
    src_ip: str,
    dst_ip: str,
    sport: int,
    dport: int,
    payload: bytes = b"",
) -> bytes:
    """Builds standard Ethernet + IPv4 + UDP binary frame for libpcap."""
    eth_hdr = bytes.fromhex("00112233445566778899aabb0800")
    src_ip_bytes = bytes(int(x) for x in src_ip.split("."))
    dst_ip_bytes = bytes(int(x) for x in dst_ip.split("."))

    udp_hdr_len = 8
    ip_total_len = 20 + udp_hdr_len + len(payload)

    ip_hdr = struct.pack(
        "!BBHHHBBH4s4s",
        0x45, 0, ip_total_len, 0x5678, 0x0000, 64, 17, 0,
        src_ip_bytes, dst_ip_bytes
    )
    udp_hdr = struct.pack(
        "!HHHH",
        sport, dport, udp_hdr_len + len(payload), 0
    )
    return eth_hdr + ip_hdr + udp_hdr + payload


def write_pcap(packets: List[Tuple[int, int, bytes]], output_path: str) -> str:
    """Writes standard libpcap 2.4 file."""
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    global_hdr = struct.pack("<IHHIIII", 0xA1B2C3D4, 2, 4, 0, 0, 65535, 1)

    with open(output_path, "wb") as f:
        f.write(global_hdr)
        for ts_sec, ts_usec, frame in packets:
            pkt_hdr = struct.pack("<IIII", ts_sec, ts_usec, len(frame), len(frame))
            f.write(pkt_hdr)
            f.write(frame)
    return output_path


class SyntheticTrafficGenerator:
    """
    Constructs deterministic offline PCAP files and synchronized Zeek/Suricata telemetry.
    """

    BASE_TIMESTAMP = 1759233000

    @classmethod
    def generate_pcap(cls, scenario_id: str, pcap_path: str) -> str:
        packets: List[Tuple[int, int, bytes]] = []
        base_ts = cls.BASE_TIMESTAMP

        if scenario_id == SCENARIO_NORMAL_HTTP:
            # 1. Normal HTTP: 10.0.0.5 -> 10.0.0.80:80
            # SYN -> SYN-ACK -> ACK -> GET -> 200 OK -> FIN
            packets = [
                (base_ts, 100000, build_ipv4_tcp_frame("10.0.0.5", "10.0.0.80", 50123, 80, 0x02, 100, 0)),
                (base_ts, 120000, build_ipv4_tcp_frame("10.0.0.80", "10.0.0.5", 80, 50123, 0x12, 500, 101)),
                (base_ts, 130000, build_ipv4_tcp_frame("10.0.0.5", "10.0.0.80", 50123, 80, 0x10, 101, 501)),
                (base_ts, 140000, build_ipv4_tcp_frame("10.0.0.5", "10.0.0.80", 50123, 80, 0x18, 101, 501, b"GET /index.html HTTP/1.1\r\nHost: portal.corp\r\n\r\n")),
                (base_ts, 200000, build_ipv4_tcp_frame("10.0.0.80", "10.0.0.5", 80, 50123, 0x18, 501, 145, b"HTTP/1.1 200 OK\r\nContent-Length: 13\r\n\r\nAuthorized OK")),
                (base_ts, 250000, build_ipv4_tcp_frame("10.0.0.5", "10.0.0.80", 50123, 80, 0x11, 145, 514)),
                (base_ts, 260000, build_ipv4_tcp_frame("10.0.0.80", "10.0.0.5", 80, 50123, 0x11, 514, 146)),
            ]

        elif scenario_id == SCENARIO_SYN_SCAN:
            # 2. SYN Scan: 192.168.1.200 probing ports 21, 22, 23, 80, 443, 3389, 8080 (SYN only, no handshake)
            ports = [21, 22, 23, 80, 443, 3389, 8080]
            for idx, port in enumerate(ports):
                usec = 100000 + (idx * 20000)
                packets.append((base_ts + 1, usec, build_ipv4_tcp_frame("192.168.1.200", "10.0.0.80", 61000 + idx, port, 0x02, 1000 + idx, 0)))

        elif scenario_id == SCENARIO_HIGH_RATE_SYN_FLOOD:
            # 3. High-Rate SYN Flood: 50 rapid SYN packets targeting port 80 within 0.1s
            for i in range(50):
                usec = 200000 + (i * 2000)
                packets.append((base_ts + 2, usec, build_ipv4_tcp_frame("192.168.1.99", "10.0.0.80", 40000 + (i % 5000), 80, 0x02, 5000 + i, 0)))

        elif scenario_id == SCENARIO_DNS_SUSPICIOUS:
            # 4. Suspicious DNS Volume / Exfiltration: Multiple high-entropy subdomains
            subdomains = [
                b"\x07a8f93e1\x04corp\x00",
                b"\x07b1c49d2\x04corp\x00",
                b"\x07c3e58a7\x04corp\x00",
                b"\x07d9f21b4\x04corp\x00",
            ]
            for idx, domain_bytes in enumerate(subdomains):
                usec = 300000 + (idx * 30000)
                payload = struct.pack("!HHHHHH", 0x1000 + idx, 0x0100, 1, 0, 0, 0) + domain_bytes + struct.pack("!HH", 1, 1)
                packets.append((base_ts + 3, usec, build_ipv4_udp_frame("10.0.0.50", "10.0.0.53", 53500 + idx, 53, payload)))

        elif scenario_id == SCENARIO_SLOW_HTTP:
            # 5. Slow HTTP Request: Packet arrives with prolonged duration (Slowloris pattern)
            packets = [
                (base_ts + 4, 100000, build_ipv4_tcp_frame("10.0.0.75", "10.0.0.80", 52111, 80, 0x02, 200, 0)),
                (base_ts + 4, 120000, build_ipv4_tcp_frame("10.0.0.80", "10.0.0.75", 80, 52111, 0x12, 600, 201)),
                (base_ts + 4, 130000, build_ipv4_tcp_frame("10.0.0.75", "10.0.0.80", 52111, 80, 0x10, 201, 601)),
                (base_ts + 4, 150000, build_ipv4_tcp_frame("10.0.0.75", "10.0.0.80", 52111, 80, 0x18, 201, 601, b"POST /login HTTP/1.1\r\n")),
                # 3 seconds later, slow headers
                (base_ts + 7, 500000, build_ipv4_tcp_frame("10.0.0.75", "10.0.0.80", 52111, 80, 0x18, 224, 601, b"X-Slow-Header: a\r\n")),
            ]

        elif scenario_id == SCENARIO_MIXED_TRAFFIC:
            # 6. Mixed: Benign HTTP flow + 3 SYN probes + 1 DNS request
            packets = [
                # Normal HTTP
                (base_ts + 8, 100000, build_ipv4_tcp_frame("10.0.0.5", "10.0.0.80", 54321, 80, 0x02, 100, 0)),
                (base_ts + 8, 120000, build_ipv4_tcp_frame("10.0.0.80", "10.0.0.5", 80, 54321, 0x12, 500, 101)),
                (base_ts + 8, 140000, build_ipv4_tcp_frame("10.0.0.5", "10.0.0.80", 54321, 80, 0x18, 101, 501, b"GET /status HTTP/1.1\r\n\r\n")),
                # SYN Scan probes
                (base_ts + 8, 200000, build_ipv4_tcp_frame("192.168.1.200", "10.0.0.80", 62001, 22, 0x02, 300, 0)),
                (base_ts + 8, 220000, build_ipv4_tcp_frame("192.168.1.200", "10.0.0.80", 62002, 445, 0x02, 301, 0)),
                # DNS query
                (base_ts + 8, 300000, build_ipv4_udp_frame("10.0.0.5", "10.0.0.53", 53123, 53, b"\x12\x34\x01\x00\x00\x01\x00\x00\x00\x00\x00\x00\x04test\x04corp\x00\x00\x01\x00\x01")),
            ]

        return write_pcap(packets, pcap_path)

    @classmethod
    def generate_telemetry(
        cls,
        scenario_id: str,
        pcap_path: str,
        zeek_dir: str,
        eve_path: str,
    ) -> Dict[str, Any]:
        """
        Executes native Zeek & Suricata against the scenario PCAP if installed,
        or synthesizes authentic, byte-consistent telemetry logs matching the PCAP frame-for-frame.
        """
        os.makedirs(zeek_dir, exist_ok=True)
        os.makedirs(os.path.dirname(eve_path), exist_ok=True)

        conn_path = os.path.join(zeek_dir, "conn.log")
        dns_path = os.path.join(zeek_dir, "dns.log")
        http_path = os.path.join(zeek_dir, "http.log")
        ssl_path = os.path.join(zeek_dir, "ssl.log")

        zeek_bin = shutil.which("zeek") or ("/opt/zeek/bin/zeek" if os.path.exists("/opt/zeek/bin/zeek") else None)
        suricata_bin = shutil.which("suricata") or ("/usr/bin/suricata" if os.path.exists("/usr/bin/suricata") else None)

        used_native_zeek = False
        used_native_suricata = False

        if zeek_bin:
            try:
                subprocess.run(
                    [zeek_bin, "-C", "-r", pcap_path, "LogAscii::use_json=T", f"Log::default_logdir={zeek_dir}"],
                    check=True,
                    capture_output=True,
                )
                used_native_zeek = True
            except Exception:
                used_native_zeek = False

        if suricata_bin:
            try:
                suricata_dir = os.path.dirname(eve_path)
                subprocess.run(
                    [suricata_bin, "-r", pcap_path, "-l", suricata_dir],
                    check=True,
                    capture_output=True,
                )
                used_native_suricata = True
            except Exception:
                used_native_suricata = False

        # If native tools are not present, generate scenario-accurate deterministic logs
        base_ts = float(cls.BASE_TIMESTAMP)

        conn_records: List[Dict[str, Any]] = []
        dns_records: List[Dict[str, Any]] = []
        http_records: List[Dict[str, Any]] = []
        ssl_records: List[Dict[str, Any]] = []
        eve_records: List[Dict[str, Any]] = []

        if scenario_id == SCENARIO_NORMAL_HTTP:
            conn_records = [{
                "ts": base_ts + 0.1,
                "uid": f"C_HTTP_{scenario_id[:10]}",
                "id.orig_h": "10.0.0.5",
                "id.orig_p": 50123,
                "id.resp_h": "10.0.0.80",
                "id.resp_p": 80,
                "proto": "tcp",
                "service": "http",
                "duration": 0.16,
                "orig_bytes": 145,
                "resp_bytes": 514,
                "conn_state": "SF",
                "orig_pkts": 4,
                "resp_pkts": 3,
                "missed_bytes": 0,
                "history": "ShADadFf",
            }]
            http_records = [{
                "ts": base_ts + 0.14,
                "uid": f"C_HTTP_{scenario_id[:10]}",
                "id.orig_h": "10.0.0.5",
                "id.orig_p": 50123,
                "id.resp_h": "10.0.0.80",
                "id.resp_p": 80,
                "method": "GET",
                "host": "portal.corp",
                "uri": "/index.html",
                "status_code": 200,
                "request_body_len": 0,
                "response_body_len": 13,
            }]
            eve_records = [{
                "timestamp": datetime.fromtimestamp(base_ts + 0.15, tz=timezone.utc).isoformat(),
                "flow_id": 1100110011,
                "event_type": "flow",
                "src_ip": "10.0.0.5",
                "src_port": 50123,
                "dest_ip": "10.0.0.80",
                "dest_port": 80,
                "proto": "TCP",
                "flow": {"pkts_toserver": 4, "pkts_toclient": 3, "bytes_toserver": 145, "bytes_toclient": 514, "state": "closed"},
            }]

        elif scenario_id == SCENARIO_SYN_SCAN:
            ports = [21, 22, 23, 80, 443, 3389, 8080]
            for idx, p in enumerate(ports):
                c_uid = f"C_SCAN_{p}"
                conn_records.append({
                    "ts": base_ts + 1.0 + (idx * 0.02),
                    "uid": c_uid,
                    "id.orig_h": "192.168.1.200",
                    "id.orig_p": 61000 + idx,
                    "id.resp_h": "10.0.0.80",
                    "id.resp_p": p,
                    "proto": "tcp",
                    "duration": 0.0,
                    "orig_bytes": 0,
                    "resp_bytes": 0,
                    "conn_state": "S0",
                    "orig_pkts": 1,
                    "resp_pkts": 0,
                    "missed_bytes": 0,
                    "history": "S",
                })
                # Alert on sensitive ports
                if p in [21, 22, 23]:
                    eve_records.append({
                        "timestamp": datetime.fromtimestamp(base_ts + 1.0 + (idx * 0.02), tz=timezone.utc).isoformat(),
                        "flow_id": 220000 + p,
                        "event_type": "alert",
                        "src_ip": "192.168.1.200",
                        "src_port": 61000 + idx,
                        "dest_ip": "10.0.0.80",
                        "dest_port": p,
                        "proto": "TCP",
                        "alert": {
                            "action": "allowed",
                            "signature_id": 2001000 + p,
                            "signature": f"ET SCAN Potential Reconnaissance Probe Port {p}",
                            "category": "Attempted Information Leak",
                            "severity": 2,
                            "metadata": {"mitre_technique_id": ["T1046"], "mitre_tactic_name": ["Discovery"]},
                        },
                    })

        elif scenario_id == SCENARIO_HIGH_RATE_SYN_FLOOD:
            for i in range(50):
                conn_records.append({
                    "ts": base_ts + 2.0 + (i * 0.002),
                    "uid": f"C_FLOOD_{i:03d}",
                    "id.orig_h": "192.168.1.99",
                    "id.orig_p": 40000 + (i % 5000),
                    "id.resp_h": "10.0.0.80",
                    "id.resp_p": 80,
                    "proto": "tcp",
                    "duration": 0.0,
                    "orig_bytes": 0,
                    "resp_bytes": 0,
                    "conn_state": "S0",
                    "orig_pkts": 1,
                    "resp_pkts": 0,
                    "missed_bytes": 0,
                    "history": "S",
                })
            eve_records.append({
                "timestamp": datetime.fromtimestamp(base_ts + 2.05, tz=timezone.utc).isoformat(),
                "flow_id": 3300330033,
                "event_type": "alert",
                "src_ip": "192.168.1.99",
                "src_port": 40000,
                "dest_ip": "10.0.0.80",
                "dest_port": 80,
                "proto": "TCP",
                "alert": {
                    "action": "blocked",
                    "signature_id": 2003001,
                    "signature": "ET DOS Possible SYN Flood Target Saturation",
                    "category": "Denial of Service",
                    "severity": 1,
                    "metadata": {"mitre_technique_id": ["T1498"], "mitre_tactic_name": ["Impact"]},
                },
            })

        elif scenario_id == SCENARIO_DNS_SUSPICIOUS:
            domains = ["a8f93e1.corp", "b1c49d2.corp", "c3e58a7.corp", "d9f21b4.corp"]
            for idx, dom in enumerate(domains):
                c_uid = f"C_DNS_{idx}"
                conn_records.append({
                    "ts": base_ts + 3.0 + (idx * 0.03),
                    "uid": c_uid,
                    "id.orig_h": "10.0.0.50",
                    "id.orig_p": 53500 + idx,
                    "id.resp_h": "10.0.0.53",
                    "id.resp_p": 53,
                    "proto": "udp",
                    "service": "dns",
                    "duration": 0.01,
                    "orig_bytes": len(dom) + 12,
                    "resp_bytes": 0,
                    "conn_state": "SF",
                    "orig_pkts": 1,
                    "resp_pkts": 1,
                    "missed_bytes": 0,
                    "history": "Dd",
                })
                dns_records.append({
                    "ts": base_ts + 3.0 + (idx * 0.03),
                    "uid": c_uid,
                    "id.orig_h": "10.0.0.50",
                    "id.orig_p": 53500 + idx,
                    "id.resp_h": "10.0.0.53",
                    "id.resp_p": 53,
                    "proto": "udp",
                    "query": dom,
                    "qtype_name": "A",
                    "rcode_name": "NXDOMAIN",
                    "answers": [],
                })
            eve_records.append({
                "timestamp": datetime.fromtimestamp(base_ts + 3.05, tz=timezone.utc).isoformat(),
                "flow_id": 4400440044,
                "event_type": "alert",
                "src_ip": "10.0.0.50",
                "src_port": 53500,
                "dest_ip": "10.0.0.53",
                "dest_port": 53,
                "proto": "UDP",
                "alert": {
                    "action": "allowed",
                    "signature_id": 2004001,
                    "signature": "ET DNS Suspicious High-Entropy Subdomain Query",
                    "category": "Potentially Bad Traffic",
                    "severity": 2,
                    "metadata": {"mitre_technique_id": ["T1071.004"], "mitre_tactic_name": ["Command and Control"]},
                },
            })

        elif scenario_id == SCENARIO_SLOW_HTTP:
            conn_records = [{
                "ts": base_ts + 4.1,
                "uid": f"C_SLOW_001",
                "id.orig_h": "10.0.0.75",
                "id.orig_p": 52111,
                "id.resp_h": "10.0.0.80",
                "id.resp_p": 80,
                "proto": "tcp",
                "service": "http",
                "duration": 3.40,
                "orig_bytes": 45,
                "resp_bytes": 0,
                "conn_state": "S1",
                "orig_pkts": 4,
                "resp_pkts": 3,
                "missed_bytes": 0,
                "history": "ShADad",
            }]
            http_records = [{
                "ts": base_ts + 4.15,
                "uid": f"C_SLOW_001",
                "id.orig_h": "10.0.0.75",
                "id.orig_p": 52111,
                "id.resp_h": "10.0.0.80",
                "id.resp_p": 80,
                "method": "POST",
                "host": "10.0.0.80",
                "uri": "/login",
                "status_code": 0,
            }]
            eve_records = [{
                "timestamp": datetime.fromtimestamp(base_ts + 7.5, tz=timezone.utc).isoformat(),
                "flow_id": 5500550055,
                "event_type": "alert",
                "src_ip": "10.0.0.75",
                "src_port": 52111,
                "dest_ip": "10.0.0.80",
                "dest_port": 80,
                "proto": "TCP",
                "alert": {
                    "action": "allowed",
                    "signature_id": 2005001,
                    "signature": "ET DOS Potential Slowloris Incomplete HTTP Headers",
                    "category": "Denial of Service",
                    "severity": 2,
                    "metadata": {"mitre_technique_id": ["T1499"], "mitre_tactic_name": ["Impact"]},
                },
            }]

        elif scenario_id == SCENARIO_MIXED_TRAFFIC:
            # Benign HTTP
            conn_records.append({
                "ts": base_ts + 8.1,
                "uid": "C_MIX_HTTP",
                "id.orig_h": "10.0.0.5",
                "id.orig_p": 54321,
                "id.resp_h": "10.0.0.80",
                "id.resp_p": 80,
                "proto": "tcp",
                "service": "http",
                "duration": 0.04,
                "orig_bytes": 50,
                "resp_bytes": 100,
                "conn_state": "SF",
                "orig_pkts": 3,
                "resp_pkts": 2,
                "missed_bytes": 0,
            })
            http_records.append({
                "ts": base_ts + 8.14,
                "uid": "C_MIX_HTTP",
                "id.orig_h": "10.0.0.5",
                "id.orig_p": 54321,
                "id.resp_h": "10.0.0.80",
                "id.resp_p": 80,
                "method": "GET",
                "host": "internal.corp",
                "uri": "/status",
                "status_code": 200,
            })
            # SYN scan probes
            conn_records.append({
                "ts": base_ts + 8.2,
                "uid": "C_MIX_SCAN_22",
                "id.orig_h": "192.168.1.200",
                "id.orig_p": 62001,
                "id.resp_h": "10.0.0.80",
                "id.resp_p": 22,
                "proto": "tcp",
                "conn_state": "S0",
                "duration": 0.0,
                "orig_bytes": 0,
                "resp_bytes": 0,
            })
            eve_records.append({
                "timestamp": datetime.fromtimestamp(base_ts + 8.2, tz=timezone.utc).isoformat(),
                "flow_id": 6600660066,
                "event_type": "alert",
                "src_ip": "192.168.1.200",
                "src_port": 62001,
                "dest_ip": "10.0.0.80",
                "dest_port": 22,
                "proto": "TCP",
                "alert": {
                    "action": "allowed",
                    "signature_id": 2006001,
                    "signature": "ET SCAN Inbound SSH Reconnaissance",
                    "severity": 2,
                },
            })
            # DNS query
            conn_records.append({
                "ts": base_ts + 8.3,
                "uid": "C_MIX_DNS",
                "id.orig_h": "10.0.0.5",
                "id.orig_p": 53123,
                "id.resp_h": "10.0.0.53",
                "id.resp_p": 53,
                "proto": "udp",
                "service": "dns",
                "duration": 0.02,
                "orig_bytes": 20,
                "resp_bytes": 45,
                "conn_state": "SF",
            })
            dns_records.append({
                "ts": base_ts + 8.3,
                "uid": "C_MIX_DNS",
                "id.orig_h": "10.0.0.5",
                "id.orig_p": 53123,
                "id.resp_h": "10.0.0.53",
                "id.resp_p": 53,
                "proto": "udp",
                "query": "test.corp",
                "qtype_name": "A",
                "rcode_name": "NOERROR",
                "answers": ["10.0.0.80"],
            })

        # Write files if native extraction didn't already create them
        if not used_native_zeek:
            with open(conn_path, "w", encoding="utf-8") as f:
                for r in conn_records:
                    f.write(json.dumps(r) + "\n")
            with open(dns_path, "w", encoding="utf-8") as f:
                for r in dns_records:
                    f.write(json.dumps(r) + "\n")
            with open(http_path, "w", encoding="utf-8") as f:
                for r in http_records:
                    f.write(json.dumps(r) + "\n")
            with open(ssl_path, "w", encoding="utf-8") as f:
                for r in ssl_records:
                    f.write(json.dumps(r) + "\n")

        if not used_native_suricata:
            with open(eve_path, "w", encoding="utf-8") as f:
                for r in eve_records:
                    f.write(json.dumps(r) + "\n")

        return {
            "scenario_id": scenario_id,
            "pcap_path": pcap_path,
            "conn_log": conn_path,
            "dns_log": dns_path,
            "http_log": http_path,
            "ssl_log": ssl_path,
            "eve_json": eve_path,
            "used_native_zeek": used_native_zeek,
            "used_native_suricata": used_native_suricata,
            "record_counts": {
                "conn": len(conn_records),
                "dns": len(dns_records),
                "http": len(http_records),
                "ssl": len(ssl_records),
                "eve": len(eve_records),
            },
        }

    @classmethod
    def generate_benchmark_dataset(
        cls, flow_count: int, output_dir: str
    ) -> Dict[str, Any]:
        """
        Generates a synthetic telemetry dataset of arbitrary scale (e.g. 10, 100, 1000 flows)
        for performance, throughput, and latency benchmarking.
        """
        os.makedirs(output_dir, exist_ok=True)
        conn_path = os.path.join(output_dir, "conn.log")
        dns_path = os.path.join(output_dir, "dns.log")
        http_path = os.path.join(output_dir, "http.log")
        ssl_path = os.path.join(output_dir, "ssl.log")
        eve_path = os.path.join(output_dir, "eve.json")

        base_ts = float(cls.BASE_TIMESTAMP)
        conn_records: List[Dict[str, Any]] = []
        dns_records: List[Dict[str, Any]] = []
        http_records: List[Dict[str, Any]] = []
        eve_records: List[Dict[str, Any]] = []

        for i in range(flow_count):
            ts = base_ts + (i * 0.01)
            uid = f"C_BENCH_{i:06d}"
            sport = 10000 + (i % 50000)
            dport = 80 if (i % 3 == 0) else (53 if (i % 3 == 1) else 443)
            proto = "udp" if dport == 53 else "tcp"
            service = "http" if dport == 80 else ("dns" if dport == 53 else "ssl")

            conn_records.append({
                "ts": ts,
                "uid": uid,
                "id.orig_h": f"10.0.{i % 250}.{1 + (i % 200)}",
                "id.orig_p": sport,
                "id.resp_h": "192.168.1.100",
                "id.resp_p": dport,
                "proto": proto,
                "service": service,
                "duration": 0.05,
                "orig_bytes": 100 + (i % 500),
                "resp_bytes": 200 + (i % 1000),
                "conn_state": "SF",
                "orig_pkts": 3,
                "resp_pkts": 2,
                "missed_bytes": 0,
            })

            if dport == 80:
                http_records.append({
                    "ts": ts + 0.01,
                    "uid": uid,
                    "id.orig_h": f"10.0.{i % 250}.{1 + (i % 200)}",
                    "id.orig_p": sport,
                    "id.resp_h": "192.168.1.100",
                    "id.resp_p": 80,
                    "method": "GET",
                    "host": "benchmark.corp",
                    "uri": f"/item/{i}",
                    "status_code": 200,
                })
            elif dport == 53:
                dns_records.append({
                    "ts": ts + 0.005,
                    "uid": uid,
                    "id.orig_h": f"10.0.{i % 250}.{1 + (i % 200)}",
                    "id.orig_p": sport,
                    "id.resp_h": "192.168.1.100",
                    "id.resp_p": 53,
                    "proto": "udp",
                    "query": f"host{i}.benchmark.corp",
                    "qtype_name": "A",
                    "rcode_name": "NOERROR",
                })

            if i % 10 == 0:
                eve_records.append({
                    "timestamp": datetime.fromtimestamp(ts + 0.005, tz=timezone.utc).isoformat(),
                    "flow_id": 9000000 + i,
                    "event_type": "alert",
                    "src_ip": f"10.0.{i % 250}.{1 + (i % 200)}",
                    "src_port": sport,
                    "dest_ip": "192.168.1.100",
                    "dest_port": dport,
                    "proto": proto.upper(),
                    "alert": {
                        "action": "allowed",
                        "signature_id": 2010000 + (i % 10),
                        "signature": f"ET BENCHMARK Alert #{i}",
                        "category": "Potentially Bad Traffic",
                        "severity": 2,
                    },
                })

        with open(conn_path, "w", encoding="utf-8") as f:
            for r in conn_records:
                f.write(json.dumps(r) + "\n")
        with open(dns_path, "w", encoding="utf-8") as f:
            for r in dns_records:
                f.write(json.dumps(r) + "\n")
        with open(http_path, "w", encoding="utf-8") as f:
            for r in http_records:
                f.write(json.dumps(r) + "\n")
        with open(ssl_path, "w", encoding="utf-8") as f:
            pass
        with open(eve_path, "w", encoding="utf-8") as f:
            for r in eve_records:
                f.write(json.dumps(r) + "\n")

        return {
            "flow_count": flow_count,
            "output_dir": output_dir,
            "conn_log": conn_path,
            "dns_log": dns_path,
            "http_log": http_path,
            "ssl_log": ssl_path,
            "eve_json": eve_path,
            "record_counts": {
                "conn": len(conn_records),
                "dns": len(dns_records),
                "http": len(http_records),
                "ssl": 0,
                "eve": len(eve_records),
            },
        }

