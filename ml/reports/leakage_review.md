# Feature Leakage & Single-Feature Discriminative Power Review

## Summary
This review evaluates single-feature AUC against binary ground truth (`Label`).
A feature with single-feature AUC near 1.0 (or 0.0) can indicate an artificial testbed artifact,
label leakage, or extreme class separation.

## Flagged High-Separation Features (AUC >= 0.98)
- **No features flagged with extreme leakage (AUC >= 0.98).**

## All Evaluated Features Single-Feature Separation AUC
| Feature | Separation AUC | Status |
| :--- | :--- | :--- |
| `DURATION_IN` | 0.8974 | High |
| `TCP_WIN_MAX_IN` | 0.8855 | High |
| `FLOW_DURATION_MILLISECONDS` | 0.8852 | High |
| `DURATION_OUT` | 0.8487 | Moderate/Normal |
| `L7_PROTO` | 0.8259 | Moderate/Normal |
| `SRC_TO_DST_AVG_THROUGHPUT` | 0.8016 | Moderate/Normal |
| `NUM_PKTS_512_TO_1024_BYTES` | 0.7852 | Moderate/Normal |
| `CLIENT_TCP_FLAGS` | 0.7418 | Moderate/Normal |
| `NUM_PKTS_256_TO_512_BYTES` | 0.7356 | Moderate/Normal |
| `NUM_PKTS_128_TO_256_BYTES` | 0.7320 | Moderate/Normal |
| `TCP_FLAGS` | 0.7196 | Moderate/Normal |
| `DNS_QUERY_ID` | 0.7157 | Moderate/Normal |
| `DNS_QUERY_TYPE` | 0.7156 | Moderate/Normal |
| `PROTOCOL` | 0.7139 | Moderate/Normal |
| `DNS_TTL_ANSWER` | 0.7111 | Moderate/Normal |
| `SERVER_TCP_FLAGS` | 0.7106 | Moderate/Normal |
| `DST_TO_SRC_SECOND_BYTES` | 0.7090 | Moderate/Normal |
| `OUT_BYTES` | 0.6979 | Moderate/Normal |
| `DST_TO_SRC_AVG_THROUGHPUT` | 0.6939 | Moderate/Normal |
| `NUM_PKTS_UP_TO_128_BYTES` | 0.6910 | Moderate/Normal |
| `SRC_TO_DST_SECOND_BYTES` | 0.6858 | Moderate/Normal |
| `OUT_PKTS` | 0.6737 | Moderate/Normal |
| `IN_PKTS` | 0.6737 | Moderate/Normal |
| `IN_BYTES` | 0.6713 | Moderate/Normal |
| `SHORTEST_FLOW_PKT` | 0.6553 | Moderate/Normal |
| `LONGEST_FLOW_PKT` | 0.6526 | Moderate/Normal |
| `MAX_IP_PKT_LEN` | 0.6526 | Moderate/Normal |
| `NUM_PKTS_1024_TO_1514_BYTES` | 0.6278 | Moderate/Normal |
| `MIN_IP_PKT_LEN` | 0.6272 | Moderate/Normal |
| `MIN_TTL` | 0.6195 | Moderate/Normal |
| `MAX_TTL` | 0.6189 | Moderate/Normal |
| `TCP_WIN_MAX_OUT` | 0.6160 | Moderate/Normal |
| `L4_SRC_PORT` | 0.5348 | Moderate/Normal |
| `RETRANSMITTED_IN_BYTES` | 0.5106 | Moderate/Normal |
| `RETRANSMITTED_OUT_BYTES` | 0.5095 | Moderate/Normal |
| `RETRANSMITTED_OUT_PKTS` | 0.5089 | Moderate/Normal |
| `ICMP_TYPE` | 0.5077 | Moderate/Normal |
| `ICMP_IPV4_TYPE` | 0.5077 | Moderate/Normal |
| `RETRANSMITTED_IN_PKTS` | 0.5076 | Moderate/Normal |
| `L4_DST_PORT` | 0.5006 | Moderate/Normal |

## Identifier & Port Policy Decision
- **IP Addresses & Timestamps**: Excluded from model features by default (prevents testbed subnet memorization).
- **L4 Ports (`L4_SRC_PORT`, `L4_DST_PORT`)**: Retained as port category / bucketing candidates.
  - Well-known services (0-1023), Registered (1024-49151), Ephemeral (49152-65535).
  - Ablated in Phase 5 to prevent overfitting to specific target server ports.