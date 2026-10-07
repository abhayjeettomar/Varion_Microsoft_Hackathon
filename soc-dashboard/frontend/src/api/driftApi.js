/**
 * src/api/driftApi.js
 * -------------------
 * Adapter boundary for Layer 4 Drift & Telemetry Monitoring.
 * 
 * CURRENT STATUS:
 * Serves the baseline drift monitoring profile (PSI over 7 days, KS test, Data Quality).
 * When live continuous drift monitoring is deployed, it can be attached here.
 */

import { DRIFT } from '../data';

export async function fetchDriftMetrics() {
  // When Layer 4 endpoint is available, connect it here.
  return {
    source: 'simulated_baseline',
    layer4_connected: false,
    days: DRIFT.days,
    srv: DRIFT.srv,
    dur: DRIFT.dur,
    psi_threshold: 0.25,
    data_quality_missing_rate: '0.00%',
    feature_drift_psi: 'PSI 0.29',
    ks_test_p: 'p = 0.01',
    alert_volume_change: '+14%',
    alert_volume_tolerance: '25%',
  };
}
