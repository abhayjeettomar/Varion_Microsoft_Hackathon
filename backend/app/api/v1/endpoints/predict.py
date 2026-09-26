from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.schemas.traffic import TrafficFeatureInput, TrafficPredictionResponse
from app.models.traffic_log import TrafficLog
from app.models.soc_alert import SOCAlert
from app.ml.inference import inference_engine
from typing import List

router = APIRouter()

@router.post("/single", response_model=TrafficPredictionResponse)
def predict_single(traffic: TrafficFeatureInput, db: Session = Depends(get_db)):
    feature_dict = traffic.model_dump()
    
    # Run Inference
    prediction, confidence, feature_impact = inference_engine.predict(feature_dict)
    alert_generated = prediction != "Normal"

    # Log Traffic
    log_entry = TrafficLog(
        source_ip=traffic.source_ip,
        dest_ip=traffic.dest_ip,
        protocol=traffic.protocol_type,
        packet_size=traffic.src_bytes + traffic.dst_bytes,
        raw_features=feature_dict,
        prediction_label=prediction,
        confidence_score=confidence
    )
    db.add(log_entry)
    db.commit()
    db.refresh(log_entry)

    # Generate Alert if attack
    if alert_generated:
        severity = "Critical" if confidence > 0.9 else "High"
        alert = SOCAlert(
            traffic_log_id=log_entry.id,
            severity=severity,
            attack_type=prediction,
            confidence_score=confidence,
            key_features_impact=feature_impact
        )
        db.add(alert)
        db.commit()

    return TrafficPredictionResponse(
        id=log_entry.id,
        prediction_label=prediction,
        confidence_score=confidence,
        alert_generated=alert_generated
    )

@router.post("/batch")
def predict_batch(traffic_list: List[TrafficFeatureInput], db: Session = Depends(get_db)):
    results = []
    for traffic in traffic_list:
        results.append(predict_single(traffic, db))
    return {"processed": len(results), "attacks_detected": sum(1 for r in results if r.alert_generated)}
