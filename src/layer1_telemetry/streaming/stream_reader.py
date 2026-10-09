"""
Streaming File Tailer & Checkpoint Engine (Layer 1 Milestone 5 & Hardening)
==========================================================================
Provides robust, continuous file tailing for streaming telemetry:
- Memory-mapped sliding buffer (`mmap`) with backward `\n` scan
- Safe for unbuffered JSON lines across high-frequency rotations
- Automatic log rotation and file truncation detection with inode tracking
- Lightweight persistent checkpointing with fsync'd atomic swaps (.chk.tmp -> .chk)
- Async-friendly non-blocking polling and Windows NTFS compatibility
"""

import asyncio
import json
import mmap
import os
import time
from typing import Any, Dict, List, Optional, Tuple


class FileTailer:
    """
    Incremental file tailer with memory-mapped sliding buffer,
    fsync'd atomic checkpoints, and rotation/truncation handling.
    """

    def __init__(
        self,
        file_path: str,
        checkpoint_path: Optional[str] = None,
        chunk_size: int = 65536,
    ):
        self.file_path = file_path
        self.checkpoint_path = checkpoint_path
        self.chunk_size = chunk_size

        self.offset: int = 0
        self.lines_read: int = 0
        self.last_inode: Optional[Any] = None
        self.rotations_detected: int = 0

        if self.checkpoint_path and os.path.exists(self.checkpoint_path):
            self.load_checkpoint()

    def _get_file_identifier(self, stat_result: os.stat_result) -> Tuple[Any, Any]:
        """Extracts unique file system identity (inode or equivalent dev/ctime pair)."""
        ino = getattr(stat_result, "st_ino", None)
        dev = getattr(stat_result, "st_dev", None)
        if ino is not None and ino != 0:
            return (ino, dev)
        # Windows fallback if st_ino is 0: combine dev and creation/mtime
        ctime_ns = getattr(stat_result, "st_ctime_ns", 0)
        return (stat_result.st_size, ctime_ns)

    def load_checkpoint(self) -> bool:
        """Loads offset and line counts from persistent JSON checkpoint."""
        if not self.checkpoint_path or not os.path.exists(self.checkpoint_path):
            return False

        try:
            with open(self.checkpoint_path, "r", encoding="utf-8") as f:
                data = json.load(f)

            saved_file_path = data.get("file_path")
            if saved_file_path and os.path.abspath(saved_file_path) != os.path.abspath(self.file_path):
                self.offset = 0
                return False

            saved_offset = data.get("offset", 0)
            if os.path.exists(self.file_path):
                file_size = os.path.getsize(self.file_path)
                if file_size >= saved_offset:
                    self.offset = saved_offset
                    self.lines_read = data.get("lines_read", 0)
                    return True
                else:
                    # File was truncated/rotated; reset offset to 0
                    self.offset = 0
                    return False
            self.offset = 0
            return False
        except Exception:
            self.offset = 0
            return False

    def save_checkpoint(self) -> None:
        """Saves current file read offset to checkpoint path with fsync and atomic replace."""
        if not self.checkpoint_path:
            return

        target_dir = os.path.dirname(self.checkpoint_path)
        if target_dir:
            os.makedirs(target_dir, exist_ok=True)

        data = {
            "file_path": self.file_path,
            "offset": self.offset,
            "lines_read": self.lines_read,
            "rotations_detected": self.rotations_detected,
            "updated_at": time.time(),
        }
        temp_path = f"{self.checkpoint_path}.chk.tmp"
        with open(temp_path, "w", encoding="utf-8") as f:
            json.dump(data, f)
            f.flush()
            try:
                os.fsync(f.fileno())
            except OSError:
                pass
        os.replace(temp_path, self.checkpoint_path)

    def _check_rotation(self) -> bool:
        """Detects if the underlying file was rotated, replaced, or truncated."""
        if not os.path.exists(self.file_path):
            return False

        try:
            stat = os.stat(self.file_path)
            file_size = stat.st_size
            current_id = self._get_file_identifier(stat)

            # Inode / identifier change
            if self.last_inode is not None and current_id != self.last_inode:
                self.rotations_detected += 1
                self.offset = 0
                self.last_inode = current_id
                return True

            # File truncated or shrunk in-place
            if file_size < self.offset:
                self.rotations_detected += 1
                self.offset = 0
                self.last_inode = current_id
                return True

            if self.last_inode is None:
                self.last_inode = current_id

            return False
        except OSError:
            return False

    def read_new_lines(self) -> List[str]:
        """
        Reads any newly appended bytes since last check using memory-mapped buffer
        with backward newline (\\n) scan, guaranteeing zero partial-line corruption.
        """
        if not os.path.exists(self.file_path):
            return []

        self._check_rotation()

        try:
            file_size = os.path.getsize(self.file_path)
            if file_size <= self.offset:
                return []

            processable_bytes: bytes = b""

            # Try memory-mapped buffer first
            try:
                with open(self.file_path, "rb") as f:
                    # mmap requires file_size > 0
                    if file_size > 0:
                        with mmap.mmap(f.fileno(), length=0, access=mmap.ACCESS_READ) as mm:
                            raw_slice = mm[self.offset:]
                            last_newline_idx = raw_slice.rfind(b"\n")
                            if last_newline_idx == -1:
                                return []
                            processable_bytes = raw_slice[: last_newline_idx + 1]
                            self.offset += len(processable_bytes)
            except (ValueError, OSError, PermissionError):
                # Fallback to streaming buffer if mmap unsupported on platform/empty file
                with open(self.file_path, "rb") as f:
                    f.seek(self.offset)
                    data = f.read()
                    if not data:
                        return []
                    last_newline_idx = data.rfind(b"\n")
                    if last_newline_idx == -1:
                        return []
                    processable_bytes = data[: last_newline_idx + 1]
                    self.offset += len(processable_bytes)

            if not processable_bytes:
                return []

            text = processable_bytes.decode("utf-8", errors="replace")
            raw_lines = text.split("\n")

            complete_lines: List[str] = []
            for line in raw_lines:
                cleaned = line.strip()
                if cleaned:
                    complete_lines.append(cleaned)
                    self.lines_read += 1

            if self.checkpoint_path and complete_lines:
                self.save_checkpoint()

            return complete_lines

        except (OSError, IOError):
            return []

    async def read_new_lines_async(self) -> List[str]:
        """Async-friendly wrapper for non-blocking event-loop integration."""
        return await asyncio.to_thread(self.read_new_lines)

