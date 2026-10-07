/**
 * src/api/incidentsApi.js
 * -----------------------
 * API service for Incident Management, Verdicts, and Feedback.
 * Communicates with Person 3 endpoints:
 *   - GET   /api/v1/incidents/
 *   - PATCH /api/v1/incidents/{id}/status
 *   - PATCH /api/v1/incidents/{id}/verdict
 *   - POST  /api/v1/incidents/{id}/comments
 */

import { apiRequest } from './client';

export async function fetchIncidents(status = null) {
  const qs = status ? `?status=${encodeURIComponent(status)}` : '';
  return await apiRequest(`/api/v1/incidents/${qs}`);
}

export async function updateIncidentStatus(incidentId, newStatus) {
  return await apiRequest(`/api/v1/incidents/${encodeURIComponent(incidentId)}/status?new_status=${encodeURIComponent(newStatus)}`, {
    method: 'PATCH',
  });
}

export async function setIncidentVerdict(incidentId, analystName, verdict) {
  return await apiRequest(`/api/v1/incidents/${encodeURIComponent(incidentId)}/verdict`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      analyst_name: analystName,
      verdict: verdict,
    }),
  });
}

export async function addIncidentComment(incidentId, analystName, comment) {
  return await apiRequest(`/api/v1/incidents/${encodeURIComponent(incidentId)}/comments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      analyst_name: analystName,
      comment: comment,
    }),
  });
}
