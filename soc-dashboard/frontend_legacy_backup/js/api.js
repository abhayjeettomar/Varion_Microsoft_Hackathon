/**
 * js/api.js
 * ---------
 * SOC Dashboard API Client
 * 
 * Interacts with the backend FastAPI endpoints:
 * - GET /api/v1/dashboard/summary (Milestone 8 Summary API)
 * - GET /api/v1/alerts/           (Milestone 2 Ingestion/List API)
 * - GET /api/v1/incidents/        (Milestone 7 Incident Management API)
 * - GET /health                   (System Health API)
 */

const API_BASE = (function () {
  // If served directly from FastAPI (port 8000), use the same origin
  if (window.location.port === "8000" || window.location.pathname.startsWith("/dashboard")) {
    return window.location.origin;
  }
  // Otherwise default to the standard FastAPI port
  return "http://127.0.0.1:8000";
})();

class SocApiClient {
  constructor(baseUrl = API_BASE) {
    this.baseUrl = baseUrl;
    this.timeoutMs = 10000;
  }

  async _fetch(endpoint, options = {}) {
    const url = `${this.baseUrl}${endpoint}`;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeoutMs);

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
        headers: {
          "Accept": "application/json",
          ...(options.headers || {}),
        },
      });

      if (!response.ok) {
        let errorDetail = `HTTP Error ${response.status}: ${response.statusText}`;
        try {
          const errorJson = await response.json();
          if (errorJson && errorJson.detail) {
            errorDetail = errorJson.detail;
          }
        } catch (_) {
          // Ignore JSON parse error on non-json error responses
        }
        throw new Error(errorDetail);
      }

      return await response.json();
    } catch (err) {
      if (err.name === "AbortError") {
        throw new Error(`Request to ${endpoint} timed out after ${this.timeoutMs / 1000}s`);
      }
      throw err;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  /**
   * Fetch comprehensive real-time dashboard summary metrics.
   * @returns {Promise<Object>} DashboardSummaryResponse
   */
  async getDashboardSummary() {
    return await this._fetch("/api/v1/dashboard/summary");
  }

  /**
   * Fetch paginated and filterable list of alerts.
   * Supports: skip, limit, severity, status, attack_type, has_incident, search, sort_by, sort_order.
   * Backwards compatible with getAlerts(skip, limit).
   * @param {Object|number} params
   * @param {number} [legacyLimit]
   * @returns {Promise<Array>} List of AlertResponse
   */
  async getAlerts(params = {}, legacyLimit = 20) {
    if (typeof params === "number") {
      params = { skip: params, limit: legacyLimit };
    }

    const query = new URLSearchParams();
    if (params.skip !== undefined) query.set("skip", params.skip);
    if (params.limit !== undefined) query.set("limit", params.limit);
    if (params.severity) query.set("severity", params.severity);
    if (params.status) query.set("status", params.status);
    if (params.attack_type) query.set("attack_type", params.attack_type);
    if (params.has_incident !== undefined && params.has_incident !== null && params.has_incident !== "") {
      query.set("has_incident", params.has_incident);
    }
    if (params.search) query.set("search", params.search);
    if (params.sort_by) query.set("sort_by", params.sort_by);
    if (params.sort_order) query.set("sort_order", params.sort_order);

    const qs = query.toString();
    return await this._fetch(`/api/v1/alerts/${qs ? `?${qs}` : ""}`);
  }


  /**
   * Fetch paginated list of security incidents.
   * @param {string|null} statusFilter - Optional: OPEN, INVESTIGATING, RESOLVED
   * @param {number} skip
   * @param {number} limit
   * @returns {Promise<Array>} List of IncidentResponse
   */
  async getIncidents(statusFilter = null, skip = 0, limit = 20) {
    let query = `skip=${skip}&limit=${limit}`;
    if (statusFilter) {
      query += `&status=${encodeURIComponent(statusFilter)}`;
    }
    return await this._fetch(`/api/v1/incidents/?${query}`);
  }

  /**
   * Fetch single security incident with all correlated alerts, comments, and audit trail.
   * @param {string} incidentId - UUID of the incident
   * @returns {Promise<Object>} IncidentResponse
   */
  async getIncident(incidentId) {
    return await this._fetch(`/api/v1/incidents/${encodeURIComponent(incidentId)}`);
  }

  /**
   * Add persistent analyst note/comment to an incident (Milestone 11).
   * @param {string} incidentId
   * @param {string} analystName
   * @param {string} comment
   * @returns {Promise<Object>} CommentResponse
   */
  async addComment(incidentId, analystName, comment) {
    return await this._fetch(`/api/v1/incidents/${encodeURIComponent(incidentId)}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        analyst_name: analystName,
        comment: comment,
      }),
    });
  }

  /**
   * Retrieve analyst comments for an incident (Milestone 11).
   * @param {string} incidentId
   * @returns {Promise<Array>} List of CommentResponse
   */
  async getComments(incidentId) {
    return await this._fetch(`/api/v1/incidents/${encodeURIComponent(incidentId)}/comments`);
  }

  /**
   * Set incident investigation verdict (Milestone 11).
   * @param {string} incidentId
   * @param {string} analystName
   * @param {string} verdict - TRUE_POSITIVE, FALSE_POSITIVE, BENIGN, UNDETERMINED
   * @returns {Promise<Object>} IncidentResponse
   */
  async setVerdict(incidentId, analystName, verdict) {
    return await this._fetch(`/api/v1/incidents/${encodeURIComponent(incidentId)}/verdict`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        analyst_name: analystName,
        verdict: verdict,
      }),
    });
  }

  /**
   * Assign or reassign incident to a SOC analyst (Milestone 11).
   * @param {string} incidentId
   * @param {string} analystName - Analyst recording the assignment
   * @param {string} assignedTo - Target analyst
   * @returns {Promise<Object>} IncidentResponse
   */
  async assignIncident(incidentId, analystName, assignedTo) {
    return await this._fetch(`/api/v1/incidents/${encodeURIComponent(incidentId)}/assignment`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        analyst_name: analystName,
        assigned_to: assignedTo,
      }),
    });
  }

  /**
   * Retrieve audit history events for an incident (Milestone 11).
   * @param {string} incidentId
   * @returns {Promise<Array>} List of AuditEventResponse
   */
  async getAuditHistory(incidentId) {
    return await this._fetch(`/api/v1/incidents/${encodeURIComponent(incidentId)}/audit`);
  }

  /**
   * Check backend health and milestone status.
   * @returns {Promise<Object>} Health response
   */
  async getHealth() {
    return await this._fetch("/health");
  }

  /**
   * Retrieve comprehensive system health and Layer 2 integration status (Milestone 12).
   * @returns {Promise<Object>} SystemHealthResponse
   */
  async getSystemHealth() {
    return await this._fetch("/api/v1/system/health");
  }
}

// Export singleton instance
window.SocApi = new SocApiClient();

