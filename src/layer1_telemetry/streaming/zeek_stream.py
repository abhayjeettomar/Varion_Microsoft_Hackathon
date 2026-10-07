"""
Continuous Zeek Log Stream Ingestor (Layer 1 Milestone 5)
=========================================================
Incrementally tails and parses continuous Zeek telemetry logs:
- conn.log, dns.log, http.log, ssl.log
- Reuses existing Zeek parsers and Dead-Letter Queue (DLQ) sinks
- Handles partial lines, log rotation, and parser exceptions gracefully
"""

import os
from typing import Any, Dict, List, Optional

from src.layer1_telemetry.parsers.dns_parser import ZeekDnsParser
from src.layer1_telemetry.parsers.http_parser import ZeekHttpParser
from src.layer1_telemetry.parsers.ssl_parser import ZeekSslParser
from src.layer1_telemetry.parsers.zeek_parser import ZeekJsonParser
from src.layer1_telemetry.streaming.metrics import StreamingMetrics
from src.layer1_telemetry.streaming.stream_reader import FileTailer


class ZeekStreamIngestor:
    """
    Continuous streaming tailer for multi-log Zeek telemetry.
    """

    def __init__(
        self,
        zeek_dir: str = "data/raw/zeek",
        dlq_dir: str = "data/dlq",
        checkpoint_dir: str = "data/checkpoints/zeek",
        metrics: Optional[StreamingMetrics] = None,
    ):
        self.zeek_dir = zeek_dir
        self.dlq_dir = dlq_dir
        self.checkpoint_dir = checkpoint_dir
        self.metrics = metrics or StreamingMetrics()

        os.makedirs(dlq_dir, exist_ok=True)
        os.makedirs(checkpoint_dir, exist_ok=True)

        # Initialize parsers with existing DLQs
        self.conn_parser = ZeekJsonParser(dlq_path=os.path.join(dlq_dir, "conn_dlq.jsonl"))
        self.dns_parser = ZeekDnsParser(dlq_path=os.path.join(dlq_dir, "dns_dlq.jsonl"))
        self.http_parser = ZeekHttpParser(dlq_path=os.path.join(dlq_dir, "http_dlq.jsonl"))
        self.ssl_parser = ZeekSslParser(dlq_path=os.path.join(dlq_dir, "ssl_dlq.jsonl"))

        # Initialize file tailers with checkpointing
        self.conn_tailer = FileTailer(
            os.path.join(zeek_dir, "conn.log"),
            os.path.join(checkpoint_dir, "conn.chk"),
        )
        self.dns_tailer = FileTailer(
            os.path.join(zeek_dir, "dns.log"),
            os.path.join(checkpoint_dir, "dns.chk"),
        )
        self.http_tailer = FileTailer(
            os.path.join(zeek_dir, "http.log"),
            os.path.join(checkpoint_dir, "http.chk"),
        )
        self.ssl_tailer = FileTailer(
            os.path.join(zeek_dir, "ssl.log"),
            os.path.join(checkpoint_dir, "ssl.chk"),
        )

    def poll_new_records(self) -> Dict[str, List[Dict[str, Any]]]:
        """
        Polls all monitored Zeek log files incrementally.
        Returns newly parsed records grouped by log type.
        """
        results: Dict[str, List[Dict[str, Any]]] = {
            "conn": [],
            "dns": [],
            "http": [],
            "ssl": [],
        }

        # 1. Poll conn.log
        for line in self.conn_tailer.read_new_lines():
            self.metrics.record_received("zeek_conn", 1)
            rec = self.conn_parser.parse_line(line, line_no=self.conn_tailer.lines_read)
            if rec:
                results["conn"].append(rec)
            else:
                self.metrics.record_dlq(1)

        # 2. Poll dns.log
        for line in self.dns_tailer.read_new_lines():
            self.metrics.record_received("zeek_dns", 1)
            rec = self.dns_parser.parse_line(line, line_no=self.dns_tailer.lines_read)
            if rec:
                results["dns"].append(rec)
            else:
                self.metrics.record_dlq(1)

        # 3. Poll http.log
        for line in self.http_tailer.read_new_lines():
            self.metrics.record_received("zeek_http", 1)
            rec = self.http_parser.parse_line(line, line_no=self.http_tailer.lines_read)
            if rec:
                results["http"].append(rec)
            else:
                self.metrics.record_dlq(1)

        # 4. Poll ssl.log
        for line in self.ssl_tailer.read_new_lines():
            self.metrics.record_received("zeek_ssl", 1)
            rec = self.ssl_parser.parse_line(line, line_no=self.ssl_tailer.lines_read)
            if rec:
                results["ssl"].append(rec)
            else:
                self.metrics.record_dlq(1)

        return results
