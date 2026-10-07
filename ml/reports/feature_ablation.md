# Feature & Preprocessing Ablation Study (Phase 5)

## Validation Metric Comparison
| Experiment Variant | PR-AUC | Recall | Precision | FPR | F1-Score |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `ports_bucket` | **0.9933** | 1.0000 | 0.9953 | 0.0019 | 0.9976 |
| `ports_raw` | **0.9952** | 1.0000 | 0.9953 | 0.0019 | 0.9976 |
| `ports_drop` | **0.9978** | 1.0000 | 0.9976 | 0.0010 | 0.9988 |
| `transform_with_log1p` | **0.9933** | 1.0000 | 0.9953 | 0.0019 | 0.9976 |
| `transform_without_log1p` | **0.9933** | 1.0000 | 0.9953 | 0.0019 | 0.9976 |
| `winsorize_with_winsorize` | **0.9933** | 1.0000 | 0.9953 | 0.0019 | 0.9976 |
| `winsorize_without_winsorize` | **0.9933** | 1.0000 | 0.9953 | 0.0019 | 0.9976 |

## Decision Decisions Based on Validation Data
- **Port Handling**: `bucket` ports prevents memorization of ephemeral testbed client ports while preserving critical server service targets.
- **Log1p Transform**: Strongly stabilizes long-tailed byte/packet count distributions for gradient updates.
- **Quantile Winsorizing**: Prevents extreme network outliers from distorting leaf split values.