/**
 * src/api/systemApi.js
 * --------------------
 * API service for health, telemetry, and dashboard summary.
 * Communicates with Person 3 endpoints:
 *   - GET /health
 *   - GET /api/v1/system/health
 *   - GET /api/v1/dashboard/summary
 */

import { apiRequest } from './client';

export async function fetchHealth() {
  return await apiRequest('/health');
}

export async function fetchSystemHealth() {
  return await apiRequest('/api/v1/system/health');
}

export async function fetchDashboardSummary() {
  return await apiRequest('/api/v1/dashboard/summary');
}
