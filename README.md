# Project VARION: Enterprise ML-NIDS & Cyber Command Platform
**Microsoft Innovate 2026 Hackathon | Team VARION (Team ID: 422, Bennett University)**

---

## ⚡ Quick Start: One-Command Enterprise Launch

Launch the entire 3-layer platform (Layer 1 Telemetry, Layer 2 ML Engine, Layer 3 SOC Console, and React 19 Frontend) with a single command:

```cmd
run_varion_enterprise.bat
```

Or via Python:
```bash
python scripts/run_varion_enterprise.py
```

### Access Endpoints:
- **Cyber Command SOC Console:** [http://127.0.0.1:8000/dashboard/](http://127.0.0.1:8000/dashboard/)
- **SOC REST API Swagger UI:** [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)
- **Layer 2 ML Inference Engine Docs:** [http://127.0.0.1:8001/docs](http://127.0.0.1:8001/docs)
- **Pipeline Stages & Zero-Loss Ledger:** [http://127.0.0.1:8000/api/v1/pipeline/stages](http://127.0.0.1:8000/api/v1/pipeline/stages)

### Enforced Invariants (Verified in CI):
1. **Advisory Only:** `auto_block` is permanently `False` (`Literal[False]`, `const: false`). Zero automated packet dropping or traffic disruption.
2. **Zero-Hallucination (Rules H1–H8):** All metrics load from machine-readable JSON/Parquet artifacts. Zero mock values.
3. **Leakage-Free Separation:** 40 behavioral features with zero identity (IP, MAC, UID, timestamp) fields in model matrices.
4. **Zero-Loss Accounting:** Ingested = Parsed + DLQ; Standardized Emitted = Matched + Standalone Unmatched - Dups; Unexplained Loss = 0.

Run the automated CI check suite:
```bash
python scripts/ci_check_invariants.py
```

---

## Layer 1: Network & Telemetry Architecture

Varion is an enterprise-grade Machine Learning Network Intrusion Detection System (ML-NIDS). This repository houses **Layer 1: Network & Telemetry**, which transforms raw network traffic (PCAP / Live Telemetry) into standardized, leakage-free, ML-ready network events while preserving complete provenance and forensic context for SOC investigation and threat hunting.

---

### Conceptual Architecture: Live Telemetry vs. Benchmark Datasets

```
   [LIVE NETWORK TRAFFIC]                       [BENCHMARK DATASETS]
       (PCAP / Interfaces)                   (CIC-IDS2017, UNSW-NB15, ...)
              │                                           │
       ┌──────┴──────┐                                    ↓
       ↓             ↓                             DATASET ADAPTER
     ZEEK         SURICATA                                │
       │             │                             LABEL NORMALIZATION
  behavioral     signatures                               │
   telemetry      + alerts                         FEATURE MAPPING
       │             │                                    │
       └──────┬──────┘                            LEAKAGE VALIDATION
              ↓                                           │
       COMMUNITY ID (v1)                            QUALITY REPORT
              ↓                                           │
       EVENT FUSION                                ML DATASET CONTRACT
              ↓                                           │
  ┌───────────┴───────────┐                               ↓
  ↓                       ↓                          PROCESSED SPLITS
ML FEATURES         SOC CONTEXT                  (train, val, test .jsonl)
(57 Features)     (Forensic 5-Tuple,                      │
  │                Protocols, SIDs)                       │
  └───────────────────────┬───────────────────────────────┘
                          ↓
                [Layer 2: ML Engine]
```

---

### Milestone 4: Dataset Ground-Truth Annotation Pipeline

Milestone 4 establishes a formal bridge between benchmark intrusion detection datasets and the `StandardizedNetworkEventV1` schema contract. It provides supervised labels and training splits without modifying the live sensor architecture.

```
              BENCHMARK DATASET
                     ↓
               DATASET ADAPTER
                     ↓
             LABEL NORMALIZATION
                     ↓
              FEATURE MAPPING
                     ↓
            LEAKAGE VALIDATION
                     ↓
             QUALITY REPORT
                     ↓
             ML DATASET CONTRACT
                     ↓
                LAYER 2 ML
```

---

### Supported Benchmark Datasets

| Dataset | Origin | Formats | Ingested Attack Categories | Adapter Class |
| :--- | :--- | :--- | :--- | :--- |
| **CIC-IDS2017** | Canadian Institute for Cybersecurity (UNB) | CSV / PCAP | PortScan, DoS, DDoS, Brute Force (FTP/SSH), Web Attacks, Botnet, Infiltration, Heartbleed | `CicIds2017Adapter` |
| **UNSW-NB15** | Australian Defence Force Academy | CSV / PCAP | Fuzzers, Analysis, Backdoors, DoS, Exploits, Generic, Reconnaissance, Shellcode, Worms | `UnswNb15Adapter` |
| **CSE-CIC-IDS2018** | AWS / Communications Security Establishment | CSV | DoS, DDoS (LOIC/HOIC), Brute Force, Web Attacks, Infiltration, Botnet | `CseCicIds2018Adapter` |

---

### Ground-Truth Label Contract (`GroundTruthAnnotation`)

To prevent loss of original labeling detail while enabling cross-dataset training, all dataset records carry a structured `GroundTruthAnnotation` inside `correlation_context`:

```python
class GroundTruthAnnotation(BaseModel):
    binary_label: str             # "normal" vs "attack"
    normalized_attack_label: str  # "benign", "dos", "ddos", "port_scan", "brute_force", "web_attack", "botnet", "infiltration", "other"
    source_dataset: str           # "CIC-IDS2017", "UNSW-NB15", "CSE-CIC-IDS2018"
    original_label: str           # Untouched raw dataset label (e.g. "PortScan", "BENIGN")
    attack_family: str            # "reconnaissance", "denial_of_service", "credential_access", etc.
    confidence: float             # 1.0 for known mappings, 0.5 for unmapped/other
```

#### Strict Label Preservation
- **Original Labels Preserved**: The raw dataset label is never overwritten.
- **No Silent Guessing**: Ambiguous or novel labels (e.g. `CustomZeroDayExploit`) map strictly to `other` with reduced confidence ($0.5$).

---

### Feature Mapping: Live Telemetry vs. Benchmark Datasets

Live Zeek/Suricata features and offline dataset fields have different origins. To maintain transparency, all features are classified in `schemas/dataset_feature_mapping_v1.json`:

| Classification | Meaning | Examples |
| :--- | :--- | :--- |
| **`DIRECT_MATCH`** | Direct 1:1 mathematical equivalence | `Total Length of Fwd Packets` $\leftrightarrow$ `src_bytes`, `Flow Bytes/s` $\leftrightarrow$ `bytes_per_sec` |
| **`DERIVABLE`** | Exact value computed via standardized formula | `Flow Duration / 1e6` $\leftrightarrow$ `duration`, `classify_port(Dst Port)` $\leftrightarrow$ `dst_port_class` |
| **`APPROXIMATE`** | Statistical proxy representing similar behavior | Connection state synthesized from TCP flag combinations (`SYN`, `ACK`, `RST`) |
| **`UNAVAILABLE`** | Live features absent in NetFlow-style CSVs | Application-layer DNS/HTTP/SSL payloads, Suricata signature SIDs (imputed with clean defaults `0.0` / `"none"`) |
| **`IDENTITY_FIELD`** | Pure host identifier (withheld from ML) | `Source IP`, `Destination IP`, `Timestamp`, `Flow ID`, `Source Port` |
| **`LABEL_FIELD`** | Supervised target (withheld from ML) | `Label`, `attack_cat` |

#### ML Feature Contract (`schemas/ml_feature_contract_v1.json`)
The feature contract defines two availability modes:
- **`LIVE_AVAILABLE`**: 57 features producible in real-time by the live Layer 1 pipeline.
- **`DATASET_ONLY`**: Features available only in offline NetFlow batch exports (e.g., `Flow IAT Mean`, `Subflow Fwd Bytes`). The Layer 2 ML model trains only on `LIVE_AVAILABLE` features to eliminate train/serve skew.

---

### Data Leakage Prevention

1. **Identity Memorization Leakage**: Host IPs, MAC addresses, connection UIDs, and raw ports are stripped from `ml_features` and restricted to `correlation_context`.
2. **Target Leakage**: Ground truth labels and attack family strings are strictly excluded from input feature dictionaries.
3. **Temporal Leakage**: In benchmark datasets, attacks are often executed during specific calendar days (e.g., Friday morning). Models trained on raw timestamps learn date shortcuts rather than attack mechanics. Timestamps are excluded from `ml_features`.

---

### Train / Validation / Test Splitting Strategies

| Splitting Strategy | Implementation | Strengths & Trade-offs | Recommendation |
| :--- | :--- | :--- | :--- |
| **Stratified Split** | `DatasetSplitter.stratified_split` | Preserves rare attack class representation (Infiltration, Web Attacks) across all splits. | **Recommended for multi-class classification** |
| **Flow-Group Split** | `DatasetSplitter.flow_group_split` | Groups by host pair (`src_ip <-> dst_ip`); prevents session cross-leakage between train and test. | **Recommended for identity robustness testing** |
| **Temporal Split** | `DatasetSplitter.temporal_split` | Strictly orders by timestamp; simulates real-world streaming deployment. Susceptible to class absence if attacks occurred only on specific days. | **Recommended for temporal drift benchmarking** |

---

### Dataset Quality Scorecard

Run the quality auditor against benchmark CSV files:
```text
==================================================
VARION DATASET QUALITY SCORECARD
==================================================
Dataset:
CIC-IDS2017

Records:
15

Benign:
4

Attack:
11

Attack Ratio:
73.33%

Unique Labels:
10

Mapped Labels:
9

Unmapped Labels:
1

Missing Values:
0

Duplicate Records:
1

NaN:
1

Infinity:
2

Identity Columns Detected:
4

Potential Leakage Columns:
4

Status:
REVIEW REQUIRED / READY FOR ML
==================================================
```

---

### Execution Guide

#### 1. Run Automated Test Suite (40 Tests)
```bash
pytest -v
```

#### 2. Process Benchmark Dataset & Generate ML Splits
```python
from src.layer1_telemetry.datasets.cicids2017 import CicIds2017Adapter
from src.layer1_telemetry.datasets.splitter import DatasetSplitter

# 1. Load and standardize benchmark records
adapter = CicIds2017Adapter()
events = adapter.process_file("data/raw/benchmarks/cicids2017_sample.csv")

# 2. Partition into train / val / test sets
train, val, test = DatasetSplitter.stratified_split(events, 0.70, 0.15, 0.15)

# 3. Export to processed ML dataset
paths = DatasetSplitter.export_splits(train, val, test, output_dir="data/processed")
print(f"Exported to: {paths}")
```

---

### Definition of Done Checklist (Milestone 4)

- [x] **Dataset Adapter Interface**: Abstract base `DatasetAdapter` with concrete implementations for CIC-IDS2017, UNSW-NB15, and CSE-CIC-IDS2018.
- [x] **Ground-Truth Label Schema**: Structured `GroundTruthAnnotation` preserving both original labels and normalized multiclass/binary classifications.
- [x] **Feature Mapping Registry**: `schemas/dataset_feature_mapping_v1.json` categorizing features as `DIRECT_MATCH`, `DERIVABLE`, `APPROXIMATE`, `UNAVAILABLE`, or `IDENTITY_FIELD`.
- [x] **ML Feature Contract**: `schemas/ml_feature_contract_v1.json` distinguishing `LIVE_AVAILABLE` from `DATASET_ONLY` features.
- [x] **Leakage Prevention**: Automated test verifying no IPs, MACs, raw labels, or timestamps leak into `ml_features`.
- [x] **Dataset Splitting**: `DatasetSplitter` supporting Stratified, Flow-Group, and Temporal splits with leakage audits.
- [x] **Processed ML Dataset**: Exports clean `train.jsonl`, `validation.jsonl`, and `test.jsonl` in `data/processed/`.
- [x] **Dataset Quality Scorecard**: `DatasetQualityReporter` outputting class balance, unmapped labels, duplicate rows, and NaN/Inf audits.
- [x] **100% Passing Tests**: All 40 tests passing across Milestones 1, 2, 3, and 4.

---

## Milestone 5: Continuous Live Streaming Telemetry Ingestion

Milestone 5 equips Layer 1 with real-time continuous ingestion capabilities for live sensor deployments. It ingests active Zeek logs (`conn.log`, `dns.log`, `http.log`, `ssl.log`) and Suricata EVE logs (`eve.json`) via an incremental, checkpointed, rotation-aware file tailing abstraction.

### Live Streaming Architecture

```
  [AUTHORIZED LIVE TRAFFIC]
        │              │
     (Zeek)       (Suricata)
        │              │
 ┌──────┴──────┐       ↓
conn  dns  http ssl  eve.json
 └──────┬──────┘       │
        ↓              ↓
  ZeekStreamIngestor  SuricataStreamIngestor
        │              │
     (Incremental FileTailer with Byte Newline Buffering)
     (DLQ Isolation for Malformed Records)
        │              │
        └──────┬───────┘
               ↓
     BoundedEventTimeBuffer
     ├── Min-Heap Event-Time Ordering (ts)
     ├── High Watermark Tracking
     ├── Bounded Lateness Dropping (> 5.0s late)
     ├── Duplicate Signature Deduplication
     └── Explicit Backpressure Accounting (Queue Cap)
               ↓
     MultiLogEventAssociator
     ├── 2-Second Event-Time Sliding Window
     ├── Community ID v1 Cross-Sensor Matching
     └── 57 Registered ML Behavioral Features
               ↓
     StandardizedNetworkEventV1 (Continuous Stream)
               ↓
     StreamingMetrics Observability Scorecard
```

---

### Core Streaming Components

#### 1. Incremental File Tailer (`FileTailer`)
- **Byte-Boundary Newline Slicing**: Reads raw byte chunks and scans backwards for the terminal `\n` (`data.rfind(b"\n")`). Unfinished writes remain unread on disk until terminated, eliminating incomplete JSON syntax errors.
- **Log Rotation & Truncation Handling**: Monitors OS file size and inode changes. If a log is rotated, truncated, or recreated, offsets reset to 0 without crashing.
- **Persistent JSON Checkpointing**: Flushes atomic JSON checkpoints (`.chk.tmp` -> `.chk`) recording byte offsets, lines processed, and timestamps. On restart, resumes exactly where left off.

#### 2. Protocol Stream Ingestors (`ZeekStreamIngestor`, `SuricataStreamIngestor`)
- Continuously polls underlying files via `FileTailer`.
- Routes malformed records directly to file-backed Dead-Letter Queues (`conn_dlq.jsonl`, `dns_dlq.jsonl`, `http_dlq.jsonl`, `ssl_dlq.jsonl`, `suricata_dlq.jsonl`).
- Records incremental ingestion rates and DLQ metrics.

#### 3. Bounded Event-Time Buffer (`BoundedEventTimeBuffer`)
- **Strict Packet Event-Time (`ts`)**: Re-sequences out-of-order records chronologically via a priority min-heap indexed by packet timestamp rather than wall-clock arrival time.
- **High Watermark & Bounded Lateness**: Maintains monotonically increasing `current_watermark`. Events arriving later than `current_watermark - max_lateness_seconds` are rejected and counted as `late_events`.
- **Bounded Capacity & Backpressure**: Enforces maximum memory footprint (`max_buffer_size = 5000`). If capacity is exceeded under high burst loads, the buffer drops the oldest records and increments `dropped_events_backpressure` metrics.
- **Duplicate Prevention**: Maintains a bounded sliding signature ring (`seen_signatures`) to suppress duplicate retransmissions.

#### 4. Streaming Observability Scorecard (`StreamingMetrics`)
Tracks real-time telemetry metrics:
```text
============================================================
VARION STREAMING INGESTION SCORECARD
============================================================
 Uptime               : 0.76s
 Events Received      : 8
 Events Processed     : 5 (6.55 eps)
 Current Queue Depth  : 0
 Avg Latency          : 35.618 ms
------------------------------------------------------------
 INTEGRITY & ANOMALIES:
 DLQ Rejections       : 0
 Parser Errors        : 0
 Late Events          : 0
 Duplicate Events     : 0
 Backpressure Drops   : 0
============================================================
```

---

### Running the Streaming Pipeline

#### 1. Execute Automated Streaming & Regression Tests (62 Tests)
```bash
pytest -v
```

#### 2. Run the Offline Streaming Simulation
Demonstrates live chunked ingestion, partial line buffering, Suricata alert correlation, and process recovery across simulated time ticks:
```bash
python scripts/run_streaming_simulation.py
```

---

### Definition of Done Checklist (Milestone 5)

- [x] **Continuous File Tailer**: Incremental `FileTailer` with atomic seek offsets, partial line buffer, and rotation detection.
- [x] **Multi-Log Zeek Stream Ingestor**: Continuous ingestion of `conn.log`, `dns.log`, `http.log`, `ssl.log` with isolated DLQ sinks.
- [x] **Suricata EVE Stream Ingestor**: Continuous ingestion of `eve.json` with signature extraction and Community ID correlation.
- [x] **Bounded Event-Time Buffer**: Min-heap chronological resequencing, high watermark tracking, and bounded lateness policy.
- [x] **Backpressure Handling**: Bounded buffer capacity with explicit overflow accounting (never silent drops).
- [x] **Persistent Checkpointing**: Atomic checkpoint recovery preventing duplicate emission on restarts.
- [x] **Streaming Observability**: Real-time `StreamingMetrics` tracking EPS, latency, queue depth, DLQ, parser errors, late events, duplicates, and drops.
- [x] **Offline Streaming Simulation**: End-to-end runnable demonstration in `scripts/run_streaming_simulation.py`.
- [x] **Full Test Suite & Regression**: All 22 Milestone 5 tests passing; all 62 total repository tests passing (Milestones 1–5).

---

## Milestone 6: Standalone Suricata Security Event Preservation

Milestone 6 ensures that Suricata security alerts with no matching Zeek transport flow are preserved as standalone standardized events rather than being discarded.

### Conceptual Telemetry Correlation Model

```
               [SURICATA EVE ALERT]
                        │
             Has matching Zeek Flow?
           ┌────────────┴────────────┐
           │ YES                     │ NO
           ↓                         ↓
   [MATCHED EVENT]           [UNMATCHED EVENT]
   ├── correlation_status:   ├── correlation_status:
   │   "MATCHED"             │   "UNMATCHED"
   ├── flow_telemetry_       ├── flow_telemetry_
   │   available: True       │   available: False
   ├── Zeek Kinematics:      ├── Zeek Kinematics:
   │   Observed values       │   0.0 defaults (Not observed)
   ├── conn_state:           ├── conn_state:
   │   "SF", "S0", etc.      │   "not_observed"
   └── Suricata Context:     └── Suricata Context:
       Preserved                 Preserved (SIDs, MITRE, Severity)
```

---

### Core Principles & Architecture

#### 1. What an Unmatched Event Means
An unmatched event occurs when Suricata triggers a signature alert on traffic for which no corresponding Zeek transport session was established or recorded (e.g. dropped packets, ICMP scans, rejected connection attempts, or asymmetric capture taps).
> [!IMPORTANT]
> An `UNMATCHED` status does **not** signify malicious intent by itself; it simply indicates that **no corresponding Zeek transport flow was observed**.

#### 2. Why Unmatched Events Are Preserved
In enterprise defense, dropping unmatched alerts creates critical security blind spots for attacks that terminate early (e.g. initial port scans, firewall-blocked exploits, single-packet probes). Preserving them as first-class `StandardizedNetworkEventV1` telemetry ensures complete forensic visibility without corrupting transport kinematics.

#### 3. Available vs. Unavailable Information
- **Available Context**: Full 5-tuple context (IPs, ports, protocol), Community ID v1 hash (native or computed), alert timestamp, signature text, SID, category, severity, action (`allowed`/`blocked`), MITRE ATT&CK tactic/technique metadata, and all 8 aggregate behavioral ML features.
- **Unavailable Telemetry**: Transport session duration, payload byte counts, packet counts, inter-arrival times, TCP flag sequence history, and transport connection state.

#### 4. Strict Non-Fabrication Policy
- **No Guessing**: The pipeline never invents artificial flow durations, byte counts, or rates for connectionless alerts.
- **Distinguishing "Not Observed" from "Actual Zero"**:
  - `normalized_flow.flow_telemetry_available = False`
  - `ml_features.categorical["conn_state"] = "not_observed"`
  - `ml_features.categorical["service"] = "none"`
  - Numerical kinematics default safely to `0.0` in compliance with the feature schema contract without introducing NaNs or Infinities.

#### 5. Correlation Status & Provenance Semantics
Every standardized event carries explicit correlation provenance inside `correlation_context`:

| Status | Association Reason | Meaning |
| :--- | :--- | :--- |
| **`MATCHED`** | `zeek_suricata_community_id_match` | Zeek transport flow and Suricata alert correlated via Community ID v1. |
| **`MATCHED`** | `zeek_flow_matched` | Normal Zeek transport flow with no associated Suricata alert. |
| **`UNMATCHED`** | `suricata_standalone_unmatched` | Standalone Suricata alert emitted without a matching Zeek flow. |
| **`PARTIAL`** | `late_arriving_zeek_flow_correlated` | Zeek flow arriving after an alert was already emitted as standalone. |

#### 6. Multi-Alert Grouping & Deduplication
- Multiple distinct alerts occurring on the same flow (same Community ID or 5-tuple) are grouped into a single standalone event with all alert contexts preserved in `correlation_context.suricata_alerts`.
- Byte-for-byte duplicate alert transmissions are deduplicated while preserving distinct signature IDs or distinct timestamps.

---

### Definition of Done Checklist (Milestone 6)

- [x] **Backward-Compatible Schema Extension**: Added `correlation_status` and `association_reason` to `CorrelationContext`, and `flow_telemetry_available` to `NormalizedFlow` with default values ensuring 100% backward compatibility.
- [x] **Standalone Alert Normalization**: `MultiLogEventAssociator.normalize_unmatched_suricata_group` transforms unmatched alerts into valid `StandardizedNetworkEventV1` records.
- [x] **No Fabricated Kinematics**: Duration, bytes, packets, and rates default cleanly to `0.0` with explicit `flow_telemetry_available=False` and `conn_state="not_observed"` indicators.
- [x] **Multi-Alert Grouping & Deduplication**: Distinct alerts are preserved together; duplicate transmissions are suppressed.
- [x] **Zero Identity & Signature Leakage**: Raw IPs, SIDs, signature strings, and MITRE IDs are withheld from `ml_features` and restricted strictly to `correlation_context`.
- [x] **Streaming Path Integration**: `StreamingCoordinator` emits standalone alerts upon correlation timeout / drain, safely handling late-arriving Zeek flows with `PARTIAL` status.
- [x] **Data Quality & Observability Metrics**: `StreamingMetrics` and `TelemetryQualityReporter` track unmatched emitted counts, subsequent associations, and correlation distributions.
- [x] **Comprehensive Test Suite**: All 14 Milestone 6 tests passing (`tests/test_milestone6_unmatched_suricata.py`).
- [x] **Full Regression Suite**: All 76 tests passing across Milestones 1, 2, 3, 4, 5, and 6.

---

### Milestone 7: Synthetic Attack Replay, End-to-End Hardening & Performance Baselines

Milestone 7 finalizes and hardens Layer 1 of the Varion NIDS through deterministic offline traffic generation, comprehensive end-to-end replay, strict zero-event-loss accounting, and multi-scenario performance profiling.

```
       SYNTHETIC ATTACK REPLAY ENGINE (Milestone 7)
       ════════════════════════════════════════════
   ┌──────────────────────────────────────────────────┐
   │ 6 Security Scenarios (Deterministic Libpcap 2.4) │
   │  1. NORMAL_HTTP       4. DNS_SUSPICIOUS          │
   │  2. TCP_SYN_SCAN      5. SLOW_HTTP               │
   │  3. SYN_FLOOD         6. MIXED_TRAFFIC           │
   └─────────────────────────┬────────────────────────┘
                             │
            ┌────────────────┴────────────────┐
            ↓                                 ↓
     Zeek Multi-Log                    Suricata EVE JSON
  (conn, dns, http, ssl)             (flow + alert events)
            │                                 │
            └────────────────┬────────────────┘
                             ↓
              Parsers with Independent DLQs
                             ↓
          Bounded Event-Time Resequencing Buffer
                             ↓
        MultiLogEventAssociator (Community ID v1 Fusion)
                             ↓
     StandardizedNetworkEventV1 (57 Leakage-Free ML Features)
                             ↓
       Zero Unexplained Event Loss Audit & Scorecard
```

#### 1. The 6 Security Scenarios

| Scenario ID | Attack Category / Pattern | Telemetry Profiles | Key Invariants Verified |
| :--- | :--- | :--- | :--- |
| **`NORMAL_HTTP`** | Benign baseline web browsing | TCP 3-way handshake, HTTP GET `/index.html`, 200 OK, graceful FIN teardown | `conn_state: SF`, HTTP context populated, `suricata_alert_present: 0.0`. |
| **`TCP_SYN_SCAN`** | Multi-port reconnaissance probe | 7 rapid SYN probes targeting ports 21, 22, 23, 80, 443, 3389, 8080 | `conn_state: S0`, 0 bytes exchanged, ports 21-23 match Suricata discovery alerts (MITRE T1046). |
| **`HIGH_RATE_SYN_FLOOD`** | Volumetric Denial of Service | 50 high-rate SYN packets within 0.1s targeting port 80 | S0 state, `serror_rate_2s: 1.0`, sliding window saturation (`count_2s > 1`), Suricata DoS alert (MITRE T1498). |
| **`DNS_SUSPICIOUS`** | Tunneling / Exfiltration / C2 | High-entropy pseudo-random subdomains querying port 53 UDP | `NXDOMAIN` responses, `dns_query_len > 10`, Suricata C2 alert matched (MITRE T1071.004). |
| **`SLOW_HTTP`** | Application DoS (Slowloris pattern) | Prolonged TCP connection (>3.0s), incomplete POST headers | `duration >= 3.0`, `conn_state: S1`, Suricata Slowloris alert matched (MITRE T1499). |
| **`MIXED_TRAFFIC`** | Concurrent multi-protocol blend | Concurrent HTTP session + SSH SYN scan probe + legitimate DNS query | Multi-sensor multi-protocol concurrent association and separation. |

#### 2. Exact Event Loss Accounting Matrix

Layer 1 enforces an exact accounting invariant across every pipeline stage:
$$\text{Raw Ingested Records} = \text{Validly Parsed} + \text{DLQ Rejected}$$
$$\text{Standardized Events Emitted} = \text{Matched Flows} + \text{Standalone Unmatched Alerts} - \text{Duplicates}$$
$$\text{Unexplained Loss} = 0$$

```
  Stage                  Zeek Records    Suricata Records    Emitted Events
  ─────────────────────────────────────────────────────────────────────────
  Raw Records                 20                10                 --
  Parsed Successfully         18                 8                 --
  DLQ Rejected (Malformed)     2                 2                 --
  Matched Cross-Sensor        --                 5                  5
  Flow Only (No Alert)        --                --                 13
  Standalone Unmatched        --                 2                  2
  Duplicate Alerts Deduped    --                 1                 --
  ─────────────────────────────────────────────────────────────────────────
  Total Unified Events        --                --                 20
  Unexplained Event Loss       0                 0                  0
```

#### 3. Performance Baseline Benchmarks

Evaluated on local CPU across Small, Medium, and Large synthetic traffic batches:

| Dataset Scale | Flow Count | Processing Time | Throughput (EPS) | Latency per Event | Correlation Rate | DLQ Rejections |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Small** | 10 flows | 4.18 ms | **2,393.5 EPS** | 0.418 ms | 100.0% | 0 (0.0%) |
| **Medium** | 100 flows | 37.58 ms | **2,660.7 EPS** | 0.376 ms | 100.0% | 0 (0.0%) |
| **Large** | 1,000 flows | 590.51 ms | **1,693.5 EPS** | 0.591 ms | 100.0% | 0 (0.0%) |

#### 4. 12-Case Failure Injection & Resilience Suite

| Case | Fault Injected | Pipeline Handling & Outcome |
| :--- | :--- | :--- |
| 1 | Malformed JSON in `conn.log` | Trapped by parser; written to `zeek_dlq.jsonl`; 0 unhandled exceptions. |
| 2 | Malformed JSON in `eve.json` | Trapped by parser; written to `suricata_dlq.jsonl`; 0 unhandled exceptions. |
| 3 | Truncated log file mid-line | Handled by `FileTailer` pending buffer; processed upon completion. |
| 4 | Missing/non-existent log files | Handled gracefully by coordinator; returns empty list without crashing. |
| 5 | Premature EOF / empty files | Zero events emitted; no unhandled EOF errors. |
| 6 | Corrupted checkpoint file | `FileTailer` safely falls back to offset 0 without crashing. |
| 7 | Duplicate Zeek flow UIDs | Processed deterministically; sliding window handles timestamps cleanly. |
| 8 | Duplicate Suricata alerts | Grouped by Community ID; distinct metadata preserved without duplicating events. |
| 9 | Late-arriving events outside watermark | Dropped by bounded lateness policy; incremented `late_events` metric. |
| 10 | Bounded buffer capacity overflow | Oldest event evicted; incremented `dropped_events_backpressure` metric. |
| 11 | Missing Community ID in Suricata | Parser auto-computes fallback Community ID v1 from 5-tuple. |
| 12 | Non-numeric port in Suricata | Rejected cleanly to `suricata_dlq.jsonl` as type error. |

#### 5. Authorized Lab-Only Security Statement

> [!CAUTION]
> **Authorized Lab Boundaries**: All PCAPs generated and processed by Milestone 7 replay tooling are purely synthetic binary files constructed in memory and written to local sandbox directories. They are never transmitted across live network interfaces or third-party infrastructure. All IP addresses belong to RFC 1918 private address spaces (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) or loopback ranges.

---

### Definition of Done Checklist (Milestone 7)

- [x] **Synthetic Scenario PCAPs**: Deterministic offline fixtures for all 6 scenarios (`NORMAL_HTTP`, `SYN_SCAN`, `SYN_FLOOD`, `DNS_SUSPICIOUS`, `SLOW_HTTP`, `MIXED_TRAFFIC`).
- [x] **Dual-Mode Telemetry Generation**: Native `zeek`/`suricata` execution when binaries exist, with deterministic byte-consistent synthesis fallback.
- [x] **Full Layer 1 Pipeline Execution**: Parsers $\to$ DLQ $\to$ Normalization $\to$ Community ID Correlation $\to$ Event-Time Resequencing $\to$ 57 ML Features.
- [x] **Community ID v1 Symmetry**: Verified identical hashes across TCP and UDP for cross-sensor correlation.
- [x] **Standalone Unmatched Alert Preservation**: Unmatched alerts emitted with `UNMATCHED` status and zero fabricated kinematics.
- [x] **57 Feature Contract Compliance**: Zero NaNs, zero Infinities, strict datatype enforcement, zero identity or label leakage across all scenarios.
- [x] **Streaming Hardening**: Verified partial line buffering, active log rotation, process restart, and checkpoint offset recovery.
- [x] **Exact Event Loss Audit**: 100% accounting equation verified ($Raw = Parsed + DLQ$, $Emitted = Matched + Unmatched$). Zero unexplained loss.
- [x] **12 Failure Injection Tests**: Complete coverage of corruption, malformed lines, lateness, and backpressure.
- [x] **Performance Baseline Established**: Measured across Small, Medium, Large PCAPs (exceeding 1,600+ EPS target).
- [x] **Comprehensive Test Suite**: All 18 Milestone 7 tests passing (`tests/test_milestone7_end_to_end.py`).
- [x] **Full Regression Suite**: All 94 tests passing across Milestones 1 through 7 with 100% pass rate.
- [x] **Layer 1 Architecture Frozen**: Final architecture verified, documented, and frozen for Layer 2 ML consumption.