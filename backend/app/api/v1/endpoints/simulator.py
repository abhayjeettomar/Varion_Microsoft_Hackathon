from fastapi import APIRouter
from app.services.simulator import simulator_service

router = APIRouter()

@router.post("/start")
async def start_simulator():
    return simulator_service.start()

@router.post("/stop")
async def stop_simulator():
    return simulator_service.stop()
