from pydantic import BaseModel, Field
from typing import Dict, Any, Optional
from datetime import datetime

class TrafficFeatureInput(BaseModel):
    # Minimal representation for inference (user can pass more fields)
    source_ip: str = "192.168.1.1"
    dest_ip: str = "10.0.0.1"
    protocol_type: str = "tcp"
    service: str = "http"
    flag: str = "SF"
    src_bytes: int = 0
    dst_bytes: int = 0
    # Capture all remaining KDD features dynamically
    raw_features: Dict[str, Any] = Field(default_factory=dict)

class TrafficPredictionResponse(BaseModel):
    id: int
    prediction_label: str
    confidence_score: float
    alert_generated: bool
    
    class Config:
        from_attributes = True
