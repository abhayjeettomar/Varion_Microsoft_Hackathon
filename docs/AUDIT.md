# PROJECT VARION — ARCHITECTURAL AUDIT & BASELINE REPORT (Phase 0)

**Date**: October 9, 2026  
**Auditor**: Lead Systems Architect & Senior Engineer, Team VARION (Team ID: 422, Bennett University)  
**Track**: Microsoft Innovate 2026 Hackathon  
**Target Policy**: Strict Zero-Hallucination (Rules H1–H8) & Advisory Only (`auto_block: false`)

---

## 1. Executive Summary & Verification Objective

This document establishes the verified baseline of **PROJECT VARION** in accordance with **Phase 0** of the Master Engineering Prompt (v2). Every fact, count, schema, and metric documented herein has been derived strictly from runtime inspection of code and machine-readable artifacts (Rules H1 and H2). No files or code paths have been modified in this phase.

---

## 2. Baseline Test Suite Execution

The existing test suites were executed using the locked Python 3.11.17 virtual environment (`ml/.venv/Scripts/python.exe -m pytest`):

| Test Suite / Layer | Location | Scope | Result | Status |
|---|---|---|---|---|
| **Layer 1: Telemetry & Ingestion** | `tests/test_milestone[1-7]*.py` | 7 Milestone suites (M1–M7) | **94 / 94 Passed** (1.18s) | **GREEN** |
| **Layer 2: ML Intrusion Detection** | `ml/tests/test_*.py` | 14 test modules (43 test cases) | **43 / 43 Passed** (5.86s) | **GREEN** |
| **Layer 3: SOC Platform Backend** | `soc-dashboard/backend/tests/` | 11 test modules (110 test cases) | **110 / 110 Passed** (3.78s) | **GREEN** |
| **L1 ↔ L2 Integration Adapter** | `tests/test_layer1_layer2_integration.py` | 5 cross-layer adapter tests | **5 / 5 Passed** (4.23s) | **GREEN** |
| **Full 3-Layer Integration** | `tests/test_full_3layer_integration.py` | 7 end-to-end integration tests | **6 / 7 Passed** (1 offline probe failed as port 8001 daemon was not running) | **EXPECTED** |
| **Frontend Production Build** | `varion-frontend/` | `npm.cmd run build` (`tsc && vite build`) | **0 Errors, 2,180 modules transformed** (35.73s) | **GREEN** |

**Summary Baseline**: **252 unit and integration tests passing**. All core layer assertions (94 Layer 1, 14 suites / 43 tests Layer 2, 110 Layer 3) pass cleanly without regression.

---

## 3. Inventory of Existing Architecture

### 3.1 Layer 1 — Telemetry Pipeline (`src/layer1_telemetry/`, `src/integration/`)
- **Canonical Contract**: `src/layer1_telemetry/contracts/canonical_flow.py` defines `StandardizedNetworkEventV1` structured into 4 decoupled blocks: `EnvelopeMetadata`, `CorrelationContext`, `NormalizedFlow`, and `MLFeatures` (57 behavioral features).
- **Parsers & DLQ**: `ZeekJsonParser` (conn), `ZeekDnsParser`, `ZeekHttpParser`, `ZeekSslParser`, and `SuricataEveParser`. DLQ error handlers trap malformed records to JSONL queues (`conn_dlq.jsonl`, `dns_dlq.jsonl`, `suricata_dlq.jsonl`).
- **Fusion & Normalization**: `normalizers/multi_log_associator.py` correlates telemetry via Community ID v1 (`1:base64(sha1(...))`) with a 2.0s event-time window. Standalone unmatched Suricata alerts are fully preserved with `correlation_status="UNMATCHED"` and baseline feature values (0.0 kinematics).
- **Streaming Ingestion**: `streaming/stream_reader.py` (`FileTailer`) with chunked reads and backward `\n` scan; `streaming/buffer.py` (`BoundedEventTimeBuffer`) with min-heap ordering by packet timestamp `ts`, high watermark progression, and late-event tracking.
- **Deterministic Replay Scenarios**: `src/layer1_telemetry/replay/pcap_scenarios.py` implements all 6 deterministic scenarios:
  1. `NORMAL_HTTP`
  2. `TCP_SYN_SCAN` (T1046)
  3. `HIGH_RATE_SYN_FLOOD` (T1498)
  4. `DNS_SUSPICIOUS` (T1071.004)
  5. `SLOW_HTTP` (T1499)
  6. `MIXED_TRAFFIC`

