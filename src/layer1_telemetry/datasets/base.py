"""
Base Dataset Adapter Interface & Ground-Truth Contracts (Layer 1 Milestone 4)
=============================================================================
Defines the standard abstract adapter interface and contracts for converting
benchmark intrusion detection datasets (CIC-IDS2017, UNSW-NB15, CSE-CIC-IDS2018)
into `StandardizedNetworkEventV1` records without breaking the Layer 1 architecture.
"""

from abc import ABC, abstractmethod
from typing import Any, Dict, List, Optional, Tuple
import os

from src.layer1_telemetry.contracts.canonical_flow import (
    GroundTruthAnnotation,
    StandardizedNetworkEventV1,
)


class DatasetAdapter(ABC):
    """
    Abstract adapter for benchmark intrusion detection datasets.
    Converts raw dataset records into versioned `StandardizedNetworkEventV1` events
    with explicit ground-truth annotation and zero feature leakage.
    """

    def __init__(self, dataset_name: str):
        self.dataset_name = dataset_name
        self.total_records_loaded = 0
        self.valid_records_processed = 0
        self.skipped_records = 0

    @abstractmethod
    def load_records(self, file_path: str) -> List[Dict[str, Any]]:
        """Loads and returns raw records from the dataset source file (e.g. CSV)."""
        pass

    @abstractmethod
    def normalize_record(
        self, raw_row: Dict[str, Any]
    ) -> Tuple[Dict[str, Any], GroundTruthAnnotation]:
        """
        Normalizes column names, cleans values, and extracts ground-truth annotation.
        Returns (cleaned_record_dict, ground_truth_annotation).
        """
        pass

    @abstractmethod
    def map_features(
        self, cleaned_row: Dict[str, Any]
    ) -> Tuple[Dict[str, float], Dict[str, str]]:
        """
        Maps dataset features to Layer 1 behavioral features:
        Returns (numerical_features, categorical_features).
        Guarantees NO identity columns (IPs, MACs, raw labels) enter the dictionaries.
        """
        pass

    @abstractmethod
    def to_standardized_event(
        self, raw_row: Dict[str, Any]
    ) -> Optional[StandardizedNetworkEventV1]:
        """Converts a single dataset record into a `StandardizedNetworkEventV1`."""
        pass

    def process_file(
        self, file_path: str, max_records: Optional[int] = None
    ) -> List[StandardizedNetworkEventV1]:
        """Batch processes a dataset file into standardized network events."""
        events: List[StandardizedNetworkEventV1] = []
        raw_records = self.load_records(file_path)
        self.total_records_loaded = len(raw_records)

        limit = max_records if max_records is not None else len(raw_records)
        for row in raw_records[:limit]:
            try:
                ev = self.to_standardized_event(row)
                if ev is not None:
                    events.append(ev)
                    self.valid_records_processed += 1
                else:
                    self.skipped_records += 1
            except Exception:
                self.skipped_records += 1

        return events
