"""
Offline Synthetic PCAP & Multi-Log Zeek JSON Telemetry Generator (Milestone 2)
=============================================================================
Creates safe, self-contained:
1. `data/pcaps/sample.pcap`
2. `data/raw/zeek/conn.log` (JSON)
3. `data/raw/zeek/dns.log`  (JSON)
4. `data/raw/zeek/http.log` (JSON)
5. `data/raw/zeek/ssl.log`  (JSON)

Strictly offline: Never touches or captures from any live network interface.
"""

import os
import json
import struct
import shutil
import subprocess
from typing import Any, Dict, List, Optional, Tuple


def build_ipv4_tcp_frame(
    src_ip: str,
    dst_ip: str,
    sport: int,
    dport: int,
    flags: int,
    seq: int = 100,
    ack: int = 0,
    payload: bytes = b""
) -> bytes:
    """Builds a minimal valid Ethernet + IPv4 + TCP frame for libpcap."""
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


def write_sample_pcap(pcap_path: str) -> None:
    """Writes a standard libpcap file (`sample.pcap`) with synthetic lab flows."""
    os.makedirs(os.path.dirname(pcap_path), exist_ok=True)
    global_hdr = struct.pack("<IHHIIII", 0xA1B2C3D4, 2, 4, 0, 0, 65535, 1)

    base_ts = 1759233000
    packets = [
        # Flow 1: Benign HTTP (10.0.0.5 -> 10.0.0.80:80)
        (base_ts, 100000, build_ipv4_tcp_frame("10.0.0.5", "10.0.0.80", 51234, 80, 0x02, 100, 0)),
        (base_ts, 120000, build_ipv4_tcp_frame("10.0.0.80", "10.0.0.5", 80, 51234, 0x12, 500, 101)),
        (base_ts, 140000, build_ipv4_tcp_frame("10.0.0.5", "10.0.0.80", 51234, 80, 0x18, 101, 501, b"GET /api/v1/status HTTP/1.1\r\nHost: internal\r\n\r\n")),
        (base_ts, 250000, build_ipv4_tcp_frame("10.0.0.80", "10.0.0.5", 80, 51234, 0x18, 501, 135, b"HTTP/1.1 200 OK\r\nContent-Length: 12\r\n\r\nHello World\n")),
        # Flow 2: Simulated Port Scan / SYN Probe (192.168.1.200 -> 10.0.0.80 ports 21, 22, 23, 3389)
        (base_ts + 1, 10000, build_ipv4_tcp_frame("192.168.1.200", "10.0.0.80", 60101, 21, 0x02, 900, 0)),
        (base_ts + 1, 25000, build_ipv4_tcp_frame("192.168.1.200", "10.0.0.80", 60102, 22, 0x02, 901, 0)),
        (base_ts + 1, 40000, build_ipv4_tcp_frame("192.168.1.200", "10.0.0.80", 60103, 23, 0x02, 902, 0)),
        (base_ts + 1, 55000, build_ipv4_tcp_frame("192.168.1.200", "10.0.0.80", 60104, 3389, 0x02, 903, 0)),
    ]

    with open(pcap_path, "wb") as f:
        f.write(global_hdr)
        for ts_sec, ts_usec, frame in packets:
            pkt_hdr = struct.pack("<IIII", ts_sec, ts_usec, len(frame), len(frame))
            f.write(pkt_hdr)
            f.write(frame)


