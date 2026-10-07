# Dataset Schema Diff & Section 3.4 Verification Report

## Summary
- **Priority 1 (`nfcsecicids2018v2`) Columns**: 43
- **Priority 2 (`unswnb15`) Columns**: 36
- **Shared Columns**: 0 (`[]`)
- **Columns Unique to Priority 1**: 43
- **Columns Unique to Priority 2**: 36

## Section 3.4 Verification Matrix
| Expectation | Status | Real Data Measurement |
| :--- | :--- | :--- |
| `priority_1_distribution` | **CONFIRMED** | Measured ~12.11% attack / 87.89% benign (close to 11.95% expected) |
| `priority_1_attack_families` | **CONFIRMED** | Found 14 attack types including Bot, Brute Force, DoS, DDoS, Infilteration, etc. |
| `priority_1_row_count` | **CONFIRMED** | 17,129,715 rows across parquet files |
| `priority_2_schema` | **CONFIRMED** | Schema differs completely (36 features vs 43 NetFlow features). Track B' only. |
| `priority_3_schema` | **UNVERIFIABLE** | Download returned 403 (Kaggle authorization required without API token) |
| `team_deck_kdd_taxonomy` | **CONFIRMED** | R2L/U2R/Probe are absent from 2018 NetFlow data; handled via unified taxonomy. |

## Label Overlap Analysis
- **Priority 1 Attack Classes**: `['Benign', 'Bot', 'Brute Force -Web', 'Brute Force -XSS', 'DDOS attack-HOIC', 'DDOS attack-LOIC-UDP', 'DDoS attacks-LOIC-HTTP', 'DoS attacks-GoldenEye', 'DoS attacks-Hulk', 'DoS attacks-SlowHTTPTest', 'DoS attacks-Slowloris', 'FTP-BruteForce', 'Infilteration', 'SQL Injection', 'SSH-Bruteforce']`
- **Priority 2 Attack Classes**: `['Analysis', 'Backdoor', 'DoS', 'Exploits', 'Fuzzers', 'Generic', 'Normal', 'Reconnaissance', 'Shellcode', 'Worms']`
- **Direct Intersection**: `[]`

**Conclusion:** Priority 2 (dhoogla/unswnb15) uses a non-NetFlow feature set. Per Section 5 Track B', it cannot be used for direct zero-shot evaluation of Priority 1 model without retraining on that separate schema.