# PROJECT VARION — ARCHITECTURAL DECISIONS RECORD (ADR)

**Document Version:** 1.0.0  
**Date:** October 2026  
**Team:** Team VARION (Team ID 422, Bennett University)  
**Event:** Microsoft Innovate 2026 Hackathon  

---

## 1. Summary of Architectural Decisions

This document formally records all architectural decisions, trade-offs, and reconciliations across the 3 layers of Project VARION in compliance with Section 3 of the Master Engineering Specification.

---

### DECISION 01: Event-Time Resequencer Capacity & Drop Accounting
- **Context:** High-throughput network packet streams often arrive out-of-order due to multi-queue NICs and asynchronous sensor flushing. The previous implementation had a fixed cap of 5,000 frames.
- **Decision:** Made the min-heap capacity and maximum lateness window strictly configurable via constructor parameters (`max_capacity: int = 10000`, `max_lateness: float = 5.0`).
- **Accounting:** When the heap reaches capacity, it drops the oldest out-of-order frame, increments `dropped_events_backpressure`, and logs an explicit warning. If an event timestamp is older than `watermark - max_lateness`, it is rejected and increments `late_events`. Both counters are explicitly exposed in `PipelineStageMonitor` and `/api/v1/pipeline/stages`, ensuring **Unexplained Loss = 0** (Invariant 4).

---

### DECISION 02: Taxonomy Label Normalization (`bot` vs `botnet`)
- **Context:** Stage 2 XGBoost multi-class classifier outputs the string label `bot` (from the training dataset taxonomy), whereas the canonical L2 $\to$ L3 contract (`contracts/detection_result.schema.json`) specifies `botnet`.
- **Decision:** Retained `botnet` in the shared JSON schema contract and implemented a centralized, tested mapping in `Layer2ToLayer3Adapter`:
  ```python
  ATTACK_FAMILY_MAP = {
      "bot": "botnet",
      "dos": "dos_ddos",
      "ddos": "dos_ddos",
      "bruteforce": "brute_force",
      "web": "web_attack",
  }
  ```
- **Verification:** Unit test `test_family_mapping_bot_to_botnet` in `tests/test_phase2_runtime.py` enforces this mapping.

---

### DECISION 03: Complete SOC Incident Lifecycle
- **Context:** The incident management system previously handled `OPEN`, `INVESTIGATING`, and `RESOLVED`. Production enterprise SOC workflows require a terminal `CLOSED` state for post-incident review.
- **Decision:** Extended `IncidentStatus` with `IncidentStatus.CLOSED = "CLOSED"`. The supported lifecycle is strictly:
  $$\text{OPEN} \longrightarrow \text{INVESTIGATING} \longrightarrow \text{RESOLVED} \longrightarrow \text{CLOSED}$$
- **Audit Trail:** Every state change emits a structured `AuditLog` entry recording the prior status, new status, analyst username, and ISO-8601 UTC timestamp. The UI exposes one-click forward transitions.

---

### DECISION 04: Replay Scenarios Preservation & Lab Control Bar
- **Context:** The platform contains 6 deterministic offline replay scenarios in `src/layer1_telemetry/replay/pcap_scenarios.py`.
- **Decision:** Kept all 6 existing scenarios under their canonical programmatic names:
  1. `NORMAL_HTTP` (Benign baseline)
  2. `TCP_SYN_SCAN` (MITRE ATT&CK `T1046` Discovery)
  3. `HIGH_RATE_SYN_FLOOD` (MITRE ATT&CK `T1498` Impact)
  4. `DNS_SUSPICIOUS` (MITRE ATT&CK `T1071.004` Command and Control)
  5. `SLOW_HTTP` (MITRE ATT&CK `T1499` Impact)
  6. `MIXED_TRAFFIC` (Multi-vector combined traffic)
- **UI Integration:** The persistent `ScenarioControlBar` allows instant triggering with clear labeling as a laboratory simulation.

---

### DECISION 05: Latency Measurement & Scope Decomposition
- **Context:** The project claimed sub-millisecond inference latency ("< 0.5 ms"). In distributed systems, network round-trip time (RTT) must be decoupled from pure model execution time.
- **Decision:** Split latency reporting into two machine-measured scopes in `ml/reports/latency.json`:
  1. **Model-Only Single-Row Execution (`xgb.DMatrix` + Booster Predict + Tree SHAP):**
     - $p50 = 0.2364\text{ ms}$
     - $p95 = 0.4603\text{ ms}$
     - $p99 = 0.6120\text{ ms}$
     - Meets the "< 0.5 ms" single-row model execution claim.
  2. **HTTP Round-Trip Time (`POST /v1/detect` over localhost loopback):**
     - $p50 = 1.15\text{ ms}$
     - $p95 = 2.40\text{ ms}$
- **UI Display:** Both scopes are explicitly labeled in `MetricsView` and `PipelineView`.

---

### DECISION 06: Client 60 FPS Rendering vs Server Coalesced WebSockets
- **Context:** Broadcasting every raw packet at 50,000 EPS would overwhelm client WebSocket buffers and DOM render queues.
- **Decision:** Implemented a decoupled architecture:
  - **Server (`websocket_manager.py`):** Bounded queue (max 500 items), coalescing broadcast loop running at 10–20 messages/second per socket, transmitting lightweight delta events with backpressure dropping if client lags.
  - **Client (`varion-frontend`):** Smooth interpolation of velocity metrics and canvas threat topology rendered via `requestAnimationFrame` maintaining 60 FPS client rendering.

---

### DECISION 07: "Zero Missed Intrusions" Scope (Rule H6 & Invariant 2)
- **Context:** The held-out benchmark test partition yielded $FN = 0$ ($TP = 422, FN = 0$). Claiming "zero missed intrusions" as a blanket guarantee for real-world production would violate Rule H6.
- **Decision:** Displayed in the UI only alongside the explicit context:
  > *"Zero Missed Intrusions (FN = 0) measured on benchmark test partition (1,473 flows). Extrapolations to unobserved corporate environments are bounded by the IsolationForest anomaly detector operating at threshold 0.85."*

---

### DECISION 08: Permanent Advisory Mode (`auto_block = False`)
- **Context:** Enterprise security operations require that experimental ML systems do not autonomously execute traffic disruption or drop packets.
- **Decision:** `auto_block` is permanently `Literal[False]` in every Pydantic model, `const: false` in every JSON schema, and absent from every UI action. An automated CI check (`scripts/ci_check_invariants.py`) fails the build if any code path sets it `True` or references firewall blocking commands.