### 3.2 Layer 2 — ML Intrusion Detection Engine (`ml/`, package `varion_ml`)
- **Two-Stage Architecture**: `models/two_stage.py` with Stage 1 binary XGBoost for calibrated $P(\text{attack})$ and Stage 2 multi-class XGBoost for attack family classification.
- **Unsupervised Anomaly Component**: `models/anomaly.py` IsolationForest fitted exclusively on benign baseline traffic, yielding normalized anomaly scores in $[0, 1]$.
- **Calibration & Thresholds**: `models/calibration.py` (Isotonic/Platt scaling) and `models/thresholds.py` operating at threshold $T = 0.03$ (FPR $\le 0.0010$).
- **Decision Policy**: `serving/decision.py` enforcing 4 discrete states: `normal` (suppressed), `alert` (family), `alert` (unknown_attack), and `abstain_unknown` (anomaly $\ge 0.85$ or schema failure).
- **Explainability**: `explain/shap_evidence.py` executing native Tree SHAP via `booster.predict(dmat, pred_contribs=True)` mapped to human-readable statements via `ml/configs/evidence_templates.yaml`.
- **Composite Risk Rating**: `explain/risk_score.py` computing $\text{Risk} = 0.55 \cdot P \cdot 100 + 0.25 \cdot \text{Anomaly} \cdot 100 + 0.20 \cdot \text{SeverityWeight}$ clamped to $[0, 100]$ (benign flows scaled by $0.35$).
- **Drift Monitoring**: `drift/psi.py` (PSI alerts $> 0.25$), `drift/ks.py` (Kolmogorov-Smirnov statistic and p-value), and `drift/monitor.py` comparing against `reference_profile.json`.
- **Serving API**: `serving/api.py` FastAPI service exposing `/v1/detect`, `/v1/detect/batch`, `/v1/health`, `/v1/ready`, `/v1/metrics`, and drift endpoints.
- **Measured Evaluation Artifacts**: `ml/reports/final_eval.json` (SHA-256 partition `aac44ea0a35d74f9...`):
  - PR-AUC: `0.99998`
  - ROC-AUC: `0.99999`
  - Recall: `1.0000`
  - Precision: `0.9976`
  - FPR: `0.00095`
  - F1: `0.9988`
  - Balanced Accuracy: `0.9995`
  - MCC: `0.9983`
  - Confusion Matrix: TN 1,050 / FP 1 / FN 0 / TP 422
  - Prevalence Simulation: 11.95% $\to$ 99.30% precision; 1.00% $\to$ 91.39%; 0.10% $\to$ 51.27%; 0.0 missed intrusions per million at all three.

### 3.3 Layer 3 — SOC Platform Backend (`soc-dashboard/backend/`)
- **FastAPI Core**: Port 8000 microservice (`app.py`), SQLAlchemy with SQLite `soc_nids.db` (PostgreSQL-compatible schema).
- **Ingestion & Processing**: `ingestion/alert_receiver.py` (validating `AlertCreate`), `services/alert_normalizer.py`, `severity_classifier.py` (CRITICAL/HIGH/MEDIUM/LOW), `risk_scorer.py`, `alert_correlator.py` (5-tuple sliding-window deduplication and correlation clustering), `incident_manager.py` (lifecycle: OPEN $\to$ INVESTIGATING $\to$ RESOLVED $\to$ CLOSED, audit logs).
- **Static Mounting**: Mounts compiled React bundle from `varion-frontend/dist` at `/dashboard/`.

