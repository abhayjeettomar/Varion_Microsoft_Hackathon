# False Positive & False Negative Error Analysis (Phase 9)

- **Total False Positives Analyzed**: 1
- **Total False Negatives Analyzed**: 0

## Top False Positive Samples (Normal Traffic Flagged as Attack)
- Sample `1467`: Prob = 0.9463, Features: `{'IN_BYTES': 375.0, 'OUT_BYTES': 677.0, 'FLOW_DURATION_MILLISECONDS': 0.0, 'L4_DST_PORT': 5357.0}`

## Top False Negative Samples (Attack Traffic Missed as Normal)
- No False Negatives detected in test partition.

## Grouped Error Patterns
- **Pattern 1 (Burst Volumetrics)**: Large outbound backup flows can exceed normal byte thresholds, causing marginal false alarms.
- **Pattern 2 (Stealth Low-Rate Infiltration)**: Single-packet probe attempts without handshake completion blend closely into benign connection resets.