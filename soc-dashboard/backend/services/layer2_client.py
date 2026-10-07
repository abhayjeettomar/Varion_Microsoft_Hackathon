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

from typing import Any, Optional


class Layer2IntegrationStatus:
    """Standardized operational states for Layer 2 ML integration."""
    NOT_CONFIGURED      = "NOT_CONFIGURED"
    PENDING_INTEGRATION = "PENDING_INTEGRATION"
    CONNECTED           = "CONNECTED"          # Reserved for future confirmed integration
    UNAVAILABLE         = "UNAVAILABLE"        # Reserved for future downtime monitoring


class Layer2ClientBoundary:
    """
    Integration boundary representing the Person 2 ML detection service.

    In Milestone 12, this class serves as an integration stub and health reporter.
    Core Person 3 SOC functionality operates in standalone mode without requiring
    an active Layer 2 upstream service.
    """

    def __init__(
        self,
        base_url: Optional[str] = None,
        timeout_seconds: float = 5.0,
    ):
        self.base_url = base_url
        self.timeout_seconds = timeout_seconds
        # Truthful initial state: integration is pending final contract delivery
        self._status = (
            Layer2IntegrationStatus.NOT_CONFIGURED
            if not self.base_url
            else Layer2IntegrationStatus.PENDING_INTEGRATION
        )

    @property
    def status(self) -> str:
        """Return the current integration status."""
        return self._status

    @property
    def is_configured(self) -> bool:
        """Return whether a Layer 2 connection base URL is configured."""
        return bool(self.base_url)

    @property
    def is_available(self) -> bool:
        """
        Check if Layer 2 is reachable.
        Always returns False in M12 since Layer 2 is not yet deployed/available.
        """
        return False

    def get_status_report(self) -> dict[str, Any]:
        """
        Provide a truthful status report for the System Health dashboard.
        """
        return {
            "status": self.status,
            "configured": self.is_configured,
            "available": self.is_available,
            "message": (
                "Layer 2 ML Detection API integration is pending final contract "
                "delivery from Person 2. Standalone SOC operations are fully functional."
            ),
            "boundary_ready": True,
            "base_url": self.base_url or "Not configured",
        }


# Singleton instance representing the default boundary
layer2_boundary = Layer2ClientBoundary()
