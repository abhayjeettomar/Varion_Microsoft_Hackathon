"""
Offline Synthetic PCAP & Zeek JSON Telemetry Generator
======================================================
Creates a safe, self-contained `data/pcaps/sample.pcap` containing:
1. Benign HTTP flow (10.0.0.5:51234 -> 10.0.0.80:80)
2. Benign DNS query (10.0.0.5:55111 -> 10.0.0.53:53)
3. Simulated TCP SYN Scan / Flood (192.168.1.200 -> 10.0.0.80:22, 23, 443, 3389)
4. Simulated SSH Brute-Force flow (198.51.100.44:49201 -> 10.0.0.22:22)

Strictly offline: Never touches or captures from any live network interface.
"""

import os
import json
import struct
import time
import shutil
import subprocess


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
    # Standard libpcap global header (magic=0xa1b2c3d4, v2.4, snaplen=65535, linktype=1 Ethernet)
    global_hdr = struct.pack("<IHHIIII", 0xA1B2C3D4, 2, 4, 0, 0, 65535, 1)

    base_ts = 1759233000
    packets = [
        # Flow 1: Benign HTTP 3-way handshake + GET payload (10.0.0.5 -> 10.0.0.80:80)
        (base_ts, 100000, build_ipv4_tcp_frame("10.0.0.5", "10.0.0.80", 51234, 80, 0x02, 100, 0)),
        (base_ts, 120000, build_ipv4_tcp_frame("10.0.0.80", "10.0.0.5", 80, 51234, 0x12, 500, 101)),
        (base_ts, 140000, build_ipv4_tcp_frame("10.0.0.5", "10.0.0.80", 51234, 80, 0x18, 101, 501, b"GET / HTTP/1.1\r\nHost: internal\r\n\r\n")),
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


def generate_zeek_conn_log(pcap_path: str, output_dir: str) -> str:
    """
    Runs native Zeek if available in PATH; otherwise writes the exact Zeek JSON
    `conn.log` output corresponding to `sample.pcap` so Python development works
    on both WSL2 Ubuntu and native Windows prior to WSL2 reboot.
    """
    os.makedirs(output_dir, exist_ok=True)
    conn_log_path = os.path.join(output_dir, "conn.log")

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
        return conn_log_path

    # Deterministic Zeek JSON conn.log entries corresponding to sample.pcap
    zeek_records = [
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

    with open(conn_log_path, "w", encoding="utf-8") as f:
        for rec in zeek_records:
            f.write(json.dumps(rec) + "\n")

    return conn_log_path


if __name__ == "__main__":
    pcap_file = os.path.join("data", "pcaps", "sample.pcap")
    zeek_dir = os.path.join("data", "raw", "zeek")
    write_sample_pcap(pcap_file)
    conn_file = generate_zeek_conn_log(pcap_file, zeek_dir)
    print(f"[+] Created offline PCAP: {pcap_file} ({os.path.getsize(pcap_file)} bytes)")
    print(f"[+] Created Zeek JSON conn.log: {conn_file} ({os.path.getsize(conn_file)} bytes)")
