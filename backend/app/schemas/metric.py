from pydantic import BaseModel
from datetime import datetime
from typing import List, Dict, Any

class MetricSnapshotOut(BaseModel):
    id: int
    timestamp: datetime
    dataset_version: str
    precision: float
    recall: float
    fpr: float
    auc_score: float

    class Config:
        from_attributes = True

class TrafficSummary(BaseModel):
    total_flows: int
    attack_flows: int
    normal_flows: int
    attack_ratio: float
    top_attack_types: Dict[str, int]
