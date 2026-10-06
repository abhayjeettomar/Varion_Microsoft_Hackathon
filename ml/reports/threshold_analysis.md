# Operating Threshold & SOC Prevalence Analysis (ids-xgb-1.0.0)

## Validation Data Fingerprint
- **Validation File SHA256**: `bafba4495b8ff372...`
- **Default Operating Mode**: `balanced` (Threshold = `0.03`)

## Probability Calibration Performance
- **Chosen Method**: `sigmoid`
- **Raw Brier / ECE**: `0.00065` / `0.00097`
- **Calibrated Brier / ECE**: `0.00128` / `0.00157`

## Named Operating Points Summary
| Operating Point | Threshold | Recall | Precision | FPR | F1-Score |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `balanced` | `0.03` | 1.0000 | 0.9976 | 0.0010 | 0.9988 |
| `high_recall` | `0.03` | 1.0000 | 0.9976 | 0.0010 | 0.9988 |
| `low_fpr` | `0.01` | 1.0000 | 0.9929 | 0.0029 | 0.9965 |

## Operational Prevalence Simulation (Expected SOC Load)
Under varying enterprise traffic scenarios (measured benchmark rate, 1%, and 0.1% attack prevalence):

### Operating Point: `balanced` (Threshold = 0.03)
| Traffic Attack Rate | Precision (PPV) | Alerts / Million Flows | Missed Attacks / Million |
| :--- | :--- | :--- | :--- |
| 11.95% | **99.30%** | 120,338.6 | 0.0 |
| 1.00% | **91.38%** | 10,942.9 | 0.0 |
| 0.10% | **51.24%** | 1,951.4 | 0.0 |

### Operating Point: `high_recall` (Threshold = 0.03)
| Traffic Attack Rate | Precision (PPV) | Alerts / Million Flows | Missed Attacks / Million |
| :--- | :--- | :--- | :--- |
| 11.95% | **99.30%** | 120,338.6 | 0.0 |
| 1.00% | **91.38%** | 10,942.9 | 0.0 |
| 0.10% | **51.24%** | 1,951.4 | 0.0 |

### Operating Point: `low_fpr` (Threshold = 0.01)
| Traffic Attack Rate | Precision (PPV) | Alerts / Million Flows | Missed Attacks / Million |
| :--- | :--- | :--- | :--- |
| 11.95% | **97.94%** | 122,015.7 | 0.0 |
| 1.00% | **77.95%** | 12,828.6 | 0.0 |
| 0.10% | **25.95%** | 3,854.3 | 0.0 |
