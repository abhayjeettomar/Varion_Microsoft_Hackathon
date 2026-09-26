from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.db.session import get_db
from app.models.soc_alert import SOCAlert
from app.schemas.alert import AlertOut, AlertUpdate

router = APIRouter()

@router.get("", response_model=List[AlertOut])
def list_alerts(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    alerts = db.query(SOCAlert).order_by(SOCAlert.timestamp.desc()).offset(skip).limit(limit).all()
    return alerts

@router.get("/{alert_id}", response_model=AlertOut)
def get_alert(alert_id: int, db: Session = Depends(get_db)):
    alert = db.query(SOCAlert).filter(SOCAlert.id == alert_id).first()
    if not alert:
        raise HTTPException(status_code=404, detail="Alert not found")
    return alert

@router.patch("/{alert_id}", response_model=AlertOut)
def update_alert(alert_id: int, alert_update: AlertUpdate, db: Session = Depends(get_db)):
    alert = db.query(SOCAlert).filter(SOCAlert.id == alert_id).first()
    if not alert:
        raise HTTPException(status_code=404, detail="Alert not found")
    
    if alert_update.status is not None:
        alert.status = alert_update.status
    if alert_update.analyst_notes is not None:
        alert.analyst_notes = alert_update.analyst_notes
        
    db.commit()
    db.refresh(alert)
    return alert
