# VARION NIDS — ML DETECTION LAYER (LAYER 2) — MASTER BUILD SPECIFICATION

> **IF YOU RECEIVED THIS FILE AS A CHAT UPLOAD OR PASTE: this document IS your task. Do not summarize it or ask what to do. Follow section 14 (repo self-setup) first, then execute everything in this document end to end in zero-touch mode (sections 12 and 13). No other instructions from the user are coming.**

> Paste this whole file to the agent, or save it as `ml/SPEC.md` and tell the agent: "Read ml/SPEC.md fully, then execute it phase by phase following the Checkpoint Protocol in section 2."

---

## 0. ROLE AND MISSION

You are a senior ML engineer and MLOps engineer building **Layer 2 (ML Detection)** of an enterprise Network Intrusion Detection System for **Microsoft Innovate 2026** (Team VARION, ID 422, Bennett University). You are building ONLY this layer. Other teammates build Layer 1 (network/telemetry), Layer 3 (SOC platform: FastAPI + PostgreSQL + Azure Sentinel) and the React dashboard.

Your deliverable is a **reproducible, honest, production-quality** system that:
1. Trains on real NetFlow data and detects Benign vs Attack, and classifies the attack family.
2. Reports only metrics that were actually computed by code (never typed by hand).
3. Handles class imbalance, calibration, thresholding, out-of-distribution data and drift.
4. Serves predictions through a stable inference API that matches the JSON contracts in section 6.
5. Produces explainable evidence per prediction from real model attributions (never invented text).

The product is **advisory only**. `auto_block` is always `false`. There is no code path that blocks traffic.

Quality bar: a judge at a large Microsoft hackathon should be able to clone the repo, run three commands, and reproduce every number in the final report.

---

## 1. NON-NEGOTIABLE RULES: ZERO HALLUCINATION CONTRACT

These override everything else, including speed.

**H1. Never invent facts about data.** Column names, class names, row counts, class distributions, timestamp availability and file layouts must be read from the actual files at runtime. Do not assume them from this document. This document contains *expectations*; Phase 1 verifies them and writes a `data_audit.json`. If reality differs, **trust the data, update the config, and report the discrepancy** to the user.

**H2. Never invent numbers.** Every metric, count, latency or percentage that appears in a report, README, model card, plot or API response must be produced by code and written to a machine-readable artifact (`metrics.json`, etc.) first. Reports are generated *from* those artifacts by a script. Hard-coded result numbers anywhere in source or docs are forbidden. A unit test must fail if a number in `reports/` is not traceable to an artifact.

**H3. Never invent library behavior.** If you are unsure about a function signature or parameter, check the installed version (`pip show`, `help()`, read the source or docs in the environment) before using it. Pin versions in `requirements.lock`. If something fails, show the real error and fix the root cause. Never silently swallow exceptions or fall back to a different method without logging it loudly.

**H4. Never fake or "improve" results.** No training on the test set, no threshold picked on the test set, no peeking, no cherry-picked seeds, no removing hard classes to raise scores. If the honest result is mediocre, report it as is and propose improvements.

**H5. The model must not "hallucinate" at inference.**
- Validate every incoming event against a strict schema. Missing, non-numeric, infinite or out-of-range features are **reported in a `data_quality` block**, never silently imputed without a trace.
- The model may output `"unknown"` / abstain (see Phase 11). Low-confidence or out-of-distribution flows must be labeled as such, not forced into a known attack class.
- `evidence` strings are generated **only** from SHAP attributions plus a fixed, reviewed template dictionary mapping feature names to human-readable phrases. No free-form generated text.
- `attack_type` may only take values from the trained label taxonomy. The model can never output a class it was not trained on.

**H6. Be explicit about uncertainty and limits.** Benchmark data is not a live network. State this in the model card. Every claim in docs gets a source artifact or is marked as a limitation.

**H7. The team's slide-deck claims are NOT verified facts.** The submission deck says "0.96 PR-AUC, <0.02 FPR on 280,000+ flows" and "attacks are <1% of traffic". Do not reuse these numbers. Measure everything yourself. If your measured results differ, report your measured results.

**H8. Stop and ask rather than guess** whenever a decision would materially change results and cannot be verified from the data (see checkpoint protocol).

---

## 2. CHECKPOINT PROTOCOL (HOW YOU WORK)

Work in the phases of section 7. After **each phase**:
1. Run that phase's tests and acceptance checks.
2. Print a short **PHASE REPORT**: what was built, files created, commands to run, real measured outputs, issues found, assumptions made, and open questions.
3. Commit with a conventional message (`feat(ml): ...`). Do not commit data or model binaries (see section 4).
4. For phases marked **[GATE]**, STOP and wait for the user to reply "continue" before starting the next phase. For all other phases, continue automatically but still print the report.

If a phase fails its acceptance checks, fix it before moving on. Never proceed on a broken base.

Support three run profiles everywhere via one config switch `--profile`:
- `smoke`: ~1% stratified sample, minutes on CPU. Used for tests and for debugging on the 6 GB GPU machine.
- `dev`: ~10–20% stratified sample, for tuning.
- `full`: all data, run on the 12 GB GPU machine.

Every long job must be **resumable** (checkpoint to disk, skip finished steps) because it will run on a borrowed laptop.

---

## 3. PROJECT CONTEXT (READ CAREFULLY)

### 3.1 The product
An adaptive ML Network Intrusion Detector that finds attacks signature-based IDS misses, with honest metrics (PR-AUC, FPR, recall), imbalance handling, drift monitoring, and SOC alerts. Human-in-the-loop only.

