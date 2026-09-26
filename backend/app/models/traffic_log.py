from sqlalchemy import Column, Integer, String, Float, DateTime, JSON
from app.db.base import Base
import datetime

class TrafficLog(Base):
    __tablename__ = "traffic_logs"

    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    source_ip = Column(String, index=True)
    dest_ip = Column(String, index=True)
    protocol = Column(String, index=True)
    packet_size = Column(Float)
    raw_features = Column(JSON)  # Store the full feature dictionary
    prediction_label = Column(String, index=True) # Normal, DoS, Probe, etc.
    confidence_score = Column(Float)
