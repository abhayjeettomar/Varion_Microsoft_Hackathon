#!/usr/bin/env bash
# ==============================================================================
# Varion Layer 1: Automated Ubuntu WSL2 + Zeek + Python Setup Script
# ==============================================================================
set -euo pipefail

echo "[1/5] Updating Ubuntu package index..."
sudo apt update && sudo apt upgrade -y

echo "[2/5] Installing prerequisite tools & Python environment..."
sudo apt install -y curl gnupg2 ca-certificates lsb-release python3 python3-pip python3-venv jq tree

echo "[3/5] Adding Official Zeek OpenSUSE Repository..."
UBUNTU_VER=$(lsb_release -rs)
echo "deb http://download.opensuse.org/repositories/security:/zeek/xUbuntu_${UBUNTU_VER}/ /" | sudo tee /etc/apt/sources.list.d/security:zeek.list
curl -fsSL "https://download.opensuse.org/repositories/security:zeek/xUbuntu_${UBUNTU_VER}/Release.key" | gpg --dearmor | sudo tee /etc/apt/trusted.gpg.d/security_zeek.gpg > /dev/null

echo "[4/5] Installing Zeek LTS..."
sudo apt update
sudo apt install -y zeek-lts

if ! grep -q "/opt/zeek/bin" ~/.bashrc; then
    echo 'export PATH="/opt/zeek/bin:$PATH"' >> ~/.bashrc
fi
export PATH="/opt/zeek/bin:$PATH"

echo "[5/5] Verifying installations & running Zeek against data/pcaps/sample.pcap..."
echo "  -> Ubuntu: $(lsb_release -ds)"
echo "  -> Kernel: $(uname -r)"
echo "  -> Zeek:   $(zeek --version)"
echo "  -> Python: $(python3 --version)"

if [ -f "data/pcaps/sample.pcap" ]; then
    mkdir -p data/raw/zeek
    zeek -C -r data/pcaps/sample.pcap LogAscii::use_json=T Log::default_logdir=data/raw/zeek
    echo "[+] Successfully generated data/raw/zeek/conn.log in JSON format:"
    head -n 5 data/raw/zeek/conn.log
fi
