"""
Data acquisition module for Varion ML Layer.
Supports downloading via kagglehub, Hugging Face, or UQ links, with SHA256 manifest recording.
"""

import hashlib
import json
import re
import shutil
from pathlib import Path
from typing import Any

import requests

from varion_ml.config import load_config
from varion_ml.logging_utils import logger


def calculate_sha256(filepath: Path, chunk_size: int = 1024 * 1024) -> str:
    """Calculate SHA256 hash of a file efficiently in chunks."""
    h = hashlib.sha256()
    with open(filepath, "rb") as f:
        while chunk := f.read(chunk_size):
            h.update(chunk)
    return h.hexdigest()


def update_manifest(
    dataset_key: str, file_path: Path, source_info: dict[str, Any]
) -> None:
    """Record downloaded file metadata and SHA256 in data/raw/MANIFEST.json."""
    manifest_path = Path("ml/data/raw/MANIFEST.json")
    manifest: dict[str, Any] = {}
    if manifest_path.exists():
        try:
            with open(manifest_path, "r", encoding="utf-8") as f:
                manifest = json.load(f)
        except Exception:
            manifest = {}

    sha256 = calculate_sha256(file_path)
    file_info = {
        "file_name": file_path.name,
        "relative_path": str(
            file_path.relative_to(Path("ml/data/raw"))
            if file_path.is_relative_to(Path("ml/data/raw"))
            else file_path
        ),
        "size_bytes": file_path.stat().st_size,
        "sha256": sha256,
        "source": source_info,
    }

    if dataset_key not in manifest:
        manifest[dataset_key] = {"files": []}

    # Replace existing entry for file if present
    existing_files = [
        f for f in manifest[dataset_key]["files"] if f["file_name"] != file_path.name
    ]
    existing_files.append(file_info)
    manifest[dataset_key]["files"] = existing_files

    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2)
    logger.info(
        f"Recorded {file_path.name} in MANIFEST.json (SHA256: {sha256[:16]}...)"
    )


def try_download_kagglehub(dataset_slug: str, target_dir: Path) -> bool:
    """Attempt download using kagglehub."""
    logger.info(f"Attempting download via kagglehub: {dataset_slug}")
    try:
        import kagglehub

        path = kagglehub.dataset_download(dataset_slug)
        logger.info(f"kagglehub downloaded files to: {path}")
        source_path = Path(path)
        target_dir.mkdir(parents=True, exist_ok=True)
        if source_path.is_dir():
            for f in source_path.iterdir():
                dest = target_dir / f.name
                if not dest.exists():
                    shutil.copy2(f, dest)
                logger.info(f"Copied {f.name} to {dest}")
        elif source_path.is_file():
            dest = target_dir / source_path.name
            shutil.copy2(source_path, dest)
        return True
    except Exception as e:
        logger.warning(f"kagglehub download failed for {dataset_slug}: {e}")
        return False


def try_download_huggingface_search(query: str, target_dir: Path) -> bool:
    """Search Hugging Face datasets for NetFlow parquet files."""
    try:
        url = f"https://huggingface.co/api/datasets?search={query}"
        r = requests.get(url, timeout=10)
        if r.status_code != 200:
            return False
        datasets = r.json()
        for ds in datasets:
            repo_id = ds.get("id")
            if not repo_id or ds.get("private") or ds.get("gated"):
                continue
            logger.info(f"Found candidate HF dataset: {repo_id}")
            # Try to get files list
            files_url = f"https://huggingface.co/api/datasets/{repo_id}"
            fr = requests.get(files_url, timeout=10)
            if fr.status_code == 200:
                files_data = fr.json()
                siblings = files_data.get("siblings", [])
                for s in siblings:
                    fname = s.get("rfilename", "")
                    if fname.endswith(".parquet") or fname.endswith(".csv"):
                        download_url = f"https://huggingface.co/datasets/{repo_id}/resolve/main/{fname}"
                        logger.info(f"Attempting file download from HF: {download_url}")
                        target_dir.mkdir(parents=True, exist_ok=True)
                        dest_file = target_dir / Path(fname).name
                        with requests.get(
                            download_url, stream=True, timeout=30
                        ) as dl_resp:
                            if dl_resp.status_code == 200:
                                with open(dest_file, "wb") as out_f:
                                    for chunk in dl_resp.iter_content(
                                        chunk_size=1024 * 1024
                                    ):
                                        if chunk:
                                            out_f.write(chunk)
                                logger.info(
                                    f"Successfully downloaded {dest_file.name} from Hugging Face."
                                )
                                return True
        return False
    except Exception as e:
        logger.warning(f"HF search failed for {query}: {e}")
        return False


