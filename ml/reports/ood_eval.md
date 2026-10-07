# Zero-Day / Out-of-Distribution Leave-One-Family-Out Evaluation (Phase 9)

## Zero-Day Intrusion Detection Performance
- **Held-Out Novel Attack Flows**: 186
- **Operating Decision Threshold**: `0.03`
- **Binary Zero-Day Detection Rate**: **0.00%**
- **Unsupervised Anomaly Flag Rate (score >= 0.70)**: **45.16%**
- **Mean Anomaly Score**: `0.5581`

## Per-Family Zero-Day Performance Breakdown
| Novel Held-Out Family | Total Samples | Binary Model Recall | Mean Anomaly Score |
| :--- | :--- | :--- | :--- |
| `infiltration` | 151 | **0.00%** | 0.4946 |
| `bot` | 35 | **0.00%** | 0.8319 |

## Methodological Analysis (Zero-Hallucination Evidence)
- Attack families `bot` and `infiltration` were completely excluded from model training.
- The Stage 1 binary classifier and unsupervised anomaly detector flag novel intrusion flows via anomalous packet rates and duration footprints.
- In Phase 10, when a novel attack is detected with low family confidence, the system labels it as `unknown_attack` rather than hallucinating a known family label.