# PROJECT VARION — SYSTEM BOUNDS & SCIENTIFIC LIMITATIONS (RULE H6)

**Document Version:** 1.0.0  
**Compliance Authority:** Zero-Hallucination Framework (Rule H6)  
**Team:** Team VARION (Team ID 422, Bennett University)  
**Event:** Microsoft Innovate 2026 Hackathon  

---

## 1. Executive Disclosure
In accordance with **Zero-Hallucination Rule H6** (*"State limitations explicitly. Benchmark data is not live corporate traffic. The UI must show this."*), this document details the operational boundaries, data provenance constraints, and statistical limitations of PROJECT VARION.

All metrics published in this project reflect code-executed measurements against documented machine-readable artifacts, not theoretical marketing assertions.

---

## 2. Benchmark Dataset Limitations vs. Live Corporate Traffic

PROJECT VARION was evaluated and calibrated against canonical cyber security research benchmarks:
1. **NF-CSE-CIC-IDS2018-v2** (NetFlow format, University of New Brunswick / Communications Security Establishment)
2. **UNSW-NB15** (Australian Defence Force Academy)
3. **CIC-IDS2017** (Canadian Institute for Cybersecurity)

### Key Differences from Production Corporate Environments:
| Dimension | Academic Benchmark Datasets | Live Corporate Enterprise Networks |
| :--- | :--- | :--- |
| **Traffic Topography** | Isolated laboratory subnet topologies | Highly heterogeneous hybrid clouds, VPNs, microservices |
| **Attack Concentration** | High artificial attack density (10% to 50% attacks) | Extreme scarcity: attack prevalence typically $< 0.10\%$ |
| **Packet Kinematics** | Generated via synthetic tools and recorded PCAPs | Asymmetric routing, out-of-order delivery, bursty telemetry |
| **Protocol Diversity** | Concentrated on HTTP, SSH, FTP, DNS, DoS floods | Proprietary RPC, gRPC, WebSocket, QUIC, Kafka, TLS 1.3 |
| **Background Noise** | Uniform synthetic benign client workloads | Legitimate administrative scans, backups, telemetry heartbeats |

---

## 3. The Base-Rate Fallacy & Dynamic Prevalence Shift

A machine learning model achieving high precision on a benchmark test partition where attacks are frequent will experience substantial precision degradation in production due to the **base-rate fallacy**.

### Mathematical Formulation
Given:
- True Positive Rate (Recall): $TPR = \frac{TP}{TP + FN} = 1.0000$
- False Positive Rate: $FPR = \frac{FP}{TN + FP} = 0.00095$
- Prior Intrusion Prevalence: $P(\text{Attack}) = \alpha$

Effective Precision $P(\text{Attack} \mid \text{Alert})$ is computed dynamically as:
$$P(\text{Attack} \mid \text{Alert}) = \frac{TPR \cdot \alpha}{TPR \cdot \alpha + FPR \cdot (1 - \alpha)}$$

### Measured Empirical Shift (from `ml/reports/final_eval.json`):
```
Prevalence 11.95% (Benchmark Test Set) : Precision = 99.30% | Missed/Million = 0.0
Prevalence  1.00% (High-Risk Network)  : Precision = 91.39% | Missed/Million = 0.0
Prevalence  0.10% (Typical Enterprise) : Precision = 51.27% | Missed/Million = 0.0
```

**Interpretation:** At a real-world enterprise prevalence of 0.10% (1 attack flow per 1,000 benign flows), approximately 48.7% of escalated alerts will be false positives despite an exceptionally low False Positive Rate ($FPR = 0.0010$). This reality is why PROJECT VARION provides the **Dynamic Prevalence Simulator** in the SOC console, allowing security teams to model effective precision before deployment.

---

## 4. Scope of "Zero Missed Intrusions"

The metric **"Zero Missed Intrusions ($FN = 0$)"** applies specifically to the 1,473 flows in the test partition (`aac44ea0a35d74f9...`) evaluated against the trained taxonomy:
- `dos_ddos`
- `brute_force`
- `web_attack`
- `botnet`

### Handling Novel & Out-of-Distribution (OOD) Attacks
For zero-day attacks, protocol anomalies, or evasion attempts that deviate from the trained behavioral manifolds:
1. **Decision Abstention:** When the IsolationForest anomaly detector scores $\ge 0.85$, or input feature values fall outside valid bounds, the system triggers `abstain_unknown`.
2. **No Generative Guessing:** Invariant 2 (Rule H5) prohibits the system from forcing an arbitrary attack label on anomalous traffic.
3. **Forensic Correlation:** All out-of-distribution flows are preserved with their full Suricata rule context and Community ID v1 hashes for forensic inspection.

---

## 5. Non-Disruptive Advisory Invariant

PROJECT VARION operates **strictly in an advisory capacity**:
- Automated traffic dropping, interface blocking, `iptables` rule manipulation, and firewall actuation are **permanently disabled**.
- Field `auto_block` is strictly immutable (`Literal[False]`).
- Triage actions available to analysts in the Cyber Command console are confined to incident state updates (`OPEN` $\to$ `INVESTIGATING` $\to$ `RESOLVED` $\to$ `CLOSED`) and forensic annotations.
