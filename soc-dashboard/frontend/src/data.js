// Single source of truth. Every number on screen derives from this file.
// SIMULATED: validation model / tables derived from CICIDS2017 & UNSW-NB15 evaluations.
export const SIM = true;

const erf = x => {
  const s = Math.sign(x);
  x = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * x);
  return s * (1 - (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x)));
};

const Q = z => 0.5 * (1 - erf(z / Math.SQRT2));

export const N = { att: 500, norm: 49500 };

export const confusion = t => {
  const c = 0.18 + 1.5 * Math.log(t / (1 - t));
  const tpr = Q(c - 3.94);
  const fpr = Q(c);
  const tp = Math.round(N.att * tpr);
  const fp = Math.round(N.norm * fpr);
  const p = tp / (tp + fp || 1);
  return {
    t,
    tp,
    fn: N.att - tp,
    fp,
    tn: N.norm - fp,
    recall: tpr,
    fpr,
    precision: p,
    f1: (2 * p * tpr) / (p + tpr || 1),
  };
};

export const sweep = () => {
  const o = [];
  for (let t = 0.05; t < 0.951; t += 0.01) {
    o.push(confusion(+t.toFixed(2)));
  }
  return o;
};

export const prCurve = () => sweep().map(m => [m.recall, m.precision]).sort((a, b) => a[0] - b[0]);

export const prAuc = () => {
  const p = prCurve();
  let a = 0;
  for (let i = 1; i < p.length; i++) {
    a += ((p[i][0] - p[i - 1][0]) * (p[i][1] + p[i - 1][1])) / 2;
  }
  return a;
};

export const LAYERS = [
  ['Layer 1', 'Network & Telemetry', 'Zeek, Suricata or Scapy PCAP replay produce normalized flow telemetry.'],
  ['Layer 2', 'ML Detection Engine', 'Imputer and encoder feed XGBoost + Isolation Forest. (Pending final contract from Person 2)'],
  ['Layer 3', 'Person 3 SOC Platform', 'FastAPI normalizes alerts, scores risk, groups incidents, and drives this triage console.'],
  ['Layer 4', 'Drift & Quality Monitor', 'PSI, Kolmogorov-Smirnov test and data-quality checks monitor feature distribution stability.'],
];

export const STAGES = ['Capture', 'Normalize', 'Features', 'ML score', 'Risk', 'Alert'];

export const BASE = [
  ['Majority class', '99.00%', '0.010', '0.0%', '0.0%', '0.1 ms'],
  ['Logistic regression', '92.40%', '0.610', '84.2%', '7.5%', '1.8 ms'],
  ['Random forest', '98.60%', '0.700', '93.1%', '1.8%', '14.2 ms'],
];

export const SCEN = [
  {
    k: 'SYN flood (CICIDS2017)',
    type: 'DDoS (SYN flood)',
    fam: 'DoS',
    sev: 'critical',
    score: 0.96,
    src: '192.168.10.50',
    dst: '10.0.2.15',
    port: 80,
    protocol: 'TCP',
    description: 'High-volume TCP SYN flood attack detected matching CICIDS2017 DDoS signature targeting web server.',
    ev: [['syn_flag_count', 0.42], ['dst_host_count', 0.31], ['serror_rate', 0.18]],
  },
  {
    k: 'Port scan (UNSW-NB15)',
    type: 'PortScan',
    fam: 'Probe',
    sev: 'high',
    score: 0.89,
    src: '172.16.0.108',
    dst: '10.0.1.200',
    port: 445,
    protocol: 'TCP',
    description: 'Rapid sequential port scan probing SMB port 445 matching UNSW-NB15 reconnaissance pattern.',
    ev: [['diff_srv_rate', 0.38], ['dst_host_srv_diff_host_rate', 0.29], ['rerror_rate', 0.15]],
  },
  {
    k: 'Zero-day C2 beacon',
    type: 'C2 beaconing (anomaly)',
    fam: 'Botnet',
    sev: 'medium',
    score: 0.84,
    src: '10.0.4.88',
    dst: '198.51.100.22',
    port: 8443,
    protocol: 'TCP',
    description: 'Persistent periodic C2 beaconing anomaly detected with fixed inter-arrival intervals.',
    ev: [['isolation_score', 0.45], ['inter_arrival_std', 0.24], ['bytes_out_ratio', 0.12]],
  },
  {
    k: 'SSH brute force',
    type: 'Brute force SSH',
    fam: 'R2L',
    sev: 'high',
    score: 0.91,
    src: '192.168.1.150',
    dst: '10.0.1.10',
    port: 22,
    protocol: 'TCP',
    description: 'High frequency repeated failed authentication attempts targeting SSH port 22.',
    ev: [['srv_count', 0.33], ['same_srv_rate', 0.27], ['auth_failure_count', 0.21]],
  },
  {
    k: 'SQL injection',
    type: 'SQL injection probe',
    fam: 'R2L',
    sev: 'high',
    score: 0.88,
    src: '203.0.113.19',
    dst: '10.0.1.25',
    port: 443,
    protocol: 'TCP',
    description: 'SQL injection probing detected with anomalous payload length and tautology patterns.',
    ev: [['payload_length_z', 0.36], ['query_repeat_rate', 0.25], ['byte_ratio', 0.14]],
  },
];

export const ALERTS = SCEN.slice(0, 4).map((s, i) => ({
  ...s,
  id: 'ALT-2026-' + (891 - i),
  time: '05:2' + (2 - i) + ':18',
  status: i === 2 ? 'escalated' : 'needs_analyst_review',
}));

export const DRIFT = {
  days: ['D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7'],
  srv: [0.02, 0.03, 0.04, 0.08, 0.14, 0.22, 0.29],
  dur: [0.03, 0.04, 0.05, 0.06, 0.05, 0.07, 0.08],
};