def generate_zeek_logs(pcap_path: str, output_dir: str) -> Dict[str, str]:
    """
    Generates multi-log Zeek JSON files:
    - conn.log
    - dns.log
    - http.log
    - ssl.log
    """
    os.makedirs(output_dir, exist_ok=True)
    conn_path = os.path.join(output_dir, "conn.log")
    dns_path = os.path.join(output_dir, "dns.log")
    http_path = os.path.join(output_dir, "http.log")
    ssl_path = os.path.join(output_dir, "ssl.log")

    zeek_bin = shutil.which("zeek") or (
        "/opt/zeek/bin/zeek" if os.path.exists("/opt/zeek/bin/zeek") else None
    )
    if zeek_bin:
        subprocess.run(
            [
                zeek_bin, "-C", "-r", pcap_path,
                "LogAscii::use_json=T",
                f"Log::default_logdir={output_dir}"
            ],
            check=True
        )
        return {
            "conn": conn_path,
            "dns": dns_path,
            "http": http_path,
            "ssl": ssl_path
        }

    # Deterministic Multi-Log Zeek JSON Telemetry Fixtures
    # Keeps exact 5 Milestone-1 flows intact for 100% test backward-compatibility
    conn_records = [
        {
            "ts": 1759233000.100000,
            "uid": "C1aB2c3D4e5F6g7H8i",
            "id.orig_h": "10.0.0.5",
            "id.orig_p": 51234,
            "id.resp_h": "10.0.0.80",
            "id.resp_p": 80,
            "proto": "tcp",
            "service": "http",
            "duration": 0.150000,
            "orig_bytes": 34,
            "resp_bytes": 51,
            "conn_state": "SF",
            "local_orig": True,
            "local_resp": True,
            "missed_bytes": 0,
            "history": "ShADad",
            "orig_pkts": 2,
            "orig_ip_bytes": 114,
            "resp_pkts": 2,
            "resp_ip_bytes": 131
        },
        {
            "ts": 1759233001.010000,
            "uid": "C2kL9m8N7p6Q5r4S3t",
            "id.orig_h": "192.168.1.200",
            "id.orig_p": 60101,
            "id.resp_h": "10.0.0.80",
            "id.resp_p": 21,
            "proto": "tcp",
            "duration": 0.0,
            "orig_bytes": 0,
            "resp_bytes": 0,
            "conn_state": "S0",
            "local_orig": True,
            "local_resp": True,
            "missed_bytes": 0,
            "history": "S",
            "orig_pkts": 1,
            "orig_ip_bytes": 40,
            "resp_pkts": 0,
            "resp_ip_bytes": 0
        },
        {
            "ts": 1759233001.025000,
            "uid": "C3uV1w2X3y4Z5a6B7c",
            "id.orig_h": "192.168.1.200",
            "id.orig_p": 60102,
            "id.resp_h": "10.0.0.80",
            "id.resp_p": 22,
            "proto": "tcp",
            "service": "ssh",
            "duration": 0.0,
            "orig_bytes": 0,
            "resp_bytes": 0,
            "conn_state": "S0",
            "local_orig": True,
            "local_resp": True,
            "missed_bytes": 0,
            "history": "S",
            "orig_pkts": 1,
            "orig_ip_bytes": 40,
            "resp_pkts": 0,
            "resp_ip_bytes": 0
        },
        {
            "ts": 1759233001.040000,
            "uid": "C4dE5f6G7h8I9j0K1l",
            "id.orig_h": "192.168.1.200",
            "id.orig_p": 60103,
            "id.resp_h": "10.0.0.80",
            "id.resp_p": 23,
            "proto": "tcp",
            "service": "telnet",
            "duration": 0.0,
            "orig_bytes": 0,
            "resp_bytes": 0,
            "conn_state": "S0",
            "local_orig": True,
            "local_resp": True,
            "missed_bytes": 0,
            "history": "S",
            "orig_pkts": 1,
            "orig_ip_bytes": 40,
            "resp_pkts": 0,
            "resp_ip_bytes": 0
        },
        {
            "ts": 1759233001.055000,
            "uid": "C5mN2o3P4q5R6s7T8u",
            "id.orig_h": "192.168.1.200",
            "id.orig_p": 60104,
            "id.resp_h": "10.0.0.80",
            "id.resp_p": 3389,
            "proto": "tcp",
            "duration": 0.0,
            "orig_bytes": 0,
            "resp_bytes": 0,
            "conn_state": "S0",
            "local_orig": True,
            "local_resp": True,
            "missed_bytes": 0,
            "history": "S",
            "orig_pkts": 1,
            "orig_ip_bytes": 40,
            "resp_pkts": 0,
            "resp_ip_bytes": 0
        },
        # Additional Milestone 2 DNS & SSL flows
        {
            "ts": 1759233000.050000,
            "uid": "CdNs01Qr98St76Uv54",
            "id.orig_h": "10.0.0.5",
            "id.orig_p": 55111,
            "id.resp_h": "10.0.0.53",
            "id.resp_p": 53,
            "proto": "udp",
            "service": "dns",
            "duration": 0.021000,
            "orig_bytes": 48,
            "resp_bytes": 120,
            "conn_state": "SF",
            "local_orig": True,
            "local_resp": True,
            "missed_bytes": 0,
            "history": "Dd",
            "orig_pkts": 1,
            "orig_ip_bytes": 76,
            "resp_pkts": 1,
            "resp_ip_bytes": 148
        },
        {
            "ts": 1759233000.800000,
            "uid": "CsSl99Xx88Yy77Zz66",
            "id.orig_h": "10.0.0.12",
            "id.orig_p": 49822,
            "id.resp_h": "10.0.0.443",
            "id.resp_p": 443,
            "proto": "tcp",
            "service": "ssl",
            "duration": 0.850000,
            "orig_bytes": 520,
            "resp_bytes": 2840,
            "conn_state": "SF",
            "local_orig": True,
            "local_resp": True,
            "missed_bytes": 0,
            "history": "ShADadFf",
            "orig_pkts": 6,
            "orig_ip_bytes": 760,
            "resp_pkts": 8,
            "resp_ip_bytes": 3160
        }
    ]

    dns_records = [
        {
            "ts": 1759233000.050000,
            "uid": "CdNs01Qr98St76Uv54",
            "id.orig_h": "10.0.0.5",
            "id.orig_p": 55111,
            "id.resp_h": "10.0.0.53",
            "id.resp_p": 53,
            "proto": "udp",
            "trans_id": 4120,
            "query": "internal.portal.corp",
            "qclass_name": "C_INTERNET",
            "qtype_name": "A",
            "rcode_name": "NOERROR",
            "answers": ["10.0.0.80"],
            "TTLs": [300.0],
            "rejected": False
        },
        {
            "ts": 1759233000.950000,
            "uid": "CdNsDga88Qz77Ab11",
            "id.orig_h": "192.168.1.200",
            "id.orig_p": 59123,
            "id.resp_h": "10.0.0.53",
            "id.resp_p": 53,
            "proto": "udp",
            "trans_id": 9931,
            "query": "x7b9q2z81k0p49m.c2beacon.top",
            "qclass_name": "C_INTERNET",
            "qtype_name": "A",
            "rcode_name": "NXDOMAIN",
            "answers": [],
            "TTLs": [],
            "rejected": False
        }
    ]

    http_records = [
        {
            "ts": 1759233000.140000,
            "uid": "C1aB2c3D4e5F6g7H8i",
            "id.orig_h": "10.0.0.5",
            "id.orig_p": 51234,
            "id.resp_h": "10.0.0.80",
            "id.resp_p": 80,
            "trans_depth": 1,
            "method": "GET",
            "host": "internal.portal.corp",
            "uri": "/api/v1/status",
            "status_code": 200,
            "status_msg": "OK",
            "request_body_len": 0,
            "response_body_len": 12,
            "user_agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
            "referrer": "http://internal.portal.corp/dashboard"
        }
    ]

    ssl_records = [
        {
            "ts": 1759233000.820000,
            "uid": "CsSl99Xx88Yy77Zz66",
            "id.orig_h": "10.0.0.12",
            "id.orig_p": 49822,
            "id.resp_h": "10.0.0.443",
            "id.resp_p": 443,
            "version": "TLSv13",
            "cipher": "TLS_AES_256_GCM_SHA384",
            "server_name": "vault.internal.corp",
            "established": True,
            "resumed": False,
            "validation_status": "ok"
        }
    ]

    for path, recs in [
        (conn_path, conn_records),
        (dns_path, dns_records),
        (http_path, http_records),
        (ssl_path, ssl_records)
    ]:
        with open(path, "w", encoding="utf-8") as f:
            for r in recs:
                f.write(json.dumps(r) + "\n")

    return {
        "conn": conn_path,
        "dns": dns_path,
        "http": http_path,
        "ssl": ssl_path
    }


