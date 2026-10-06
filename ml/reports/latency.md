# Real-Time Latency & Throughput Benchmark Report (Phase 13)

## Single-Event Inference Latency
- **Repetitions Measured**: 150
- **p50 (Median) Latency**: **16.39 ms**
- **p90 Latency**: **17.49 ms**
- **p95 Latency**: **23.09 ms**
- **p99 Latency**: **23.48 ms**
- **Mean Latency**: 17.02 ms (Min: 16.03 ms, Max: 23.72 ms)

## Vectorized Batch Throughput Scaling

| Batch Size | Batch Latency (ms) | Latency Per Event (ms) | Throughput (Events/sec) |
| :--- | :--- | :--- | :--- |
| 10 | 83.62 ms | 8.362 ms | **119.6 eps** |
| 50 | 372.42 ms | 7.448 ms | **134.3 eps** |
| 100 | 732.87 ms | 7.329 ms | **136.4 eps** |
| 250 | 2038.62 ms | 8.154 ms | **122.6 eps** |
| 500 | 3882.96 ms | 7.766 ms | **128.8 eps** |

*All figures measured directly on target hardware via `ml/scripts/benchmark_latency.py`.*