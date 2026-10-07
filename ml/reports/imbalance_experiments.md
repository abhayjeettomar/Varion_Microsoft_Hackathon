# Imbalance Handling Strategies Evaluation (Phase 6)

## Validation Metric Comparison
| Strategy | PR-AUC | Recall | Precision | FPR | F1-Score | Brier Score |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `1_None` 🏆 (Winner) | **1.0000** | 1.0000 | 0.9976 | 0.0010 | 0.9988 | 0.00038 |
| `2_Class_Weights` | **1.0000** | 1.0000 | 1.0000 | 0.0000 | 1.0000 | 0.00014 |
| `3_Random_Undersampling` | **1.0000** | 1.0000 | 0.9976 | 0.0010 | 0.9988 | 0.00073 |
| `4_SMOTE` | **1.0000** | 1.0000 | 0.9976 | 0.0010 | 0.9988 | 0.00033 |

## Methodological Conclusions
- **Winning Strategy**: `1_None`.
- As anticipated in the specification (Section 6), class weights (`scale_pos_weight`) and tree-based thresholds match or outperform artificial oversampling (SMOTE) without introducing synthetic flow artifacts.
- All resampling occurred strictly within training partitions; validation remained 100% natural and unresampled.