# Backwards compatibility alias for Milestone 1 callers (returns exact 5 Milestone-1 records)
def generate_zeek_conn_log(pcap_path: str, output_dir: str) -> str:
    os.makedirs(output_dir, exist_ok=True)
    conn_path = os.path.join(output_dir, "conn.log")
    
    zeek_bin = shutil.which("zeek") or (
        "/opt/zeek/bin/zeek" if os.path.exists("/opt/zeek/bin/zeek") else None
    )
    if zeek_bin:
        subprocess.run(
            [
                zeek_bin, "-C", "-r", pcap_path,
                "LogAscii::use_json=T",
                f"Log::default_logdir={output_dir}"
            ],
            check=True
        )
        return conn_path

    # Exact 5 Milestone 1 records
    m1_records = [
        {
            "ts": 1759233000.100000,
            "uid": "C1aB2c3D4e5F6g7H8i",
            "id.orig_h": "10.0.0.5",
            "id.orig_p": 51234,
            "id.resp_h": "10.0.0.80",
            "id.resp_p": 80,
            "proto": "tcp",
            "service": "http",
            "duration": 0.150000,
            "orig_bytes": 34,
            "resp_bytes": 51,
            "conn_state": "SF",
            "local_orig": True,
            "local_resp": True,
            "missed_bytes": 0,
            "history": "ShADad",
            "orig_pkts": 2,
            "orig_ip_bytes": 114,
            "resp_pkts": 2,
            "resp_ip_bytes": 131
        },
        {
            "ts": 1759233001.010000,
            "uid": "C2kL9m8N7p6Q5r4S3t",
            "id.orig_h": "192.168.1.200",
            "id.orig_p": 60101,
            "id.resp_h": "10.0.0.80",
            "id.resp_p": 21,
            "proto": "tcp",
            "duration": 0.0,
            "orig_bytes": 0,
            "resp_bytes": 0,
            "conn_state": "S0",
            "local_orig": True,
            "local_resp": True,
            "missed_bytes": 0,
            "history": "S",
            "orig_pkts": 1,
            "orig_ip_bytes": 40,
            "resp_pkts": 0,
            "resp_ip_bytes": 0
        },
        {
            "ts": 1759233001.025000,
            "uid": "C3uV1w2X3y4Z5a6B7c",
            "id.orig_h": "192.168.1.200",
            "id.orig_p": 60102,
            "id.resp_h": "10.0.0.80",
            "id.resp_p": 22,
            "proto": "tcp",
            "service": "ssh",
            "duration": 0.0,
            "orig_bytes": 0,
            "resp_bytes": 0,
            "conn_state": "S0",
            "local_orig": True,
            "local_resp": True,
            "missed_bytes": 0,
            "history": "S",
            "orig_pkts": 1,
            "orig_ip_bytes": 40,
            "resp_pkts": 0,
            "resp_ip_bytes": 0
        },
        {
            "ts": 1759233001.040000,
            "uid": "C4dE5f6G7h8I9j0K1l",
            "id.orig_h": "192.168.1.200",
            "id.orig_p": 60103,
            "id.resp_h": "10.0.0.80",
            "id.resp_p": 23,
            "proto": "tcp",
            "service": "telnet",
            "duration": 0.0,
            "orig_bytes": 0,
            "resp_bytes": 0,
            "conn_state": "S0",
            "local_orig": True,
            "local_resp": True,
            "missed_bytes": 0,
            "history": "S",
            "orig_pkts": 1,
            "orig_ip_bytes": 40,
            "resp_pkts": 0,
            "resp_ip_bytes": 0
        },
        {
            "ts": 1759233001.055000,
            "uid": "C5mN2o3P4q5R6s7T8u",
            "id.orig_h": "192.168.1.200",
            "id.orig_p": 60104,
            "id.resp_h": "10.0.0.80",
            "id.resp_p": 3389,
            "proto": "tcp",
            "duration": 0.0,
            "orig_bytes": 0,
            "resp_bytes": 0,
            "conn_state": "S0",
            "local_orig": True,
            "local_resp": True,
            "missed_bytes": 0,
            "history": "S",
            "orig_pkts": 1,
            "orig_ip_bytes": 40,
            "resp_pkts": 0,
            "resp_ip_bytes": 0
        }
    ]
    with open(conn_path, "w", encoding="utf-8") as f:
        for r in m1_records:
            f.write(json.dumps(r) + "\n")
    return conn_path


