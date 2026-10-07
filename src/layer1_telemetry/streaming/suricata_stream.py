"""
Continuous Suricata EVE Stream Ingestor (Layer 1 Milestone 5)
=============================================================
Incrementally tails and parses continuous Suricata EVE JSON (`eve.json`):
- Reuses existing SuricataEveParser and Dead-Letter Queue (DLQ) sinks
- Resolves Community ID v1 hashes for real-time Zeek correlation
- Handles partial lines, log rotation, and parser exceptions gracefully
"""

import os
from typing import Any, Dict, List, Optional

from src.layer1_telemetry.parsers.suricata_parser import SuricataEveParser
from src.layer1_telemetry.streaming.metrics import StreamingMetrics
from src.layer1_telemetry.streaming.stream_reader import FileTailer


class SuricataStreamIngestor:
    """
    Continuous streaming tailer for Suricata EVE JSON records.
    """

    def __init__(
        self,
        eve_path: str = "data/raw/suricata/eve.json",
        dlq_dir: str = "data/dlq",
        checkpoint_dir: str = "data/checkpoints/suricata",
        metrics: Optional[StreamingMetrics] = None,
    ):
        self.eve_path = eve_path
        self.dlq_dir = dlq_dir
        self.checkpoint_dir = checkpoint_dir
        self.metrics = metrics or StreamingMetrics()

        os.makedirs(dlq_dir, exist_ok=True)
        os.makedirs(checkpoint_dir, exist_ok=True)

        self.parser = SuricataEveParser(
            dlq_path=os.path.join(dlq_dir, "suricata_dlq.jsonl")
        )
        self.tailer = FileTailer(
            eve_path,
            os.path.join(checkpoint_dir, "eve.chk"),
        )

    def poll_new_records(self) -> List[Dict[str, Any]]:
        """
        Polls the monitored eve.json file incrementally.
        Returns newly validly parsed Suricata records (alerts, flows).
        """
        records: List[Dict[str, Any]] = []

        for line in self.tailer.read_new_lines():
            self.metrics.record_received("suricata_eve", 1)
            rec = self.parser.parse_line(line, line_no=self.tailer.lines_read)
            if rec:
                records.append(rec)
            else:
                self.metrics.record_dlq(1)

        return records
