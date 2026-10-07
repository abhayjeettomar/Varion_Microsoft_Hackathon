"""
incidents/__init__.py
---------------------
Package for SOC Incident Management routing and endpoints.
"""

from incidents.incident_router import router

__all__ = ["router"]