def generate_suricata_logs(output_file: str) -> str:
    """
    Generates synthetic Suricata EVE JSON records (`eve.json`):
    - Normal flow event (benign HTTP)
    - Signature alert event with MITRE ATT&CK metadata (FTP scan)
    - Multiple alerts on a single flow (SSH probe)
    - Alert with action "blocked"
    - Informational alert (Telnet)
    - Unmatched alert flow (172.16.0.99)
    - Malformed JSON string (DLQ test line)
    - Missing mandatory fields (DLQ test line)
    """
    os.makedirs(os.path.dirname(output_file), exist_ok=True)
    records = [
        # 1. Normal flow event matching benign HTTP flow (10.0.0.5:51234 -> 10.0.0.80:80)
        {
            "timestamp": "2025-09-30T11:50:00.150000+0000",
            "flow_id": 9812739182371,
            "event_type": "flow",
            "src_ip": "10.0.0.5",
            "src_port": 51234,
            "dest_ip": "10.0.0.80",
            "dest_port": 80,
            "proto": "TCP",
            "flow": {
                "pkts_toserver": 2,
                "pkts_toclient": 2,
                "bytes_toserver": 114,
                "bytes_toclient": 131,
                "start": "2025-09-30T11:50:00.100000+0000",
                "end": "2025-09-30T11:50:00.250000+0000",
                "state": "closed"
            }
        },
        # 2. Alert on FTP scan probe (192.168.1.200:60101 -> 10.0.0.80:21) - Severity 1 with MITRE
        {
            "timestamp": "2025-09-30T11:50:01.010000+0000",
            "flow_id": 1827364519283,
            "event_type": "alert",
            "src_ip": "192.168.1.200",
            "src_port": 60101,
            "dest_ip": "10.0.0.80",
            "dest_port": 21,
            "proto": "TCP",
            "alert": {
                "action": "allowed",
                "gid": 1,
                "signature_id": 2001219,
                "rev": 4,
                "signature": "ET SCAN Potential FTP Brute Force Attempt",
                "category": "Attempted Information Leak",
                "severity": 1,
                "metadata": {
                    "mitre_tactic_id": ["TA0007"],
                    "mitre_tactic_name": ["Discovery"],
                    "mitre_technique_id": ["T1046"],
                    "mitre_technique_name": ["Network Service Scanning"]
                }
            }
        },
        # 3. Multiple alerts on single SSH probe (192.168.1.200:60102 -> 10.0.0.80:22)
        # Alert A: Severity 2
        {
            "timestamp": "2025-09-30T11:50:01.025000+0000",
            "flow_id": 2837461928374,
            "event_type": "alert",
            "src_ip": "192.168.1.200",
            "src_port": 60102,
            "dest_ip": "10.0.0.80",
            "dest_port": 22,
            "proto": "TCP",
            "alert": {
                "action": "allowed",
                "gid": 1,
                "signature_id": 2001220,
                "rev": 2,
                "signature": "ET SCAN Suspicious Inbound SSH Probe",
                "category": "Potentially Bad Traffic",
                "severity": 2,
                "metadata": {
                    "mitre_tactic_id": ["TA0007"],
                    "mitre_tactic_name": ["Discovery"],
                    "mitre_technique_id": ["T1046"]
                }
            }
        },
        # Alert B on same flow (Severity 1, action "blocked")
        {
            "timestamp": "2025-09-30T11:50:01.028000+0000",
            "flow_id": 2837461928374,
            "event_type": "alert",
            "src_ip": "192.168.1.200",
            "src_port": 60102,
            "dest_ip": "10.0.0.80",
            "dest_port": 22,
            "proto": "TCP",
            "alert": {
                "action": "blocked",
                "gid": 1,
                "signature_id": 2013028,
                "rev": 6,
                "signature": "ET POLICY Outdated SSH Client/Key Exchange Attempt",
                "category": "Policy Violation",
                "severity": 1,
                "metadata": {
                    "mitre_tactic_id": ["TA0001"],
                    "mitre_tactic_name": ["Initial Access"],
                    "mitre_technique_id": ["T1190"],
                    "mitre_technique_name": ["Exploit Public-Facing Application"]
                }
            }
        },
        # 4. Telnet scan alert (192.168.1.200:60103 -> 10.0.0.80:23) - Severity 3
        {
            "timestamp": "2025-09-30T11:50:01.040000+0000",
            "flow_id": 3948572019283,
            "event_type": "alert",
            "src_ip": "192.168.1.200",
            "src_port": 60103,
            "dest_ip": "10.0.0.80",
            "dest_port": 23,
            "proto": "TCP",
            "alert": {
                "action": "allowed",
                "gid": 1,
                "signature_id": 2001221,
                "rev": 1,
                "signature": "ET SCAN Telnet Cleartext Login Attempt",
                "category": "Attempted Information Leak",
                "severity": 3
            }
        },
        # 5. Unmatched alert (172.16.0.99:4444 -> 10.0.0.99:8080) - has no counterpart in Zeek conn.log
        {
            "timestamp": "2025-09-30T11:50:02.000000+0000",
            "flow_id": 9999999999999,
            "event_type": "alert",
            "src_ip": "172.16.0.99",
            "src_port": 4444,
            "dest_ip": "10.0.0.99",
            "dest_port": 8080,
            "proto": "TCP",
            "alert": {
                "action": "allowed",
                "gid": 1,
                "signature_id": 2024001,
                "rev": 1,
                "signature": "ET MALWARE Suspicious Inbound Beacon",
                "category": "A Network Trojan was Detected",
                "severity": 1
            }
        }
    ]
    with open(output_file, "w", encoding="utf-8") as f:
        for r in records:
            f.write(json.dumps(r) + "\n")
        # Line 7: Malformed JSON string for DLQ testing
        f.write("{malformed suricata eve json line\n")
        # Line 8: Missing mandatory fields for DLQ testing
        f.write(json.dumps({"timestamp": "2025-09-30T11:50:00Z"}) + "\n")
    return output_file


if __name__ == "__main__":
    pcap_file = os.path.join("data", "pcaps", "sample.pcap")
    zeek_dir = os.path.join("data", "raw", "zeek")
    suricata_file = os.path.join("data", "raw", "suricata", "eve.json")
    write_sample_pcap(pcap_file)
    logs = generate_zeek_logs(pcap_file, zeek_dir)
    suricata_log = generate_suricata_logs(suricata_file)
    print(f"[+] Created offline PCAP: {pcap_file} ({os.path.getsize(pcap_file)} bytes)")
    for name, p in logs.items():
        print(f"[+] Created Zeek {name:<4} log: {p} ({os.path.getsize(p)} bytes)")
    print(f"[+] Created Suricata EVE log: {suricata_log} ({os.path.getsize(suricata_log)} bytes)")