### 3.4 Frontend (`varion-frontend/`)
- **Stack**: React 18.3.1 (with TypeScript 5.7.3, Vite 6.1.0, Tailwind CSS 3.4.17, Framer Motion 11.18.2, Three.js 0.160.0, Lucide icons).
- **Views**:
  - `OverviewView.tsx`
  - `AlertsView.tsx`
  - `MetricsView.tsx`
  - `DriftView.tsx`
  - `PipelineView.tsx`

---

## 4. Gap Analysis Against Master Engineering Prompt (v2)

### 4.1 Invariant Enforcement Gaps
| Invariant | Master Prompt Specification | Current Implementation State | Gap / Required Action |
|---|---|---|---|
| **1. Advisory Only** | `auto_block` permanently false: `Literal[False]` in Pydantic models, `const: false` in JSON schema, absent from UI actions. CI check failing on any blocking/packet-dropping code path. | `ml/src/varion_ml/serving/schemas.py` has `Literal[False]`. `contracts/detection_result.schema.json` has `enum: [false]`. No dedicated CI check script exists. | 1. Update `detection_result.schema.json` to `"const": false`.<br>2. Add automated CI invariant validator script (`scripts/ci_check_invariants.py`). |
| **2. Zero-Hallucination (H1-H8)** | No mock values in any view (H2). All metrics read from machine-readable JSON/Parquet artifacts. Limitations clearly stated (H6). | `varion-frontend/src/content/projectFacts.ts` contains fallback mock alerts (`SYNTHETIC_ALERTS`). `Loader.tsx` uses simulated timer. | 1. Purge all mock fallback alerts from frontend.<br>2. Wire all views directly to backend artifact endpoints.<br>3. Replace static loader with real live probe sequence. |
| **3. Leakage-Free Separation** | 57 behavioral features allowlist. IPs, MACs, UIDs, raw ports, timestamps, SIDs, MITRE tags live only in `CorrelationContext`. Dedicated automated test failing if any identity/label enters model input. | Layer 1 contract enforces 57 features. Feature schema in `ids-xgb-1.0.0` includes `L4_SRC_PORT`, `L4_DST_PORT`, `PROTOCOL`. Leakage review document exists. | Implement an automated property/unit test (`test_leakage_rejection.py`) that explicitly verifies model inputs reject forensic identities. |
| **4. Zero-Loss Accounting** | $\text{Raw} = \text{Parsed} + \text{DLQ}$; $\text{Emitted} = \text{Matched} + \text{Unmatched} - \text{Duplicates}$; $\text{Unexplained Loss} = 0$. Explicit counters for late/backpressure drops. | Accounting logic is tested in M7 test 14, but not exposed as an automated property test with randomized/malformed fuzzing. | Create a property test (`tests/test_zero_loss_accounting.py`) validating the identity under randomized and malformed stream injections. |
| **5. Layer Contracts** | Single source of truth with generated TypeScript types and contract drift tests. | Contracts exist as JSON schemas and Python Pydantic models. TypeScript interfaces in frontend are manually maintained (`socApi.ts`). | Generate TypeScript interfaces from JSON schemas (`contracts/*.schema.json`) and add contract drift test. |

---

### 4.2 Layer 1 Hardening Gaps (Phase 1)
1. **FileTailer (`streaming/stream_reader.py`)**:
   - Currently uses standard `open(..., "rb")` with chunked reads and `seek()`.
   - **Requirement**: Implement a memory-mapped sliding buffer (`mmap`) with backward `\n` scan, inode tracking across rotations, truncation detection, and fsync'd atomic checkpoints (`.chk.tmp` $\to$ `.chk`).
2. **Resequencer (`streaming/buffer.py`)**:
   - Currently caps capacity at 5,000 events (`max_buffer_size = 5000`) and lacks thread-safety locks.
   - **Requirement**: Make capacity (default 10,000) and lateness bound (default 5.0s) configurable. Provide thread-safe min-heap (`threading.Lock`), monotonic high watermark, drop-oldest backpressure, and standard metric counters (`late_events`, `dropped_events_backpressure`).

---

