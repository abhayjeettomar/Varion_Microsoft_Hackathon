# Data Audit Report: nfcsecicids2018v2

## Summary
- **Total Rows Across Files**: 17,129,715
- **Rows Audited**: 500,000
- **Number of Columns**: 43
- **Duplicate Rate in Sample**: 0.00% (3 rows)
- **Timestamp Columns**: None detected

## Label Distribution
### Column: `Label`
| Class | Count | Percentage |
| :--- | :--- | :--- |
| 0 | 439,458 | 87.89% |
| 1 | 60,542 | 12.11% |

### Column: `Attack`
| Class | Count | Percentage |
| :--- | :--- | :--- |
| Benign | 439,458 | 87.89% |
| DDOS attack-HOIC | 29,113 | 5.82% |
| DoS attacks-Hulk | 11,631 | 2.33% |
| DDoS attacks-LOIC-HTTP | 8,112 | 1.62% |
| Bot | 3,594 | 0.72% |
| Infilteration | 3,172 | 0.63% |
| SSH-Bruteforce | 2,559 | 0.51% |
| DoS attacks-GoldenEye | 807 | 0.16% |
| FTP-BruteForce | 713 | 0.14% |
| DoS attacks-SlowHTTPTest | 415 | 0.08% |
| DoS attacks-Slowloris | 279 | 0.06% |
| Brute Force -Web | 64 | 0.01% |
| DDOS attack-LOIC-UDP | 46 | 0.01% |
| Brute Force -XSS | 27 | 0.01% |
| SQL Injection | 10 | 0.00% |

## Identifier Columns
- Identified candidates: `['L4_SRC_PORT', 'L4_DST_PORT', 'MIN_IP_PKT_LEN', 'MAX_IP_PKT_LEN', 'ICMP_IPV4_TYPE', 'DNS_QUERY_ID']`

## Constant & Near-Constant Columns
- Constant: `['FTP_COMMAND_RET_CODE']`
- Near-Constant (>99.9% dominant): `[]`

## Column Data Types & Non-Zero Missing
| Column | Dtype | Missing Count | Inf Count |
| :--- | :--- | :--- | :--- |
| `L4_SRC_PORT` | int32 | 0 | 0 |
| `L4_DST_PORT` | int32 | 0 | 0 |
| `PROTOCOL` | int8 | 0 | 0 |
| `L7_PROTO` | float | 0 | 0 |
| `IN_BYTES` | int32 | 0 | 0 |
| `IN_PKTS` | int32 | 0 | 0 |
| `OUT_BYTES` | int32 | 0 | 0 |
| `OUT_PKTS` | int32 | 0 | 0 |
| `TCP_FLAGS` | int16 | 0 | 0 |
| `CLIENT_TCP_FLAGS` | int16 | 0 | 0 |
| `SERVER_TCP_FLAGS` | int16 | 0 | 0 |
| `FLOW_DURATION_MILLISECONDS` | int32 | 0 | 0 |
| `DURATION_IN` | int32 | 0 | 0 |
| `DURATION_OUT` | int32 | 0 | 0 |
| `MIN_TTL` | int16 | 0 | 0 |
| `MAX_TTL` | int16 | 0 | 0 |
| `LONGEST_FLOW_PKT` | int32 | 0 | 0 |
| `SHORTEST_FLOW_PKT` | int16 | 0 | 0 |
| `MIN_IP_PKT_LEN` | int16 | 0 | 0 |
| `MAX_IP_PKT_LEN` | int32 | 0 | 0 |
| `SRC_TO_DST_SECOND_BYTES` | double | 0 | 0 |
| `DST_TO_SRC_SECOND_BYTES` | double | 0 | 0 |
| `RETRANSMITTED_IN_BYTES` | int32 | 0 | 0 |
| `RETRANSMITTED_IN_PKTS` | int16 | 0 | 0 |
| `RETRANSMITTED_OUT_BYTES` | int32 | 0 | 0 |
| `RETRANSMITTED_OUT_PKTS` | int16 | 0 | 0 |
| `SRC_TO_DST_AVG_THROUGHPUT` | int64 | 0 | 0 |
| `DST_TO_SRC_AVG_THROUGHPUT` | int64 | 0 | 0 |
| `NUM_PKTS_UP_TO_128_BYTES` | int32 | 0 | 0 |
| `NUM_PKTS_128_TO_256_BYTES` | int16 | 0 | 0 |
| `NUM_PKTS_256_TO_512_BYTES` | int16 | 0 | 0 |
| `NUM_PKTS_512_TO_1024_BYTES` | int16 | 0 | 0 |
| `NUM_PKTS_1024_TO_1514_BYTES` | int32 | 0 | 0 |
| `TCP_WIN_MAX_IN` | int32 | 0 | 0 |
| `TCP_WIN_MAX_OUT` | int32 | 0 | 0 |
| `ICMP_TYPE` | int32 | 0 | 0 |
| `ICMP_IPV4_TYPE` | int16 | 0 | 0 |
| `DNS_QUERY_ID` | int32 | 0 | 0 |
| `DNS_QUERY_TYPE` | int16 | 0 | 0 |
| `DNS_TTL_ANSWER` | int32 | 0 | 0 |
| `FTP_COMMAND_RET_CODE` | int8 | 0 | 0 |
| `Label` | int8 | 0 | 0 |
| `Attack` | string | 0 | 0 |