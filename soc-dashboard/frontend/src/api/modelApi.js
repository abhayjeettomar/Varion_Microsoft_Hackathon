/**
 * src/api/modelApi.js
 * -------------------
 * Adapter boundary for Layer 2 ML Model Metrics.
 * 
 * CURRENT STATUS:
 * Person 2 / Layer 2 ML Detection API is pending final contract delivery.
 * This adapter serves the validation benchmark metrics (CICIDS2017 & UNSW-NB15)
 * and can be seamlessly switched to a live endpoint once Layer 2 is integrated.
 */

import { BASE, prAuc, sweep, confusion, prCurve, N } from '../data';

export async function fetchModelMetrics(threshold = 0.8) {
  // When Person 2 provides the final endpoint (e.g. /api/v1/layer2/metrics),
  // uncomment the API call below:
  // try {
  //   return await apiRequest(`/api/v1/layer2/metrics?threshold=${threshold}`);
  // } catch (err) { ... fallback ... }

  return {
    source: 'validation_benchmark',
    layer2_connected: false,
    dataset: 'CICIDS2017 & UNSW-NB15 Validation Sets',
    threshold,
    pr_auc: prAuc(),
    confusion: confusion(threshold),
    sweep: sweep(),
    pr_curve: prCurve(),
    baselines: BASE,
    sample_size: N,
    latency_ms: 7.4,
  };
}