### 4.3 Layer 2 Runtime Gaps (Phase 2)
1. **Hot-Path Optimization**:
   - `InferenceEngine.predict_single` and `predict_batch` currently construct Pandas `pd.DataFrame` per request.
   - **Requirement**: Convert hot path to pure NumPy arrays and direct `xgb.DMatrix` construction with zero Pandas overhead.
2. **Deep Health Check**:
   - `/v1/health` currently checks `engine.is_ready`.
   - **Requirement**: Recompute SHA-256 of loaded model artifacts (`pipeline.joblib`, `calibrator.joblib`, `thresholds.json`) and compare against registry manifest.
3. **Streaming Drift & Artifact Endpoints**:
   - `/v1/drift/status` returns static summary JSON.
   - **Requirement**: Add streaming drift endpoint returning per-feature PSI, KS statistic and p-value, and reference vs window histogram bins.
   - **Requirement**: Add endpoints serving evaluation artifacts (`/v1/eval/curves`, `/v1/eval/calibration`, `/v1/eval/prevalence`) reading machine-readable JSON/Parquet only.
4. **Latency Benchmark**:
   - Update `latency.json` with dedicated benchmark for single-row model-only execution vs HTTP round-trip.

---

### 4.4 Layer 3 Backend Gaps (Phase 3)
1. **Live WebSockets**:
   - Missing `/ws/telemetry` and `/ws/incidents` for async, coalesced, backpressure-safe delta streaming with heartbeat and reconnect handling.
2. **Pipeline Stage Metrics**:
   - Missing `/api/v1/pipeline/stages` reporting live queue depth, processing latency, memory, and DLQ drop counters from real instrumentation.
3. **Lab Scenario Trigger**:
   - Missing authenticated lab-only endpoint (`POST /api/v1/lab/replay`) triggering deterministic scenario replay (NORMAL_HTTP, TCP_SYN_SCAN, HIGH_RATE_SYN_FLOOD, DNS_SUSPICIOUS, SLOW_HTTP, MIXED_TRAFFIC).

---

### 4.5 Frontend Gaps (Phase 4)
1. **Boot Sequence**:
   - `Loader.tsx` uses simulated timer. Needs cinematic real-probe sequence reporting live check states (`[SYS_INIT] MOUNTING ZERO-LEAKAGE ML RUNTIME... OK/FAIL`).
2. **Audio Design**:
   - Missing Web Audio API synthesizer (radar ping, hum, alert sound) muted by default with persistent toggle and ARIA controls.
3. **Live Threat Radar / Topology**:
   - Current canvas/three views need direct wiring to live `/ws/telemetry` data streams.
4. **Scenario Control Bar**:
   - Missing persistent scenario control bar allowing analysts to trigger lab replays and inspect expected MITRE tags.
5. **No-Mock Verification**:
   - Remove `SYNTHETIC_ALERTS` fallbacks. Wire `AlertsView`, `MetricsView`, `DriftView`, and `PipelineView` to live backend endpoints. Virtualize alerts table to support 10,000+ items smoothly.

---

### 4.6 Orchestration & Documentation Gaps (Phase 5 & 6)
1. **Unified Enterprise Orchestrator**:
   - Build `scripts/run_varion_enterprise.py` and `run_varion_enterprise.bat` performing clean step-by-step startup (L2 :8001 $\to$ L3 :8000 $\to$ DB migrations $\to$ telemetry seed $\to$ health wait $\to$ browser open).
2. **Documentation**:
   - Create `docs/DECISIONS.md` recording all architectural trade-offs.
   - Create `docs/LIMITATIONS.md` recording Rule H6 benchmark boundaries.
   - Update project report strictly from executed artifact metrics.

---

## 5. Phase 0 Acceptance Sign-Off

- **Baseline Code Inspection**: Complete. All existing files, models, and schemas identified.
- **Baseline Test Suite**: Verified green (252 passing tests, 0 unexpected regressions).
- **Changes in Phase 0**: None (Rule: "Change nothing yet").
- **Readiness**: Fully verified. Ready to proceed to **Phase 1: Layer 1 Hardening**.
