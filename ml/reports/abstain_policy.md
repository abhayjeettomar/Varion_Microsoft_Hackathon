# Anti-Hallucination Decision & Abstain Policy Analysis (Phase 10)

## Policy Configuration Parameters
- **Operating Decision Threshold**: `0.03`
- **Minimum Family Confidence**: `0.6`
- **OOD Anomaly Score Threshold**: `0.85`

## Validation Traffic Decision Breakdown
- **Total Flows Evaluated**: 1,472
- **Normal Traffic Suppressed**: 910 (61.82%)
- **Intrusions Alerted**: 18 (1.22%)
- **Abstain Unknown (OOD/Corrupt)**: 544
- **Alerts Assigned to `unknown_attack`**: 0
- **System Coverage**: **63.04%**

## Zero-Day Quarantined Attack Traffic Behavior
- **Total Zero-Day Flows**: 186
- **Safely Flagged as `abstain_unknown`**: 28
- **Anti-Hallucination Compliance**: Out-of-distribution traffic with ambiguous signatures is never forced into an incorrect attack class.