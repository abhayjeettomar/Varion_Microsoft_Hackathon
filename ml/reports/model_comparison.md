# Model Comparison & Tuning Report (Profile: `smoke`)

## Stage 1 Binary Model Candidates
| Candidate | PR-AUC | Recall | Precision | FPR | F1-Score | Train Time (s) | Peak RAM (MB) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `XGBoost` | **1.0000** | 1.0000 | 0.9976 | 0.0010 | 0.9988 | 0.08s | 0.2 MB |
| `LightGBM` | **1.0000** | 1.0000 | 0.9976 | 0.0010 | 0.9988 | 0.06s | 1.97 MB |
| `RandomForest` | **1.0000** | 1.0000 | 0.9976 | 0.0010 | 0.9988 | 0.2s | 2.22 MB |

## 5-Seed Robustness Stability (Seeds 42 to 46)
- **PR-AUC**: `1.0000 ± 0.00000`
- **Recall**: `1.0000 ± 0.00000`
- **FPR**: `0.0010 ± 0.00000`

## Frozen Production Architecture
- **Artifact**: `models/ids-xgb-1.0.0/pipeline.joblib` (0.78 MB)
- **Trained Families**: `['brute_force', 'dos_ddos', 'web_attack']`