### 3.2 Three-layer ownership
- **Layer 1 (Person 1):** Zeek / Suricata / Scapy PCAP replay, flow extraction, normalized event JSON.
- **Layer 2 (this spec):** preprocessing, models, inference API, evidence, drift library, model versioning.
- **Layer 3 (Person 3):** FastAPI + PostgreSQL alert lifecycle, correlation/dedup, Azure Sentinel push, React dashboard.

Interfaces between layers are **immutable JSON contracts** (section 6). You may only add optional fields. You must never rename or remove existing ones.

### 3.3 Multi-person git workflow
Five people push to `main` continuously. Therefore:
- Work **only inside `ml/`** (and `contracts/` for the two shared schemas, see section 6). Never edit other people's folders.
- Small, frequent, rebased commits. `git pull --rebase` before every push. No force-push.
- Never commit secrets, datasets, or large binaries.
- The inference service must run standalone with `docker compose up` or `python -m ml.serving` so teammates can integrate against it.

### 3.4 Honest facts about the datasets (verified before this spec was written)
- **Priority 1: `dhoogla/nfcsecicids2018v2` (Kaggle).** NetFlow-v9 style flows derived from CSE-CIC-IDS2018 (NF-CSE-CIC-IDS2018-v2, 43 NetFlow features per the original UQ publication). The upstream distribution is roughly **11.95% attack / 88.05% benign** with ~18.9M flows, so it is imbalanced but **not <1% attack**. Attack families in the upstream release include: Bot, Brute Force-Web, Brute Force-XSS, DDoS (HOIC, LOIC-UDP, LOIC-HTTP), DoS (GoldenEye, Hulk, SlowHTTPTest, Slowloris), FTP-BruteForce, Infiltration, SQL Injection, SSH-Bruteforce. **Verify all of this from the actual files.** The Kaggle copy may be cleaned or deduplicated and may differ.
- **Priority 2: `dhoogla/unswnb15` (Kaggle).** This appears to be the **original UNSW-NB15** feature set (predesignated train/test CSV/parquet with its own ~40+ features), **not** the 43-feature NetFlow version. **Its schema will not match Priority 1.** Do not assume the models can be applied to it directly. See section 5.
- **Priority 3: `dhoogla/nfcicids2017v2` (Kaggle).** The user's source claims it shares the identical schema with the 2018 data. **This is unverified.** Confirm column-by-column in Phase 1. If the schema differs, report it and use only the shared columns. Also note CIC-IDS2017 and CSE-CIC-IDS2018 were generated on different testbeds, so comparing them measures **cross-dataset covariate shift**, which is a legitimate stress test for the drift monitor but is not the same as real temporal drift of one network. Label it honestly.
- **Not the team's "attack taxonomy":** the team deck lists DDoS, Probe, R2L, U2R, Botnet. R2L/U2R/Probe are NSL-KDD categories. The 2018 data has no Probe/R2L/U2R classes. UNSW-NB15 has Reconnaissance. The inference contract example uses `"attack_type": "reconnaissance"`. Therefore a model trained on 2018 alone can never emit "reconnaissance". Handle via the unified taxonomy in Phase 3.

### 3.5 Extra data worth adding (user will download; ask for the path)
- **NF-UNSW-NB15-v2 (official UQ NetFlow version, 43 features)**, same schema as NF-CSE-CIC-IDS2018-v2. Source: UQ NIDS datasets page `https://staff.itee.uq.edu.au/marius/NIDS_datasets/`. This is the **correct** zero-day/OOD benchmark because the schema matches Priority 1.
- **NF-UQ-NIDS-v2** (merged NetFlow collection from the same page) for multi-source experiments.
- **NF-ToN-IoT-v2 and NF-BoT-IoT-v2** (optional, IoT-flavored, same schema family) for extra OOD tests.
- **NF-CSE-CIC-IDS2018-v3 / NF-UNSW-NB15-v3** (53 features; the v3 release was published for *temporal* analysis). If they contain flow start/end timestamps, they enable a genuine time-ordered split and real temporal drift testing. Verify the timestamp columns exist before relying on them.
If any of these are absent locally, **do not fabricate or simulate them**. Build everything that works with what exists, make dataset paths config-driven, and clearly mark the dependent experiments as "pending dataset".

---

## 4. ENVIRONMENT, HARDWARE, REPO LAYOUT

