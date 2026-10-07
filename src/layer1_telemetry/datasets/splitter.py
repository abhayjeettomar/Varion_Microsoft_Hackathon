"""
Dataset Splitting & Leakage-Free Partitioning (Layer 1 Milestone 4)
===================================================================
Provides honest data splitting strategies for intrusion detection datasets:
1. Temporal Split (chronological ordering, prevents future-to-past leakage)
2. Flow-Group Split (groups by host-pair / Community ID, prevents session cross-leakage)
3. Stratified Split (preserves class balance across train, validation, test)
"""

from collections import Counter, defaultdict
import json
import os
import random
from typing import Any, Dict, List, Tuple

from src.layer1_telemetry.contracts.canonical_flow import StandardizedNetworkEventV1


class DatasetSplitter:
    """
    Partitions standardized network events into train, validation, and test sets
    with explicit leakage audits.
    """

    @staticmethod
    def temporal_split(
        events: List[StandardizedNetworkEventV1],
        train_ratio: float = 0.70,
        val_ratio: float = 0.15,
        test_ratio: float = 0.15,
    ) -> Tuple[List[StandardizedNetworkEventV1], List[StandardizedNetworkEventV1], List[StandardizedNetworkEventV1]]:
        """
        Sorts events strictly by event_timestamp and splits sequentially.
        Prevents future-to-past lookahead leakage.
        """
        sorted_events = sorted(events, key=lambda e: e.envelope.event_timestamp)
        total = len(sorted_events)
        train_end = int(total * train_ratio)
        val_end = int(total * (train_ratio + val_ratio))

        train = sorted_events[:train_end]
        val = sorted_events[train_end:val_end]
        test = sorted_events[val_end:]
        return train, val, test

    @staticmethod
    def flow_group_split(
        events: List[StandardizedNetworkEventV1],
        train_ratio: float = 0.70,
        val_ratio: float = 0.15,
        test_ratio: float = 0.15,
        seed: int = 42,
    ) -> Tuple[List[StandardizedNetworkEventV1], List[StandardizedNetworkEventV1], List[StandardizedNetworkEventV1]]:
        """
        Groups events by host-pair (src_ip, dst_ip) so all communications between
        a specific pair belong to exactly one split. Prevents host identity leakage.
        """
        groups: Dict[str, List[StandardizedNetworkEventV1]] = defaultdict(list)
        for ev in events:
            key = f"{ev.correlation_context.src_ip}<->{ev.correlation_context.dst_ip}"
            groups[key].append(ev)

        group_keys = list(groups.keys())
        rng = random.Random(seed)
        rng.shuffle(group_keys)

        total = len(group_keys)
        train_end = int(total * train_ratio)
        val_end = int(total * (train_ratio + val_ratio))

        train_keys = set(group_keys[:train_end])
        val_keys = set(group_keys[train_end:val_end])

        train, val, test = [], [], []
        for key, ev_list in groups.items():
            if key in train_keys:
                train.extend(ev_list)
            elif key in val_keys:
                val.extend(ev_list)
            else:
                test.extend(ev_list)

        return train, val, test

    @staticmethod
    def stratified_split(
        events: List[StandardizedNetworkEventV1],
        train_ratio: float = 0.70,
        val_ratio: float = 0.15,
        test_ratio: float = 0.15,
        seed: int = 42,
    ) -> Tuple[List[StandardizedNetworkEventV1], List[StandardizedNetworkEventV1], List[StandardizedNetworkEventV1]]:
        """
        Stratifies by normalized_attack_label, preserving rare attack representations.
        """
        by_label: Dict[str, List[StandardizedNetworkEventV1]] = defaultdict(list)
        for ev in events:
            label = "unknown"
            if ev.correlation_context.ground_truth:
                label = ev.correlation_context.ground_truth.normalized_attack_label
            by_label[label].append(ev)

        rng = random.Random(seed)
        train, val, test = [], [], []

        for label, group in by_label.items():
            shuffled = list(group)
            rng.shuffle(shuffled)
            total = len(shuffled)
            if total == 1:
                train.extend(shuffled)
            elif total == 2:
                train.append(shuffled[0])
                test.append(shuffled[1])
            else:
                n_train = max(1, int(total * train_ratio))
                n_val = max(1, int(total * val_ratio)) if total >= 5 else 0
                train.extend(shuffled[:n_train])
                val.extend(shuffled[n_train:n_train + n_val])
                test.extend(shuffled[n_train + n_val:])

        return train, val, test

    @staticmethod
    def audit_split_leakage(
        train: List[StandardizedNetworkEventV1],
        test: List[StandardizedNetworkEventV1],
    ) -> Dict[str, Any]:
        """Audits IP and Community ID overlap between train and test partitions."""
        train_ips = {ev.correlation_context.src_ip for ev in train} | {ev.correlation_context.dst_ip for ev in train}
        test_ips = {ev.correlation_context.src_ip for ev in test} | {ev.correlation_context.dst_ip for ev in test}
        shared_ips = train_ips.intersection(test_ips)

        train_comm_ids = {ev.correlation_context.community_id for ev in train}
        test_comm_ids = {ev.correlation_context.community_id for ev in test}
        shared_comm_ids = train_comm_ids.intersection(test_comm_ids)

        return {
            "train_size": len(train),
            "test_size": len(test),
            "shared_ip_count": len(shared_ips),
            "shared_community_ids": len(shared_comm_ids),
            "ip_leakage_present": len(shared_ips) > 0,
            "session_leakage_present": len(shared_comm_ids) > 0,
        }

    @staticmethod
    def export_splits(
        train: List[StandardizedNetworkEventV1],
        val: List[StandardizedNetworkEventV1],
        test: List[StandardizedNetworkEventV1],
        output_dir: str = "data/processed",
    ) -> Dict[str, str]:
        """
        Exports clean, ML-ready jsonl datasets with separated envelope, ground truth,
        and leakage-free ml_features.
        """
        os.makedirs(output_dir, exist_ok=True)
        paths = {
            "train": os.path.join(output_dir, "train.jsonl"),
            "val": os.path.join(output_dir, "validation.jsonl"),
            "test": os.path.join(output_dir, "test.jsonl"),
        }

        for split_name, event_list in [("train", train), ("val", val), ("test", test)]:
            with open(paths[split_name], "w", encoding="utf-8") as f:
                for ev in event_list:
                    row = {
                        "event_id": ev.envelope.event_id,
                        "timestamp": ev.envelope.event_timestamp,
                        "ground_truth": (
                            ev.correlation_context.ground_truth.model_dump()
                            if ev.correlation_context.ground_truth
                            else None
                        ),
                        "ml_features": ev.ml_features.model_dump(),
                    }
                    f.write(json.dumps(row) + "\n")

        return paths
