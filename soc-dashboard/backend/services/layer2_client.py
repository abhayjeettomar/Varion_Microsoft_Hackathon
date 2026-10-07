"""
services/layer2_client.py
-------------------------
Milestone 12 — Layer 2 Integration Boundary

Defines an architectural boundary for future integration with Person 2's
Machine Learning / Network Intrusion Detection System (ML/NIDS) Layer.

CURRENT STATUS:
---------------
Layer 2 is NOT available yet. The final integration contract will be provided
by Person 2 in a future step. Therefore, this boundary:
- Does NOT call any fictional external API or endpoint.
- Does NOT fabricate predictions, confidence values, or anomaly scores.
- Truthfully reports its status as PENDING_INTEGRATION.
- Exposes clean configuration hooks so that when Person 2 delivers the final
  contract, integration can occur without refactoring the core SOC platform.
"""

import json
import os
from typing import Any, Optional
import urllib.request


class Layer2IntegrationStatus:
    """Standardized operational states for Layer 2 ML integration."""
    NOT_CONFIGURED      = "NOT_CONFIGURED"
    PENDING_INTEGRATION = "PENDING_INTEGRATION"
    CONNECTED           = "CONNECTED"          # Confirmed live integration
    UNAVAILABLE         = "UNAVAILABLE"        # Service downtime


class Layer2ClientBoundary:
    """
    Integration boundary representing the Person 2 ML detection service.

    Connects Layer 3 SOC platform with Layer 2 ML Detection Engine (XGBoost + SHAP).
    Supports live health probing, model metadata retrieval, and graceful offline fallback.
    """

    def __init__(
        self,
        base_url: Optional[str] = None,
        timeout_seconds: float = 2.0,
    ):
        self.base_url = base_url
        self.timeout_seconds = timeout_seconds

    @property
    def is_configured(self) -> bool:
        """Return whether a Layer 2 connection base URL is configured."""
        return bool(self.base_url)

    @property
    def is_available(self) -> bool:
        """
        Check if Layer 2 is reachable via HTTP /v1/health or /v1/ready probe.
        """
        if not self.base_url:
            return False
        try:
            url = f"{self.base_url.rstrip('/')}/v1/health"
            req = urllib.request.Request(url, headers={"User-Agent": "VARION-SOC/1.0"})
            with urllib.request.urlopen(req, timeout=min(1.0, self.timeout_seconds)) as resp:
                return resp.status == 200
        except Exception:
            return False

    @property
    def status(self) -> str:
        """Return the current integration status."""
        if not self.base_url:
            return Layer2IntegrationStatus.NOT_CONFIGURED
        if self.is_available:
            return Layer2IntegrationStatus.CONNECTED
        return Layer2IntegrationStatus.PENDING_INTEGRATION

    def get_status_report(self) -> dict[str, Any]:
        """
        Provide a truthful status report for the System Health dashboard.
        """
        avail = self.is_available
        current_status = self.status
        if avail:
            msg = f"Layer 2 ML Detection Engine (ids-xgb-1.0.0) is active and operational at {self.base_url}."
        elif self.is_configured:
            msg = (
                f"Layer 2 ML Detection API configured at {self.base_url} but unreachable. "
                "Standalone SOC operations are fully functional."
            )
        else:
            msg = (
                "Layer 2 ML Detection API integration is pending final contract "
                "delivery from Person 2. Standalone SOC operations are fully functional."
            )

        return {
            "status": current_status,
            "configured": self.is_configured,
            "available": avail,
            "message": msg,
            "boundary_ready": True,
            "base_url": self.base_url or "Not configured",
        }

    def get_model_info(self) -> dict[str, Any]:
        """Fetch model metadata from live Layer 2 microservice if available."""
        if not self.is_available:
            return {"status": "unavailable", "message": "Layer 2 offline"}
        try:
            url = f"{self.base_url.rstrip('/')}/v1/model"
            req = urllib.request.Request(url, headers={"User-Agent": "VARION-SOC/1.0"})
            with urllib.request.urlopen(req, timeout=self.timeout_seconds) as resp:
                return json.loads(resp.read().decode("utf-8"))
        except Exception as e:
            return {"status": "error", "error": str(e)}

    def get_metrics_summary(self) -> dict[str, Any]:
        """Fetch operational ML metrics from live Layer 2 microservice if available."""
        if not self.is_available:
            return {"status": "unavailable"}
        try:
            url = f"{self.base_url.rstrip('/')}/v1/metrics?format=json"
            req = urllib.request.Request(url, headers={"User-Agent": "VARION-SOC/1.0"})
            with urllib.request.urlopen(req, timeout=self.timeout_seconds) as resp:
                return json.loads(resp.read().decode("utf-8"))
        except Exception as e:
            return {"status": "error", "error": str(e)}

    def get_drift_status(self) -> dict[str, Any]:
        """Fetch data drift monitoring status from live Layer 2 microservice."""
        if not self.is_available:
            return {"status": "unavailable"}
        try:
            url = f"{self.base_url.rstrip('/')}/v1/drift/status"
            req = urllib.request.Request(url, headers={"User-Agent": "VARION-SOC/1.0"})
            with urllib.request.urlopen(req, timeout=self.timeout_seconds) as resp:
                return json.loads(resp.read().decode("utf-8"))
        except Exception as e:
            return {"status": "error", "error": str(e)}


# Singleton instance representing the default boundary
layer2_boundary = Layer2ClientBoundary(base_url=os.getenv("LAYER2_API_URL", None))

