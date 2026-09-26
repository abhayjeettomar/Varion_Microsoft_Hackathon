from sqlalchemy import Column, Integer, String, Float, DateTime
from app.db.base import Base
import datetime

class MetricSnapshot(Base):
    __tablename__ = "metric_snapshots"

    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow, index=True)
    dataset_version = Column(String)
    precision = Column(Float)
    recall = Column(Float)
    fpr = Column(Float)
    auc_score = Column(Float)
