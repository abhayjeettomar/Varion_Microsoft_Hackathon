from sqlalchemy import Column, Integer, String, Float, DateTime, JSON, ForeignKey
from sqlalchemy.orm import relationship
from app.db.base import Base
import datetime

class SOCAlert(Base):
    __tablename__ = "soc_alerts"

    id = Column(Integer, primary_key=True, index=True)
    traffic_log_id = Column(Integer, ForeignKey("traffic_logs.id"))
    timestamp = Column(DateTime, default=datetime.datetime.utcnow, index=True)
    severity = Column(String, index=True) # Low, Medium, High, Critical
    attack_type = Column(String, index=True)
    confidence_score = Column(Float)
    status = Column(String, default="Open", index=True) # Open, Under Review, Resolved, False Positive
    analyst_notes = Column(String, nullable=True)
    key_features_impact = Column(JSON) # SHAP explainability JSON

    traffic_log = relationship("TrafficLog")
