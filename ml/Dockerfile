FROM python:3.11-slim

WORKDIR /app

RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    curl \
    && rm -rf /var/lib/apt/lists/*

# Create non-root user
RUN useradd -m -u 1000 appuser

COPY pyproject.toml requirements.lock /app/
RUN pip install --no-cache-dir -r requirements.lock && pip install --no-cache-dir -e .

COPY . /app/
RUN chown -R appuser:appuser /app

USER appuser

EXPOSE 8000

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:8000/v1/health || exit 1

CMD ["uvicorn", "varion_ml.serving.api:app", "--host", "0.0.0.0", "--port", "8000"]
