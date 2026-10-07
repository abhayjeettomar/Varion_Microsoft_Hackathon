"""
Hardware and Environment Probing Script (Phase 0)
Gathers OS, CPU, RAM, GPU, VRAM, disk, and library info and saves to reports/env_probe.json
"""

import json
import os
import platform
import shutil
import subprocess
import sys
from pathlib import Path

import psutil


def probe_gpu():
    gpu_info = {
        "cuda_available": False,
        "gpu_name": None,
        "total_vram_mb": 0,
        "free_vram_mb": 0,
        "xgboost_cuda_usable": False,
    }
    # Try nvidia-smi
    nvidia_smi = shutil.which("nvidia-smi")
    if nvidia_smi:
        try:
            res = subprocess.run(
                [
                    nvidia_smi,
                    "--query-gpu=name,memory.total,memory.free",
                    "--format=csv,noheader,nounits",
                ],
                capture_output=True,
                text=True,
                check=True,
            )
            lines = res.stdout.strip().split("\n")
            if lines and lines[0]:
                parts = [p.strip() for p in lines[0].split(",")]
                if len(parts) >= 3:
                    gpu_info["gpu_name"] = parts[0]
                    gpu_info["total_vram_mb"] = float(parts[1])
                    gpu_info["free_vram_mb"] = float(parts[2])
                    gpu_info["cuda_available"] = True
        except Exception as e:
            gpu_info["error_smi"] = str(e)

    # Test XGBoost GPU support directly
    try:
        import xgboost as xgb

        # Simple test
        dmat = xgb.DMatrix([[1.0, 2.0]], label=[0])
        param = {"tree_method": "hist", "device": "cuda", "max_depth": 1}
        bst = xgb.train(param, dmat, num_boost_round=1)
        gpu_info["xgboost_cuda_usable"] = True
    except Exception as e:
        gpu_info["xgboost_cuda_usable"] = False
        gpu_info["xgboost_gpu_error"] = str(e)

    return gpu_info


def probe_environment():
    mem = psutil.virtual_memory()
    disk = psutil.disk_usage(os.getcwd())

    gpu_info = probe_gpu()

    env_report = {
        "os": {
            "platform": platform.platform(),
            "system": platform.system(),
            "release": platform.release(),
            "architecture": platform.architecture()[0],
        },
        "python": {
            "version": sys.version,
            "executable": sys.executable,
        },
        "cpu": {
            "physical_cores": psutil.cpu_count(logical=False),
            "logical_cores": psutil.cpu_count(logical=True),
        },
        "ram": {
            "total_gb": round(mem.total / (1024**3), 2),
            "available_gb": round(mem.available / (1024**3), 2),
            "percent_used": mem.percent,
        },
        "disk": {
            "free_gb": round(disk.free / (1024**3), 2),
            "total_gb": round(disk.total / (1024**3), 2),
        },
        "gpu": gpu_info,
        "recommended_profile": "dev" if gpu_info["cuda_available"] else "smoke",
        "recommended_sampling": {
            "keep_all_attacks": True,
            "max_benign_rows": 250000 if mem.total / (1024**3) <= 16 else 1000000,
        },
    }

    out_path = Path("ml/reports/env_probe.json")
    out_path.parent.mkdir(parents=True, exist_ok=True)
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(env_report, f, indent=2)

    print(json.dumps(env_report, indent=2))
    return env_report


if __name__ == "__main__":
    probe_environment()