### 4.1 Hardware reality
- Developer machine: **6 GB VRAM GPU**. Used for code development and `smoke`/`dev` profiles.
- Training machine (a friend's laptop): **12 GB VRAM GPU**. Used for `full` profile runs.
- Tabular gradient boosting needs far less VRAM than deep learning. Do **not** reach for a neural net to "use the GPU". Use GPU where it genuinely helps (XGBoost / LightGBM-GPU if available / optional tabular NN) and measure.
- Phase 0 must run a **hardware probe** (`ml/scripts/probe_env.py`): OS, Python, CPU cores, RAM, GPU name and free VRAM (via `nvidia-smi` or `pynvml`), CUDA availability for XGBoost, free disk. Save to `reports/env_probe.json`. Choose batch sizes, `max_bin`, subsampling and `n_jobs` from this probe rather than hard-coding.
- Memory discipline for ~19M rows × ~43 columns: use parquet via `pyarrow` with column pruning, `float32`/`int32` downcasting, XGBoost `QuantileDMatrix` (or the equivalent in the installed version, verify), and an out-of-core fallback (stratified benign subsampling that keeps **all** attack rows). Measure peak RAM/VRAM and log it. If the full dataset does not fit, **say so and use the fallback**, never crash silently.

### 4.2 Stack (pin exact versions after install; verify each API against the installed version)
Python 3.11+, pandas, numpy, pyarrow, scikit-learn, xgboost (GPU via the `device="cuda"` mechanism in XGBoost 2.x, verify), lightgbm, imbalanced-learn, optuna, shap, scipy, matplotlib (+ a clean custom style), pydantic v2, FastAPI, uvicorn, joblib, typer, PyYAML, pytest, ruff, mypy (basic), pre-commit, kagglehub or the Kaggle CLI. Optional: onnx / onnxruntime for fast CPU inference export, MLflow (local file store) for experiment tracking.

### 4.3 Repository layout (create exactly; everything under `ml/`)
```
ml/
  SPEC.md
  README.md                      # generated + hand-written how-to, no hard-coded results
  pyproject.toml  requirements.lock  Makefile  Dockerfile  docker-compose.yml
  configs/
    base.yaml  smoke.yaml  dev.yaml  full.yaml
    datasets.yaml                # paths, expected files, role of each dataset
    taxonomy.yaml                # unified label map (Phase 3)
    evidence_templates.yaml      # feature -> human phrase (Phase 12)
  data/                          # git-ignored
    raw/  interim/  processed/
  src/varion_ml/
    __init__.py  config.py  logging_utils.py  seed.py
    data/        (download.py, load.py, audit.py, schema.py, clean.py, taxonomy.py, split.py)
    features/    (preprocess.py, selection.py, leakage.py)
    models/      (baselines.py, gbdt.py, anomaly.py, two_stage.py, calibration.py, thresholds.py, registry.py)
    training/    (train.py, tune.py, crossval.py, resume.py)
    evaluation/  (metrics.py, bootstrap.py, operational.py, report.py, plots.py, error_analysis.py, ood.py)
    drift/       (psi.py, ks.py, monitor.py, replay.py)
    explain/     (shap_evidence.py, risk_score.py)
    serving/     (api.py, schemas.py, inference.py, quality.py, batch.py, metrics_endpoint.py)
    cli.py
  models/                        # git-ignored binaries; registry.json + model cards ARE committed
  reports/                       # generated artifacts: JSON, PNG, MD (committed if small)
  notebooks/                     # thin, only calls into src/, never holds logic
  tests/                         # unit, integration, contract, property tests
  scripts/                       # probe_env.py, remote_train.md, make_report.py, benchmark_latency.py
contracts/
  normalized_event.schema.json   # Layer 1 -> Layer 2 (derived from the team deck)
  detection_result.schema.json   # Layer 2 -> Layer 3
```
Provide a `Makefile` with: `make setup`, `make audit`, `make smoke`, `make train`, `make eval`, `make drift`, `make serve`, `make test`, `make report`.

---

## 5. DATA STRATEGY AND EXPERIMENT DESIGN

Run these experiment tracks, in this order of priority:

- **Track A (core, mandatory):** Train/val/test on NF-CSE-CIC-IDS2018-v2 (Priority 1).
- **Track B (zero-shot OOD, mandatory if a schema-compatible file exists):** Apply the frozen Track A model to **NF-UNSW-NB15-v2** with **no retraining**. Report the performance drop honestly. This is the real "does it generalize" number.
- **Track B′ (only for the original dhoogla UNSW-NB15):** The schema differs. Do **not** force-map it. Options: (a) skip, (b) train a separate small model on that schema purely as an additional benchmark, clearly labeled "different feature schema, not comparable". Never claim cross-dataset generalization from B′.
- **Track C (stretch):** Joint training on multiple NetFlow datasets with **leave-one-dataset-out** evaluation. This is the strongest generalization experiment. Only if Tracks A and B are complete and reported.
- **Track D (drift, Priority 3 + temporal):** (i) Cross-dataset shift: reference = 2018 train, current = 2017 (shared columns only, if schema allows). (ii) If timestamps exist: temporal drift inside one dataset by time windows. (iii) Simulated degradation by controlled perturbation (e.g., scaling byte counts), explicitly labeled **synthetic** and never presented as real drift.

Imbalance reality check: report the true class distribution measured in Phase 1. Because real enterprise traffic is far more benign-dominated than this benchmark, Phase 9 includes an **operational-prevalence simulation** that re-weights evaluation to a realistic attack rate (e.g., 1%, 0.1%) to show what precision/alert-load the SOC would actually see. This is the honest way to address the "<1%" story.

---

## 6. INTEGRATION CONTRACTS (IMMUTABLE; ADDITIVE ONLY)

### 6.1 Layer 1 → Layer 2 (input event). Source: team deck.
```json
{
  "flow_id": "abc123",
  "timestamp": "2026-09-26T18:22:31Z",
  "src_ip": "10.0.1.25", "src_port": 51234,
  "dst_ip": "10.0.2.10", "dst_port": 443,
  "protocol": "TCP",
  "duration": 2.41, "packets": 87, "bytes": 15400,
  "features": { "...": "..." },
  "source": "zeek"
}
```
Note: the PDF version of this contract omits `dst_port`; the slide version includes it. Treat `dst_port` as **optional** and accept both.
`features` must use the **exact column names of the trained feature schema** (`models/<version>/feature_schema.json`, generated from data in Phase 3). Expose `GET /v1/schema` returning that list with dtype, unit, allowed range and description so Person 1 can build the mapper against a real list. **Do not guess the NetFlow field names; derive them from the data.**

### 6.2 Layer 2 → Layer 3 (output). Source: team deck, plus additive fields.
Required (never change): `event_id, prediction, attack_type, confidence, anomaly_score, risk_score, evidence, model_version, latency_ms`.
Additive optional fields you MUST add (document them in `contracts/detection_result.schema.json`):
```json
{
  "flow_id": "abc123",
  "threshold_used": 0.0,
  "calibrated": true,
  "family_probabilities": {"...": 0.0},
  "decision": "alert | suppress | abstain_unknown",
  "data_quality": {"ok": true, "issues": []},
  "top_features": [{"feature": "", "shap": 0.0, "value": 0.0}],
  "auto_block": false
}
```
Rules: `prediction` ∈ {`attack`, `normal`, `unknown`}. `risk_score` is an integer 0–100 computed by the deterministic documented formula in `explain/risk_score.py` (calibrated attack probability, anomaly score, and family severity weight). Document the formula in the model card. `auto_block` is always `false` and a test asserts it can never be `true`.

Contract tests: validate every API response against the JSON Schema using `jsonschema`, and run a Layer-1-style sample through the API in CI.

---

## 7. PHASES

### PHASE 0 — Bootstrap  
Create repo layout, `pyproject.toml`, pinned env, pre-commit (ruff), logging, seeding utilities (global seed in config, applied to numpy/random/xgboost/lightgbm), `probe_env.py`, CLI skeleton, CI-style `make test`.
Acceptance: `make setup && make test` passes on a clean machine; `reports/env_probe.json` exists.

### PHASE 1 — Data acquisition and audit  **[GATE]**
1. `data/download.py`: download via kagglehub/Kaggle CLI **if credentials exist**, otherwise print exact manual-download instructions and expect files in `data/raw/<dataset_key>/`. Never fabricate data. Record SHA256 of every file in `data/raw/MANIFEST.json`.
2. `data/audit.py` writes `reports/data_audit/<dataset>.json` and a readable `.md` containing: files, shapes, columns + dtypes, label columns and **exact** class counts and percentages, missing/inf counts per column, exact-duplicate rate (overall and per class), constant/near-constant columns, columns that look like identifiers (IPs, ports, flow IDs, timestamps), per-feature min/max/quantiles, negative/impossible values, whether a timestamp exists and its range, whether the provided train/test split is stratified or temporal.
3. **Schema diff report** between Priority 1, 2, 3 and any extra dataset: columns in common, columns unique, dtype mismatches, label-name overlap.
4. Verify and state clearly each expectation in section 3.4 as CONFIRMED / REFUTED / UNVERIFIABLE.
Acceptance: audit artifacts exist; discrepancies listed. **STOP and show the user the audit summary and the schema diff. Ask which dataset(s) are actually present.**

### PHASE 2 — Cleaning rules (documented, deterministic)
Policy (log counts affected for every rule): replace inf with NaN; drop or flag impossible values (e.g., negative durations/bytes) per documented rule; drop exact duplicate rows **within the training portion only after** deciding the split (see Phase 4 note on duplicates), keep a counted report; never drop minority-class rows to "clean" them without logging; downcast dtypes; consistent column naming map saved to `column_map.json`.
Acceptance: a cleaning report with before/after counts per rule; property tests proving cleaning is idempotent and never changes labels.

### PHASE 3 — Unified taxonomy and feature schema
1. Write `configs/taxonomy.yaml` mapping every raw label to (a) binary label and (b) a **unified family** such as: `benign, dos_ddos, brute_force, bot, infiltration, web_attack, reconnaissance, exploit, fuzzer, backdoor, worms, shellcode, generic, analysis, other_attack`. The mapping must cover **every raw label found in Phase 1**, and unmapped labels must raise an error (no silent defaults). Document each mapping decision, including ambiguous ones, in `reports/taxonomy_decisions.md`. The family list used in training is **only the families present in training data**; families absent from training (e.g., reconnaissance when training on 2018 only) are explicitly marked "not detectable as a family by this model" in the model card and API docs.
2. Feature schema: define numeric / categorical / ignored columns. **Identifier policy:** by default **exclude** IP addresses and raw timestamps from model features. Treat ports as a **tested** decision: Phase 5 runs an ablation (with/without ports, with port bucketing) and picks the variant using validation data and the OOD result, not the in-distribution score alone. Write `feature_schema.json` (name, dtype, units if known, allowed range from training quantiles, role).
3. Leakage review (`features/leakage.py`): flag columns that nearly perfectly separate classes in isolation (single-feature AUC near 1.0), columns constant per class, and testbed-specific artifacts (specific IP/port/time giveaways). Output `reports/leakage_review.md` with evidence. Drop or bucket flagged features only with a recorded reason.
Acceptance: mapping covers 100% of observed labels; tests assert it.

### PHASE 4 — Leakage-resistant splits  **[GATE]**
- If a reliable timestamp exists: **time-ordered** train/val/test (e.g., by day or contiguous windows) with a gap between them.
- If not: stratified split with grouping safeguards. **Remove cross-split exact duplicates** (hash all feature columns; assign duplicates to the same split or drop them from val/test), and document the residual risk that near-duplicate flows from the same attack run can still leak across a random split, which inflates in-distribution scores.
- Additionally create a **"hard" split by attack family** (leave-one-family-out) used in Phase 10 to measure unknown-attack behavior.
- Fixed seeds. Persist split indices to `data/processed/splits/<profile>/`. **The test split is frozen and touched exactly once** in the final evaluation (Phase 9); the evaluation code must refuse to run on test unless `--final` is passed, and must write a lock file recording that it ran.
Acceptance: leakage tests (no overlapping row hashes between splits, no ID leakage), class counts per split table. **STOP and show the split summary to the user.**

### PHASE 5 — Preprocessing pipeline and baselines
- `ColumnTransformer` + `Pipeline`: median imputation, categorical handling (one-hot with `handle_unknown="ignore"` for low-cardinality, or ordinal/frequency encoding for high-cardinality, e.g., L7 protocol IDs; decide from the audit), clipping/winsorizing at training quantiles for extreme heavy tails, log1p on selected heavy-tailed count/byte features, scaling **only** for models that need it (Logistic Regression). Fit on train only. Persist as one joblib artifact together with the model so training and serving cannot diverge.
- Baselines (reported alongside the main models): majority-class, Logistic Regression (scaled), Random Forest (`class_weight="balanced_subsample"`), a shallow decision tree (interpretable reference).
- Run the feature ablations from Phase 3 (ports, identifier columns, log transforms) on validation only.
Acceptance: a baseline table (validation metrics) generated by code; the majority baseline demonstrates why accuracy is misleading.

### PHASE 6 — Imbalance handling (experiments, not assumptions)
Compare on validation: (1) none, (2) class weights / `scale_pos_weight`, (3) random undersampling of benign within training, (4) SMOTE / BorderlineSMOTE **only if** a sanity check on synthetic flows passes (ranges, integer-valued counts, categorical validity). All resampling happens **inside training folds only** via `imblearn.pipeline.Pipeline`. **Never resample validation/test.** Pick the winner by PR-AUC and recall at fixed FPR, and report the table. Expect that class weights + threshold tuning often match or beat SMOTE on flow data; report whatever you find.

### PHASE 7 — Main models and tuning
- **Stage 1 (binary):** XGBoost (GPU, `hist`), LightGBM, and the Random Forest baseline. Compare.
- **Stage 2 (family classifier):** multiclass XGBoost/LightGBM trained on attack rows (or on all rows with a benign class). Compare both designs and keep the better by **macro-F1 and per-family recall**, not by accuracy.
- **Anomaly component (novelty/zero-day):** Isolation Forest trained on **benign-only** training flows, plus optionally a small autoencoder if (and only if) it measurably helps. Run an **ablation**: binary model alone vs. binary + anomaly score. Keep the anomaly detector in the contract (`anomaly_score`) only if it adds measurable value on the leave-one-family-out experiment; if it does not, say so in the report and still emit a documented, calibrated `anomaly_score` (e.g., percentile rank against benign training scores) so the contract stays stable.
- **Tuning:** Optuna with stratified CV on the **training split only** (time-aware CV if timestamps exist). Search space limited to high-impact params: depth, learning rate, n_estimators with early stopping on a validation fold, min_child_weight, subsample, colsample_bytree, regularization (lambda/alpha), `scale_pos_weight`. Objective: PR-AUC (binary) and macro-F1 (family). Budget by profile (`smoke` 5 trials, `dev` 30, `full` 100, configurable). Persist the Optuna study to SQLite so interrupted runs resume.
- Record training time, peak VRAM/RAM, and model size for every candidate in a comparison table.
- Seed-robustness: train the final config with 5 different seeds and report mean ± std.
Acceptance: `reports/model_comparison.{json,md}` generated; best config frozen in `models/<version>/config.yaml`.

### PHASE 8 — Calibration and operating threshold
- Calibrate probabilities on a **held-out calibration slice carved from validation (never from test)** using isotonic or Platt (choose by validation Brier score / ECE). Report ECE and reliability diagram before and after.
- Threshold selection: produce PR curve, ROC curve, threshold-vs-precision/recall/FPR curves. Provide **named operating points** computed from validation data: `high_recall` (e.g., recall ≥ target), `balanced` (max F-beta), `low_fpr` (FPR ≤ target), where targets come from `configs/base.yaml`, not from code. Default operational mode = `balanced`. The threshold is configuration, not a constant, and is stored with the model.
- Report the **expected SOC load**: alerts per 1M flows at each operating point under the operational-prevalence simulation.
Acceptance: `thresholds.json` (values + the validation data fingerprint used to choose them).

### PHASE 9 — Final honest evaluation  **[GATE]**
Run once on the frozen test split (`--final`). Produce:
- Confusion matrix (counts and normalized), precision, recall, F1, **FPR, FNR**, ROC-AUC, **PR-AUC**, MCC, balanced accuracy, ECE; per-family precision/recall/F1 and confusion matrix; **bootstrap 95% confidence intervals** (stratified, ≥1000 resamples; reduce by profile) for headline metrics.
- **Operational-prevalence table:** precision/PPV, alerts per million flows, missed attacks per million, at attack rates {measured, 1%, 0.1%}, computed by reweighting (state the formula) — never by fabricating samples.
- **Track B OOD result** on the schema-compatible UNSW file, with the same metrics and an explicit "drop vs in-distribution" line. Report the number even if poor. Also report whether threshold recalibration on a small labeled slice of the new domain would help (clearly marked as an adaptation experiment, not zero-shot).
- **Leave-one-family-out** table (Phase 4 hard split): how the model and anomaly score behave on an attack family it never saw. This is the honest "zero-day" evidence.
- **Error analysis:** top false positives and false negatives with their SHAP explanations, grouped by pattern, saved as a table + short generated notes derived from data.
- Fairness-to-baselines: every table includes the baselines.
Acceptance: `reports/final_eval.json` + plots + `reports/FINAL_REPORT.md` generated by `scripts/make_report.py` from artifacts. **STOP.** Show the headline numbers to the user and ask for approval before packaging.

### PHASE 10 — Unknown / abstain behavior (anti-hallucination at inference)
Implement a decision policy using: calibrated max probability, family-probability entropy, anomaly score, and feature range checks vs training quantiles (out-of-distribution flags). Decision logic:
- `normal` if attack probability below threshold and not OOD,
- `alert` with family label if attack probability ≥ threshold and family confidence ≥ configured minimum,
- `alert` with `attack_type: "unknown_attack"` (prediction stays `attack`) if attack probability ≥ threshold but family confidence is below the minimum,
- `abstain_unknown` (prediction `unknown`) if input is out-of-distribution or fails data quality checks badly.
Tune the minimum confidence and OOD thresholds on validation + leave-one-family-out data; report coverage-vs-accuracy (selective prediction) curve. All numbers from artifacts.

### PHASE 11 — Explainability and risk score
- SHAP `TreeExplainer` for the stage-1 model (and stage-2 if feasible). Precompute a background sample; benchmark per-event latency; if too slow for real-time, compute top-k contributions with `pred_contribs` from XGBoost natively (verify API) which is fast and exact for trees.
- `evidence`: top 2–4 features by absolute attribution **pushing toward attack**, rendered via `evidence_templates.yaml` (e.g., a template per feature such as "unusually high packet rate"), with the actual value attached in `top_features`. If a feature has no template, use a neutral literal such as `"<feature_name> contributed to the attack score"`. No LLM text generation anywhere.
- `risk_score`: deterministic documented formula, unit-tested for monotonicity (higher probability never lowers risk) and bounds (0–100).
- Global explanation artifacts: SHAP summary and per-family importance plots, permutation importance on validation as a cross-check.

### PHASE 12 — Drift and data-quality library (Layer 4 support)
- `drift/psi.py`, `drift/ks.py`: implement PSI (with bins fixed from the training reference, handling empty bins safely) and two-sample KS (scipy). Also consider Jensen-Shannon for categorical features. Unit-test against known synthetic distributions (identical → ~0; clearly shifted → large).
- `drift/monitor.py`: given a reference profile (saved at training time in `models/<version>/reference_profile.json`: per-feature histogram edges/counts, quantiles, missing rates, class prior, score distribution) and a window of current data, output per-feature PSI/KS + p-values, a **multiple-testing correction** (Benjamini–Hochberg), aggregate drift score, base-rate drift, score-distribution drift, alert-volume drift, data-quality counters (missing, inf, out-of-range, unseen categories, schema errors), and a status {`ok`, `warning`, `drift`}. Thresholds from config. **Retrain triggers require sustained drift across N consecutive windows**, not a single noisy window (implement and test).
- `drift/replay.py`: replays windows from Track D datasets and writes `reports/drift/*.json` plus charts. Explicitly label each experiment as one of `cross_dataset_shift`, `temporal_drift`, or `synthetic_perturbation`.
- Expose `POST /v1/drift/check` and `GET /v1/drift/status` in the API (Layer 3 / dashboard can consume it).
- Document that with large N, KS flags tiny, irrelevant shifts; therefore use effect size (KS statistic, PSI) alongside p-values.

### PHASE 13 — Inference service
FastAPI app (`serving/api.py`), standalone, no dependency on other layers:
- `POST /v1/detect` (single event, matches contract 6.1 → 6.2), `POST /v1/detect/batch` (up to N events; vectorized), `GET /v1/health`, `GET /v1/ready`, `GET /v1/model` (version, training date, dataset fingerprints, metrics summary read from `metrics.json`, thresholds, taxonomy), `GET /v1/schema`, `GET /v1/metrics` (Prometheus-style counters: requests, latency histogram, alert rate, abstain rate, data-quality failures), plus the drift endpoints from Phase 12.
- Strict pydantic validation, clear 422 errors, request IDs, structured JSON logs, graceful behavior on malformed batch items (per-item errors, never whole-batch failure).
- Load model once at startup; warm-up call; optional ONNX or native booster for speed. Measure with `scripts/benchmark_latency.py`: p50/p95/p99 latency single and batch throughput on CPU and GPU **on this machine**, written to `reports/latency.json`. Never quote latency numbers that were not measured. `latency_ms` in responses is the measured per-request inference time.
- Thread-safe, deterministic outputs for identical inputs (tested).
- Dockerfile (slim, non-root user, healthcheck) and `docker-compose.yml`. A `GET /` returns a small informational JSON.
- Security basics: input size limits, optional API key header from env, no pickle loading from untrusted paths (load only from the registered model directory and verify the SHA256 recorded in the registry before loading).

### PHASE 14 — Model registry, versioning, model card
- Version string format `ids-xgb-<major>.<minor>.<patch>` as in the contract; `models/registry.json` lists versions, status (`candidate`, `production`, `archived`), dataset fingerprints, git commit, config hash, metrics pointer, artifact SHA256s.
- Each version folder: `pipeline.joblib` (or booster + preprocessor), `config.yaml`, `feature_schema.json`, `taxonomy.json`, `thresholds.json`, `reference_profile.json`, `metrics.json`, `MODEL_CARD.md` (auto-generated: intended use, **explicit non-use** such as auto-blocking, training data and limits, metrics with CIs, OOD results, known failure modes, fairness-of-data caveats, drift plan, how to retrain).
- Retraining CLI: `python -m varion_ml.cli retrain --profile full` produces a new candidate, compares against production using the same frozen evaluation protocol, and never auto-promotes (promotion is an explicit command).

### PHASE 15 — Testing, reproducibility, polish
- Tests (pytest): data loading, taxonomy completeness, cleaning idempotence, split non-overlap, no-leakage assertions, preprocessing fit-on-train-only (assert test statistics never influence parameters), metric functions vs known hand-computed examples, threshold selection, calibration monotonicity, risk-score properties, evidence template coverage, API contract validation, abstain behavior, determinism, drift functions on synthetic data, "reports contain only artifact-backed numbers".
- Reproducibility: `make smoke` completes end-to-end (download-less, using a tiny committed synthetic-but-clearly-labeled fixture for tests only; real experiments use real data). Seeds fixed; same seed → same metrics within documented tolerance.
- Code quality: type hints on public functions, docstrings, ruff clean, no notebooks with logic, no dead code, no TODO left without an issue note.
- Figures: consistent restrained palette, direct annotation instead of default rainbow legends, readable at slide size, saved as PNG and SVG. They must not look like default matplotlib output and must not look auto-generated.
- Final deliverables list in `reports/DELIVERABLES.md` generated from the files that actually exist.

---

## 8. REPORTING FORMAT (what you print after each phase)
```
PHASE <n> REPORT
Built: ...
Files: ...
Run it: <exact commands>
Measured (from artifacts): <real numbers + file paths>
Verified vs assumed: <CONFIRMED / REFUTED / UNVERIFIABLE list>
Problems / deviations: ...
Questions for the user: ...
Next: Phase <n+1>  [waiting for "continue" if GATE]
```

---

## 9. DEFINITION OF DONE
- [ ] Phase 1 audit confirms or refutes every dataset expectation; discrepancies documented.
- [ ] Taxonomy covers 100% of observed labels, with documented decisions.
- [ ] Splits are leakage-tested; test set used once with a lock file.
- [ ] Baselines + XGBoost/LightGBM/RF compared with identical protocol; feature and imbalance ablations reported.
- [ ] Calibration (ECE reported) and named operating points chosen on validation only.
- [ ] Final metrics with bootstrap CIs, operational-prevalence table, Track B OOD, leave-one-family-out.
- [ ] Abstain/unknown behavior implemented and evaluated.
- [ ] SHAP-based evidence; no free-text generation; risk score documented and tested.
- [ ] Drift library (PSI, KS with correction, sustained-drift trigger) + Track D experiments labeled honestly.
- [ ] Inference API matches both contracts, validated in tests, latency measured, Dockerized.
- [ ] Registry, model card, and one-command reproduction.
- [ ] Every number in docs traceable to an artifact (test enforced).
- [ ] `auto_block` is always false (test enforced).

## 10. THINGS YOU MUST NOT DO
- Do not report accuracy as a headline metric.
- Do not tune or choose thresholds on the test set.
- Do not apply SMOTE, scaling, imputation or feature selection before splitting.
- Do not include IPs/timestamps as model features without an explicit, justified, ablation-backed decision.
- Do not fabricate datasets, "simulate" attack traffic and call it real, or present synthetic perturbation as real drift.
- Do not claim zero-day detection beyond what the leave-one-family-out and OOD experiments show.
- Do not edit files outside `ml/` and `contracts/`.
- Do not silently change either JSON contract.
- Do not continue past a [GATE] without the user's "continue".

## 11. START NOW
Begin with section 14 (repo self-setup), then section 13 (zero-touch bootstrap), then Phase 0, then Phase 1, then continue according to sections 12 and 13 (autonomous mode). Do not ask the user questions that the hardware probe or the files on disk can answer. Ask only when section 12 says to stop.

---

## 12. AUTONOMOUS MODE (OVERRIDES GATES UNLESS A BLOCKER OCCURS)
Hardware: 16 GB RAM, RTX 4050 6 GB VRAM, i7-13650HX. Plan memory for this: keep ALL attack rows, stratified-sample benign rows, chunked parquet reads, downcast dtypes. Measure peak RAM/VRAM and log it.

Do not stop at [GATE] phases. Instead, continue automatically and record each gate's summary in reports/gates/phase_<n>.md. Stop ONLY if:
(a) a required dataset is missing and cannot be downloaded,
(b) Phase 1 refutes a core assumption (e.g., labels or schema differ so the taxonomy cannot be mapped),
(c) a leakage check fails and cannot be fixed with a documented rule,
(d) the machine runs out of memory even with the fallback.

Downloads: try in order: (1) kagglehub/Kaggle CLI using KAGGLE_USERNAME/KAGGLE_KEY if set, (2) for NF-UNSW-NB15-v2 and other UQ datasets, open https://staff.itee.uq.edu.au/marius/NIDS_datasets/ and look for working download links, (3) the Hugging Face mirror Jetlime/NF-CSE-CIC-IDS2018-v2 ONLY as an unofficial fallback after verifying its columns and labels against the audit. If every attempt fails, print exact manual steps and wait. Never fabricate data.

Accuracy goal: maximize PR-AUC and attack recall at a fixed low FPR on validation, using Optuna and the model comparison in Phase 7. Report all results honestly, including bad ones. Never optimize on the test set.

The final test evaluation (Phase 9) still runs exactly once, with --final, after all tuning, calibration and threshold choices are frozen. Autonomous mode never relaxes any rule in section 1.

---

## 13. ZERO-TOUCH MODE (THE USER WANTS TO DO AS LITTLE AS POSSIBLE)
The user will paste one short message and expect you to do everything else yourself. Take ownership of all setup and execution. Do not hand the user a to-do list for things you can do. Section 12 stays in force.

### 13.1 Self-bootstrap (do all of this yourself, in order)
1. Create the folder layout from section 4.3 and a Python virtual environment inside `ml/`. Install every dependency yourself, pinned. If Python 3.11+ is missing, say exactly what to install and wait, because that is a real blocker.
2. Run the hardware probe. If a CUDA GPU is usable, use it for XGBoost. If the GPU or driver is unavailable, **continue on CPU automatically**, log that clearly, and shrink the tuning budget to fit. Never stop just because there is no GPU.
3. Detect RAM and set sample sizes yourself (the target machine has 16 GB RAM, so keep all attack rows and stratify-sample benign rows). Never ask the user for hardware details.
4. Create `.gitignore` entries for data and model binaries, install pre-commit, and make a first commit. Follow section 14 for all git behavior.

### 13.2 Self-download (try in this order, without asking)
1. If a local copy exists in `ml/data/raw/` or the user's Downloads folder with a matching name, use it after verifying columns.
2. Kaggle: if `KAGGLE_USERNAME`/`KAGGLE_KEY` or `~/.kaggle/kaggle.json` exists, download Priority 1 (`dhoogla/nfcsecicids2018v2`), and Priorities 2 and 3 for the optional tracks.
3. If Kaggle credentials are missing, **do not stop**. Use the unofficial Hugging Face mirror `Jetlime/NF-CSE-CIC-IDS2018-v2` (parquet, no login needed) for Priority 1. Verify its columns and labels in the audit, record that it is a mirror in `data/raw/MANIFEST.json`, and note the 95/5 provided split. Re-split properly per Phase 4 rather than trusting it.
4. For NF-UNSW-NB15-v2 and other UQ NetFlow datasets, try to fetch them from `https://staff.itee.uq.edu.au/marius/NIDS_datasets/` and any mirrors you can verify (for example on Hugging Face). Verify columns against Priority 1. If no schema-compatible UNSW NetFlow file can be obtained, **finish Track A completely** and mark Tracks B, C and D as "pending dataset" in the report. Do not block the rest of the project on them.
5. Downloads are large. Use resumable, chunked downloads with retries, check free disk first, and delete temporary archives after verification.

### 13.3 One batch of questions, at most once
If, after trying everything above, you still need something from the user, ask ALL remaining questions in a **single message at the very start**, each with a default you will use if the user says "go". Typical items: Kaggle token (only needed if the mirror path failed), permission to install packages. After that message, never ask again except for the four blockers in section 12.

### 13.4 One command to run everything
Create `make all` (and `python -m varion_ml.cli run-all --profile auto`) that executes phases 1 to 15 in order with resume. `--profile auto` picks `dev` first, validates the pipeline end to end, then runs `full` using the sampling plan from the hardware probe. Run it yourself; stream progress to `reports/progress.log`. If it crashes, fix the cause and resume, up to three attempts, before reporting.

### 13.5 Final handoff (print this at the very end, generated from real files)
- Headline metrics with confidence intervals, each with its source file path.
- What worked, what is pending (missing datasets), and every limitation found.
- The exact 3 commands the user runs to start the API and see a demo detection.
- Files teammates need: `contracts/*.json`, the `GET /v1/schema` output saved to `reports/api_schema.json`, the API base URL and an example request/response.
- The list of things the user must still do manually, if any (expected: push to git; back up `models/`).

---

## 14. REPO SELF-SETUP AND GIT BEHAVIOR (DO THIS FIRST; THE USER DOES NONE OF IT)

### 14.1 Locate and prepare the repository
1. Find the git repository root: use the open workspace folder; if it is not inside a git repo, look for a single obvious clone in the workspace. If there is no git repo at all, run `git init` in the workspace root and tell the user in the final handoff. Never create nested repos inside an existing one.
2. Create `ml/` and `contracts/` at the repo root if missing. **Save this specification as `ml/SPEC.md`** (copy the uploaded/pasted file there, or the original file if it is already on disk) so it stays versioned with the project.
3. Read the existing repo structure first (`ls`, README, existing `.gitignore`, other teammates' folders). Never modify, move or delete anything outside `ml/` and `contracts/`. If the repo already contains files in `ml/` or `contracts/`, read them and extend them without overwriting; if a conflict is unavoidable, stop and report (this is a blocker like those in section 12).
4. Make sure the repo `.gitignore` does not ignore `ml/` or `contracts/`. Append (never replace) entries for `ml/data/`, `ml/models/**/*.joblib`, `ml/models/**/*.bin`, `ml/models/**/*.onnx`, `.venv/`, `__pycache__/`, `*.sqlite` (Optuna studies), and `kaggle.json`.
5. Never print, log or commit credentials. Do not read any secret file other than the Kaggle credentials needed for downloading.

### 14.2 Commits and pushing (the team pushes to `main` continuously)
- Commit after every phase with conventional messages scoped to `ml`, for example `feat(ml): data audit and schema diff`.
- If a remote named `origin` exists and credentials work, after each phase run `git pull --rebase origin <current branch>` and then `git push origin <current branch>`. Use the current branch (the team uses `main`; do not create other branches unless a push to `main` is rejected by protection, in which case use `ml/layer2` and report it).
- If the rebase has conflicts, resolve only conflicts inside `ml/` or `contracts/`; if a conflict touches anyone else's files, abort the rebase, keep working locally, and report it. **Never force-push. Never rewrite shared history.**
- If pushing fails for any reason (no remote, no credentials, no network), continue the work locally, retry after later phases, and list the unpushed commits in the final handoff. Pushing is best-effort and must never block training.
- Never commit datasets, model binaries, caches, or anything over 50 MB. Small JSON/MD/PNG report artifacts and `models/registry.json` and `MODEL_CARD.md` are committed.

### 14.3 Quality-preservation clause (read twice)
Zero-touch mode changes who does the setup, not the standards. Automation does **not** relax any rule in sections 1, 4 to 10, or the Definition of Done. Speed is never a reason to skip leakage checks, calibration, the single frozen test evaluation, bootstrap intervals, tests, or honest reporting of weak results. If time or memory forces a reduction (smaller benign sample, fewer tuning trials, a skipped optional track), do it only through the documented profile mechanism, log the reduction with its reason in `reports/reductions.md`, and state it in the final handoff. A smaller honest result is always preferred to a bigger unverified one.