def scrape_uq_links() -> dict[str, str]:
    """Scrape download links from UQ NIDS datasets page."""
    uq_url = "https://staff.itee.uq.edu.au/marius/NIDS_datasets/"
    links: dict[str, str] = {}
    try:
        r = requests.get(uq_url, timeout=15)
        if r.status_code == 200:
            found = re.findall(r'href=[\'"]([^\'"]+)[\'"]', r.text)
            for link in found:
                for key in [
                    "NF-CSE-CIC-IDS2018-v2",
                    "NF-UNSW-NB15-v2",
                    "NF-UQ-NIDS-v2",
                    "NF-ToN-IoT-v2",
                    "NF-BoT-IoT-v2",
                ]:
                    if key.lower() in link.lower():
                        full_url = (
                            link
                            if link.startswith("http")
                            else requests.compat.urljoin(uq_url, link)
                        )
                        links[key] = full_url
    except Exception as e:
        logger.warning(f"Failed to scrape UQ links: {e}")
    return links


def acquire_dataset(dataset_key: str = "nfcsecicids2018v2") -> Path | None:
    """Main acquisition entrypoint for a given dataset key."""
    datasets_cfg = load_config("datasets.yaml").get("datasets", {})
    ds_info = datasets_cfg.get(dataset_key, {})
    raw_dir = Path("ml/data/raw") / dataset_key
    raw_dir.mkdir(parents=True, exist_ok=True)

    # 1. Check if files already exist in ml/data/raw/<dataset_key>
    existing_files = list(raw_dir.glob("*.parquet")) + list(raw_dir.glob("*.csv"))
    if existing_files:
        logger.info(
            f"Dataset {dataset_key} already present in {raw_dir}: {[f.name for f in existing_files]}"
        )
        for ef in existing_files:
            update_manifest(dataset_key, ef, {"type": "local_existing"})
        return raw_dir

    # 2. Try kagglehub
    kaggle_slug = ds_info.get("kaggle_slug")
    if kaggle_slug:
        if try_download_kagglehub(kaggle_slug, raw_dir):
            for ef in list(raw_dir.glob("*.parquet")) + list(raw_dir.glob("*.csv")):
                update_manifest(
                    dataset_key, ef, {"type": "kagglehub", "slug": kaggle_slug}
                )
            return raw_dir

    # 3. Try UQ links
    uq_links = scrape_uq_links()
    logger.info(f"Scraped UQ links: {list(uq_links.keys())}")
    for k, url in uq_links.items():
        if dataset_key.lower() in k.lower():
            logger.info(f"Attempting download from UQ: {url}")
            try:
                fname = url.split("/")[-1]
                dest_file = raw_dir / fname
                with requests.get(url, stream=True, timeout=60) as r:
                    if r.status_code == 200:
                        with open(dest_file, "wb") as f:
                            for chunk in r.iter_content(chunk_size=1024 * 1024):
                                if chunk:
                                    f.write(chunk)
                        update_manifest(
                            dataset_key, dest_file, {"type": "uq_direct", "url": url}
                        )
                        return raw_dir
            except Exception as e:
                logger.warning(f"Failed to download from UQ: {e}")

    # 4. Try Hugging Face search
    for q in ["NF-CSE-CIC-IDS2018", "NF-UNSW-NB15", "NetFlow-NIDS", "dhoogla"]:
        if try_download_huggingface_search(q, raw_dir):
            for ef in list(raw_dir.glob("*.parquet")) + list(raw_dir.glob("*.csv")):
                update_manifest(
                    dataset_key, ef, {"type": "huggingface_search", "query": q}
                )
            return raw_dir

    logger.warning(f"Could not automatically download {dataset_key}.")
    return None
