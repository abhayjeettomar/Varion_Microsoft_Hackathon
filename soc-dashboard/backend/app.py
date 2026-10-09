"""
app.py
------
Main entry point for the SOC backend server.

This file:
  1. Creates the FastAPI application instance
  2. Connects all route modules (routers)
  3. Creates database tables on startup
  4. Provides a health-check endpoint

Run with:
    uvicorn app:app --reload --port 8000

Then open in browser:
    http://localhost:8000/docs   ← Interactive API documentation (Swagger UI)
    http://localhost:8000/redoc  ← Alternative docs view
"""

import os
from contextlib import asynccontextmanager

from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from starlette.staticfiles import StaticFiles
from sqlalchemy.orm import Session

from database.db import init_db, get_db
from ingestion.alert_receiver import router as alert_router
from incidents.incident_router import router as incident_router
from dashboard.dashboard_router import router as dashboard_router
from system.system_router import router as system_router
from system.layer2_router import router as layer2_router
from system.websocket_router import router as websocket_router
from system.pipeline_router import router as pipeline_router
from services.websocket_manager import ws_manager
from services.system_health_service import check_database_connectivity


# ---------------------------------------------------------------------------
# LIFESPAN: runs setup code when app starts and teardown when it stops
# ---------------------------------------------------------------------------

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Called once when the server starts. Creates DB tables if missing."""
    print("[SOC] Starting up — initializing database tables...")
    init_db()
    await ws_manager.start()
    print("[SOC] Server is ready.")
    yield  # server is now running and handling requests
    await ws_manager.stop()
    print("[SOC] Shutting down.")


# ---------------------------------------------------------------------------
# CREATE THE FASTAPI APP
# ---------------------------------------------------------------------------

app = FastAPI(
    title="SOC NIDS Dashboard API",
    description=(
        "Security Operations Centre (SOC) API for the ML-based Network Intrusion Detection System. "
        "Handles alert ingestion, normalization, classification, correlation, incident management, and dashboard analytics."
    ),
    version="1.0.0",
    lifespan=lifespan,
    docs_url="/docs",   # Swagger UI at http://localhost:8000/docs
    redoc_url="/redoc", # ReDoc UI  at http://localhost:8000/redoc
)


# ---------------------------------------------------------------------------
# CORS MIDDLEWARE
# Allows the frontend (browser) to talk to this backend.
# In production, replace "*" with your actual frontend URL.
# ---------------------------------------------------------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],       # Allow all origins (dev only)
    allow_credentials=True,
    allow_methods=["*"],       # Allow GET, POST, PUT, DELETE, etc.
    allow_headers=["*"],
)


# ---------------------------------------------------------------------------
# REGISTER ROUTERS (route groups)
# ---------------------------------------------------------------------------

app.include_router(alert_router)
app.include_router(incident_router)
app.include_router(dashboard_router)
app.include_router(system_router)
app.include_router(layer2_router)
app.include_router(websocket_router)
app.include_router(pipeline_router)


# Mount frontend static files if directory exists (prefer varion-frontend built React bundle in dist/)
varion_dist = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "varion-frontend", "dist"))
frontend_dist = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "frontend", "dist"))
frontend_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "frontend"))

if os.path.isdir(varion_dist):
    target_frontend = varion_dist
elif os.path.isdir(frontend_dist):
    target_frontend = frontend_dist
else:
    target_frontend = frontend_dir

if os.path.isdir(target_frontend):
    app.mount("/dashboard", StaticFiles(directory=target_frontend, html=True), name="frontend")


# ---------------------------------------------------------------------------
# ROOT ENDPOINT
# ---------------------------------------------------------------------------

@app.get("/", tags=["Health"])
def root():
    """Health-check endpoint — confirms the server is running."""
    return {
        "status": "online",
        "service": "SOC NIDS Dashboard API",
        "version": "1.0.0",
        "docs": "/docs",
        "dashboard": "/dashboard",
    }


@app.get("/health", tags=["Health"])
def health_check(db: Session = Depends(get_db)):
    """Detailed health check for monitoring tools."""
    is_connected, _, _, _ = check_database_connectivity(db)
    return {
        "status": "healthy" if is_connected else "degraded",
        "database": "connected" if is_connected else "disconnected",
        "milestone": "M12 - System Health & Integration Readiness",
    }



