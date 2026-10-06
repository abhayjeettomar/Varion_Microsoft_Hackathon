# Data Audit Report: unswnb15

## Summary
- **Total Rows Across Files**: 257,673
- **Rows Audited**: 257,673
- **Number of Columns**: 36
- **Duplicate Rate in Sample**: 46.12% (118,831 rows)
- **Timestamp Columns**: None detected

## Label Distribution
### Column: `attack_cat`
| Class | Count | Percentage |
| :--- | :--- | :--- |
| Normal | 93,000 | 36.09% |
| Generic | 58,871 | 22.85% |
| Exploits | 44,525 | 17.28% |
| Fuzzers | 24,246 | 9.41% |
| DoS | 16,353 | 6.35% |
| Reconnaissance | 13,987 | 5.43% |
| Analysis | 2,677 | 1.04% |
| Backdoor | 2,329 | 0.90% |
| Shellcode | 1,511 | 0.59% |
| Worms | 174 | 0.07% |

### Column: `label`
| Class | Count | Percentage |
| :--- | :--- | :--- |
| 1 | 164,673 | 63.91% |
| 0 | 93,000 | 36.09% |

## Identifier Columns
- Identified candidates: `['ct_src_dport_ltm', 'ct_dst_sport_ltm', 'is_sm_ips_ports']`

## Constant & Near-Constant Columns
- Constant: `[]`
- Near-Constant (>99.9% dominant): `[]`

## Column Data Types & Non-Zero Missing
| Column | Dtype | Missing Count | Inf Count |
| :--- | :--- | :--- | :--- |
| `dur` | float | 0 | 0 |
| `proto` | dictionary<values=string, indices=int16, ordered=0> | 0 | 0 |
| `service` | dictionary<values=string, indices=int8, ordered=0> | 0 | 0 |
| `state` | dictionary<values=string, indices=int8, ordered=0> | 0 | 0 |
| `spkts` | int16 | 0 | 0 |
| `dpkts` | int16 | 0 | 0 |
| `sbytes` | int32 | 0 | 0 |
| `dbytes` | int32 | 0 | 0 |
| `rate` | float | 0 | 0 |
| `sload` | float | 0 | 0 |
| `dload` | float | 0 | 0 |
| `sloss` | int16 | 0 | 0 |
| `dloss` | int16 | 0 | 0 |
| `sinpkt` | float | 0 | 0 |
| `dinpkt` | float | 0 | 0 |
| `sjit` | float | 0 | 0 |
| `djit` | float | 0 | 0 |
| `swin` | int16 | 0 | 0 |
| `stcpb` | int64 | 0 | 0 |
| `dtcpb` | int64 | 0 | 0 |
| `dwin` | int16 | 0 | 0 |
| `tcprtt` | float | 0 | 0 |
| `synack` | float | 0 | 0 |
| `ackdat` | float | 0 | 0 |
| `smean` | int16 | 0 | 0 |
| `dmean` | int16 | 0 | 0 |
| `trans_depth` | int16 | 0 | 0 |
| `response_body_len` | int32 | 0 | 0 |
| `ct_src_dport_ltm` | int8 | 0 | 0 |
| `ct_dst_sport_ltm` | int8 | 0 | 0 |
| `is_ftp_login` | int8 | 0 | 0 |
| `ct_ftp_cmd` | int8 | 0 | 0 |
| `ct_flw_http_mthd` | int8 | 0 | 0 |
| `is_sm_ips_ports` | int8 | 0 | 0 |
| `attack_cat` | dictionary<values=string, indices=int8, ordered=0> | 0 | 0 |
| `label` | int8 | 0 | 0 |