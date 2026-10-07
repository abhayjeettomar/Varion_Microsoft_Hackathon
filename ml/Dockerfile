# Multi-stage production Dockerfile for VARION NIDS Layer 2 ML Serving
FROM python:3.11-slim as base

# Set environment variables
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PYTHONPATH=/app/src:/app \
    PORT=8000

# Install system dependencies
RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

# Create non-root user
RUN groupadd -g 1001 varion && \
    useradd -u 1001 -g varion -m -s /bin/bash varion

WORKDIR /app

# Copy requirements and install
COPY requirements.lock /app/requirements.lock
RUN pip install --no-cache-dir -r requirements.lock

# Copy source code, configurations, and models
COPY src /app/src
COPY configs /app/configs
COPY models /app/models
COPY contracts /app/contracts
COPY reports /app/reports

# Ensure proper permissions for non-root user
RUN chown -R varion:varion /app

# Switch to non-root user
USER varion

# Expose service port
EXPOSE 8000

# Container healthcheck
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD curl -f http://localhost:8000/v1/health || exit 1

# Launch FastAPI inference microservice with Uvicorn
CMD ["uvicorn", "varion_ml.serving.api:app", "--host", "0.0.0.0", "--port", "8000", "--workers", "2"]
