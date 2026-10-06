# ==============================================================================
# Varion Layer 1: Zeek Local Configuration (Offline PCAP & JSON Telemetry)
# ==============================================================================
@load base/protocols/conn
@load base/protocols/dns
@load base/protocols/http
@load base/protocols/ssl
@load base/protocols/ssh
@load policy/protocols/conn/vlan-logging
@load policy/protocols/conn/mac-logging

# Output all Zeek logs in JSON format for Layer 1 Python Parser
redef LogAscii::use_json = T;

# Ignore TCP checksum mismatches in offline synthetic/offloaded PCAPs
redef ignore_checksums = T;
