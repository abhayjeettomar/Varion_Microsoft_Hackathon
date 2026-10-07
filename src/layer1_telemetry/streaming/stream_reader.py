"""
Streaming File Tailer & Checkpoint Engine (Layer 1 Milestone 5)
==============================================================
Provides robust, continuous file tailing for streaming telemetry:
- Incremental non-blocking byte-level reading
- Incomplete/partial line buffering using deterministic newline boundaries
- Automatic log rotation and file truncation detection
- Lightweight persistent checkpointing to survive process restarts
- Graceful tolerance of missing files and transient file locks
"""

import json
import os
import time
from typing import Any, Dict, List, Optional


class FileTailer:
    """
    Incremental file tailer with checkpointing and rotation handling.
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

        self.offset = 0
        self.lines_read = 0
        self.last_inode: Optional[int] = None
        self.rotations_detected = 0

        if self.checkpoint_path and os.path.exists(self.checkpoint_path):
            self.load_checkpoint()

    def load_checkpoint(self) -> bool:
        """Loads offset and line counts from persistent JSON checkpoint."""
        if not self.checkpoint_path or not os.path.exists(self.checkpoint_path):
            return False

        try:
            with open(self.checkpoint_path, "r", encoding="utf-8") as f:
                data = json.load(f)

            saved_file_path = data.get("file_path")
            if saved_file_path and os.path.abspath(saved_file_path) != os.path.abspath(self.file_path):
                # Checkpoint belongs to a different file path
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
        """Saves current file read offset to checkpoint path."""
        if not self.checkpoint_path:
            return

        os.makedirs(os.path.dirname(self.checkpoint_path), exist_ok=True)
        data = {
            "file_path": self.file_path,
            "offset": self.offset,
            "lines_read": self.lines_read,
            "rotations_detected": self.rotations_detected,
            "updated_at": time.time(),
        }
        temp_path = f"{self.checkpoint_path}.tmp"
        with open(temp_path, "w", encoding="utf-8") as f:
            json.dump(data, f)
        os.replace(temp_path, self.checkpoint_path)

    def _check_rotation(self) -> bool:
        """Detects if the underlying file was rotated, replaced, or truncated."""
        if not os.path.exists(self.file_path):
            return False

        try:
            stat = os.stat(self.file_path)
            file_size = stat.st_size
            current_inode = getattr(stat, "st_ino", None)

            # Check inode change (Unix) or size shrinkage (Windows & Unix)
            if self.last_inode is not None and current_inode is not None and current_inode != self.last_inode:
                self.rotations_detected += 1
                self.offset = 0
                self.last_inode = current_inode
                return True

            if file_size < self.offset:
                # File was truncated or recreated
                self.rotations_detected += 1
                self.offset = 0
                self.last_inode = current_inode
                return True

            if self.last_inode is None and current_inode is not None:
                self.last_inode = current_inode

            return False
        except OSError:
            return False

    def read_new_lines(self) -> List[str]:
        """
        Reads any newly appended bytes since last check and returns complete lines.
        Only advances the offset past complete newlines (\n).
        Holds partial lines unread on disk until the terminating newline is written.
        """
        if not os.path.exists(self.file_path):
            return []

        self._check_rotation()

        try:
            with open(self.file_path, "rb") as f:
                f.seek(self.offset)
                data = f.read()
                if not data:
                    return []

                # Find last newline boundary
                last_newline_idx = data.rfind(b"\n")
                if last_newline_idx == -1:
                    # Incomplete line: no newline found yet; do not advance offset
                    return []

                # Process all complete lines up to the last newline
                processable_bytes = data[: last_newline_idx + 1]
                self.offset += len(processable_bytes)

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
