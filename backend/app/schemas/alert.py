from pydantic import BaseModel
from typing import Optional, Dict, Any
from datetime import datetime

class AlertBase(BaseModel):
    severity: str
    attack_type: str
    confidence_score: float
    status: str = "Open"
    analyst_notes: Optional[str] = None

class AlertUpdate(BaseModel):
    status: Optional[str] = None
    analyst_notes: Optional[str] = None

class AlertOut(AlertBase):
    id: int
    traffic_log_id: int
    timestamp: datetime
    key_features_impact: Optional[Dict[str, Any]] = None

    class Config:
        from_attributes = True
