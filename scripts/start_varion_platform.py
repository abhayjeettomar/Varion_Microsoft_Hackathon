"""
Team VARION — Full Platform Orchestrator (Microsoft Hackathon)
==============================================================
Launches and coordinates all 3 system layers:
- Layer 1: Telemetry Pipeline (PCAP replay & Community ID fusion)
- Layer 2: ML Detection Microservice (XGBoost, Isolation Forest, SHAP on port 8001)
- Layer 3: SOC Platform & Cyber Command Dashboard (FastAPI & React on port 8000)

Usage:
    python scripts/start_varion_platform.py
    python scripts/start_varion_platform.py --replay-sample
"""

import argparse
import os
import subprocess
import sys
import time
import urllib.request
import webbrowser
from pathlib import Path

# Ensure workspace root and soc-dashboard/backend are on sys.path
REPO_ROOT = Path(__file__).resolve().parents[1]
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

SOC_BACKEND = REPO_ROOT / "soc-dashboard" / "backend"
if str(SOC_BACKEND) not in sys.path:
    sys.path.insert(0, str(SOC_BACKEND))



def check_service(url: str, timeout: float = 1.0) -> bool:
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "VARION-Orchestrator/1.0"})
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return resp.status == 200
    except Exception:
        return False


def main():
    parser = argparse.ArgumentParser(description="Start Team VARION Full Platform")
    parser.add_argument("--replay-sample", action="store_true", default=True, help="Replay sample PCAP on startup")
    parser.add_argument("--open-browser", action="store_true", default=False, help="Automatically open SOC console in browser")
    args = parser.parse_args()

    print("=" * 80)
    print("           TEAM VARION — FULL NIDS PLATFORM ORCHESTRATOR")
    print("                     Microsoft Hackathon (ID 422)")
    print("=" * 80)

    # 1. Check Layer 2 ML Engine
    print("\n[1/3] Verifying Layer 2 ML Detection Microservice (Port 8001)...")
    l2_healthy = check_service("http://127.0.0.1:8001/v1/health")
    if l2_healthy:
        print("      [+] Layer 2 ML Detection Microservice is RUNNING on http://127.0.0.1:8001")
    else:
        print("      [*] Starting Layer 2 ML Detection Microservice on http://127.0.0.1:8001...")
        # Start ML service
        subprocess.Popen(
            [sys.executable, "-m", "varion_ml.cli", "serve", "--host", "127.0.0.1", "--port", "8001"],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        for _ in range(15):
            time.sleep(1)
            if check_service("http://127.0.0.1:8001/v1/health"):
                print("      [+] Layer 2 ML Detection Microservice is ONLINE!")
                break
        else:
            print("      [*] Warning: Layer 2 startup timed out. Continuing in fallback mode.")

    # 2. Check Layer 3 SOC Backend
    print("\n[2/3] Verifying Layer 3 SOC Backend & Dashboard (Port 8000)...")
    soc_healthy = check_service("http://127.0.0.1:8000/health")
    if soc_healthy:
        print("      [+] Layer 3 SOC Platform is RUNNING on http://127.0.0.1:8000")
    else:
        print("      [*] Starting Layer 3 SOC Backend on http://127.0.0.1:8000...")
        env = os.environ.copy()
        env["LAYER2_API_URL"] = "http://127.0.0.1:8001"
        backend_dir = Path("soc-dashboard/backend").resolve()
        subprocess.Popen(
            [sys.executable, "-m", "uvicorn", "app:app", "--host", "127.0.0.1", "--port", "8000"],
            cwd=str(backend_dir),
            env=env,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        for _ in range(15):
            time.sleep(1)
            if check_service("http://127.0.0.1:8000/health"):
                print("      [+] Layer 3 SOC Platform is ONLINE!")
                break
        else:
            print("      [*] Warning: Layer 3 startup timed out.")

    # 3. Replay Sample Telemetry if requested
    if args.replay_sample:
        print("\n[3/3] Replaying Sample PCAP Telemetry (Layer 1 -> Layer 2 -> Layer 3)...")
        from src.integration.pipeline import EndToEndPipeline
        pipeline = EndToEndPipeline()
        pcap_path = "data/pcaps/sample.pcap"
        if os.path.exists(pcap_path):
            results = pipeline.process_pcap(pcap_path=pcap_path, output_jsonl="data/detected/detected_events.jsonl")
            report = pipeline.forward_results_to_soc(results, soc_api_url="http://127.0.0.1:8000")
            print(f"      [+] Processed {len(results)} network flows.")
            print(f"      [+] Streamed {report['total_ingested']} security alerts into SOC database.")
        else:
            print(f"      [*] Sample PCAP {pcap_path} not found. Skipping auto-replay.")

    print("\n" + "=" * 80)
    print("                     PLATFORM ACCESS INFORMATION")
    print("=" * 80)
    print("  * Cyber Command SOC Console : http://127.0.0.1:8000/dashboard/")
    print("  * SOC REST API Swagger UI   : http://127.0.0.1:8000/docs")
    print("  * ML Inference Engine API   : http://127.0.0.1:8001/docs")
    print("  * System Health Endpoint    : http://127.0.0.1:8000/api/v1/system/health")
    print("=" * 80)


    if args.open_browser:
        webbrowser.open("http://127.0.0.1:8000/dashboard/")


if __name__ == "__main__":
    main()
