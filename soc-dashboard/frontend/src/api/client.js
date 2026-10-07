/**
 * src/api/client.js
 * -----------------
 * Unified HTTP fetch client for Person 3 SOC Backend.
 * Handles base URL configuration, timeouts, JSON parsing, and error formatting.
 */

const API_BASE = (function () {
  const envUrl = import.meta.env.VITE_API_BASE_URL;
  if (envUrl !== undefined && envUrl !== '') {
    return envUrl.replace(/\/+$/, '');
  }
  // If served directly from port 8000 (FastAPI), use same origin
  if (typeof window !== 'undefined' && window.location.port === '8000') {
    return window.location.origin;
  }
  // Otherwise default to empty string so proxy or relative requests work
  return '';
})();

export async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000);

  try {
    const res = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        'Accept': 'application/json',
        ...(options.headers || {}),
      },
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      let detail = `HTTP Error ${res.status}: ${res.statusText}`;
      try {
        const errorJson = await res.json();
        if (errorJson && errorJson.detail) {
          detail = typeof errorJson.detail === 'string'
            ? errorJson.detail
            : JSON.stringify(errorJson.detail);
        }
      } catch (_) {}
      throw new Error(detail);
    }

    return await res.json();
  } catch (err) {
    clearTimeout(timeoutId);
    if (err.name === 'AbortError') {
      throw new Error(`Request to ${endpoint} timed out after 10s`);
    }
    throw err;
  }
}
