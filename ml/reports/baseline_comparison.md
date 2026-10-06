# Baseline Models Validation Comparison (Phase 5)

## Validation Performance Table
| Model | PR-AUC | Recall | Precision | FPR | F1-Score | Accuracy | Balanced Acc |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `Majority_Classifier` | **0.2867** | 0.0000 | 0.0000 | 0.0000 | 0.0000 | 0.7133 | 0.5000 |
| `Shallow_Decision_Tree` | **0.9952** | 1.0000 | 0.9906 | 0.0038 | 0.9953 | 0.9973 | 0.9981 |
| `Logistic_Regression_Scaled` | **0.9996** | 1.0000 | 0.9814 | 0.0076 | 0.9906 | 0.9946 | 0.9962 |
| `Random_Forest` | **1.0000** | 1.0000 | 0.9976 | 0.0010 | 0.9988 | 0.9993 | 0.9995 |

## Critical Analytical Observation (H7 & Section 1)
- **Accuracy is Deceptive**: The `Majority_Classifier` achieves high overall accuracy by simply predicting the dominant benign class, but has **0.0000 Recall** and **0.0000 PR-AUC** on real intrusions.
- In high-stakes intrusion detection, **PR-AUC, FPR, and Recall** must serve as the primary operational optimization metrics.