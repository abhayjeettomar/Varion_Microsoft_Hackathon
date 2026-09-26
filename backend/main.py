import os
import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.db.base import Base
from app.db.session import engine
from app.api.v1.endpoints import predict, alerts, metrics, simulator

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.PROJECT_NAME,
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    description="Enterprise Network Intrusion Detection System Backend",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(predict.router, prefix=f"{settings.API_V1_STR}/predict", tags=["Prediction"])
app.include_router(alerts.router, prefix=f"{settings.API_V1_STR}/alerts", tags=["SOC Alerts"])
app.include_router(metrics.router, prefix=f"{settings.API_V1_STR}/metrics", tags=["Telemetry & Metrics"])
app.include_router(simulator.router, prefix=f"{settings.API_V1_STR}/simulator", tags=["Traffic Simulator"])

@app.on_event("startup")
async def startup_event():
    # Auto-train dummy model on boot if missing
    if not os.path.exists(settings.MODEL_PATH):
        print("Model not found. Running initial training pipeline...")
        from ml_pipeline.train import train_dummy_model
        train_dummy_model()

@app.get("/")
def read_root():
    return {"message": "NIDS Backend is active. Visit /docs for the interactive API dashboard."}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
