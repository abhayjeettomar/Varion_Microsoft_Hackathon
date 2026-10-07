/**
 * src/api/alertsApi.js
 * --------------------
 * API service for querying and ingesting security alerts.
 * Communicates with Person 3 endpoints:
 *   - GET  /api/v1/alerts/
 *   - POST /api/v1/alerts/ingest
 */

import { apiRequest } from './client';

/**
 * Fetch list of alerts from the database with optional filtering.
 */
export async function fetchAlerts(params = {}) {
  const query = new URLSearchParams();
  if (params.skip !== undefined) query.set('skip', params.skip);
  if (params.limit !== undefined) query.set('limit', params.limit);
  if (params.severity) query.set('severity', params.severity);
  if (params.status) query.set('status', params.status);
  if (params.attack_type) query.set('attack_type', params.attack_type);
  if (params.has_incident !== undefined) query.set('has_incident', params.has_incident);
  if (params.search) query.set('search', params.search);
  if (params.sort_by) query.set('sort_by', params.sort_by);
  if (params.sort_order) query.set('sort_order', params.sort_order);

  const qs = query.toString();
  return await apiRequest(`/api/v1/alerts/${qs ? '?' + qs : ''}`);
}

/**
 * Ingest a new security alert into Person 3's pipeline.
 * Validates against AlertCreate, normalizes, classifies, correlates, and persists to DB.
 */
export async function ingestAlert(alertPayload) {
  return await apiRequest('/api/v1/alerts/ingest', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(alertPayload),
  });
}
