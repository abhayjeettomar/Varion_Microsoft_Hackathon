// ============================================================================
// VARION ANALYST CONSOLE - CENTRAL CONTENT & AUDITABLE PROJECT FACTS
// Source: PART 1 PROJECT FACTS (STRICT COMPLIANCE - ZERO HALLUCINATION)
// Rule: Each sentence, metric, and fact appears in exactly ONE place in the UI.
// ============================================================================

export type ThreatClass = 'Normal' | 'DDoS' | 'Probe' | 'R2L' | 'U2R' | 'Botnet';
export type SeverityLevel = 'CRITICAL' | 'HIGH' | 'WARNING' | 'NOMINAL' | 'INFO';

export interface SyntheticAlert {
  id: string;
  sourceIp: string;
  destIp: string;
  flowId: string;
  threatClass: ThreatClass;
  severity: SeverityLevel;
  confidencePercent: number; // Tagged ILLUSTRATIVE in UI
  qualitativeReason: string;
  timestamp: string;
  nodeId: string;
  attackPathNodeIds: string[];
  status: 'REVIEW_PENDING' | 'INVESTIGATING' | 'ESCALATED' | 'BENIGN_FLAGGED';
}

export interface SyntheticTimelineEvent {
  id: string;
  alertId: string;
  step: 'DETECTED' | 'SCORED' | 'ANALYST_REVIEW' | 'ANALYST_DECISION';
  time: string;
  summary: string;
  nodeId: string;
}

export const PROJECT_FACTS = {
  identity: {
    name: 'VARION',
    teamId: '422',
    theme: 'Cybersecurity',
    event: 'Microsoft Innovate 2026',
    institution: 'Bennett University, School of Computer Science Engineering & Technology',
    // Header-only copy:
    problemStatementTitle: 'Catch the Attack the Signature Miss',
    problemOneLine: 'Legacy Intrusion Detection Systems fail against evolving zero-day cyber threats.',
    advisoryBadge: 'ADVISORY ONLY - NO AUTO-BLOCK',
    simulationNotice: 'Interactive simulation using synthetic data',
    // About-only copy:
    idea: 'An adaptive ML-driven Network Intrusion Detector that surfaces novel zero-day threats directly to SOC analysts with honest metric reporting and zero automated traffic disruption.',
    solutionLine: 'An enterprise-grade ML anomaly classifier integrated with intelligent SOC alerting.',
    team: [
      { name: 'Abhayjeet Tomar', role: 'Team Leader' },
      { name: 'Arpita' },
      { name: 'Atharva Purohit' },
      { name: 'Aman Kumar Baibhav' },
      { name: 'Umang Mishra' },
    ],
    facultyMentor: 'Deepak Dhillon',
  },

  supportedClasses: ['Normal', 'DDoS', 'Probe', 'R2L', 'U2R', 'Botnet'] as ThreatClass[],

  realResults: {
    tag: 'PRELIMINARY',
    cleanedFlowRecords: '280,000+',
    datasetsUsed: 'CICIDS2017 and UNSW-NB15',
    baselineRandomForestPrAuc: '0.96',
    baselineRandomForestFpr: '<0.02',
    splitType: 'validation split',
  },

  expectedImpact: {
    tag: 'TARGET - NOT MEASURED',
    zeroDayReductionTarget: '65% reduction in undetected zero-day intrusions',
    alertFatigueReductionTarget: '40% drop in SOC analyst alert fatigue',
  },

  projectStatus: {
    done: [
      'Dataset preprocessing',
      'Baseline Random Forest model',
      'Alert JSON schema drafted for Azure Sentinel ingestion'
    ],
    planned: [
      'Tune XGBoost and Isolation Forest ensemble',
      'Live packet streaming via Scapy',
      'Azure Sentinel dashboard demo'
    ],
    plannedNotice: 'Isolation Forest appears only as a planned next-round item.',
  },

  references: [
    { title: 'CICIDS2017', source: 'Canadian Institute for Cybersecurity' },
    { title: 'UNSW-NB15', source: 'Cyber Range Lab, UNSW Canberra' },
    { title: 'Microsoft Sentinel Threat Detection APIs', source: 'Microsoft Learn Documentation' }
  ],

  legalTrademarkLine: 'Microsoft Azure and Azure Sentinel are trademarks of Microsoft. No endorsement is claimed.',
  noAdditionalBenchmarksNotice: 'No benchmark scores beyond the preliminary results are claimed.',

  statusStrip: {
    model: 'baseline Random Forest',
    monitoring: 'periodic',
    mode: 'advisory',
  },

  metricsDefinitions: {
    precision: 'Proportion of flagged flows that are true intrusions.',
    recall: 'Proportion of actual attack flows successfully identified.',
    fpr: 'Proportion of benign traffic erroneously flagged.',
    prAuc: 'Precision-Recall area under curve, prioritising rare threat classes.',
  },

  imbalanceSteps: [
    { step: 1, title: 'SMOTE Interpolation', desc: 'Generates synthetic minority feature points between existing samples.' },
    { step: 2, title: 'Class Rebalancing', desc: 'Combines undersampling of majority flows with targeted oversampling.' },
    { step: 3, title: 'Class-Weighted Loss', desc: 'Penalises misclassifications of rare threats more heavily in the loss function.' }
  ],

  pipelineStages: [
    { number: 1, name: 'Input Data', detail: 'CICIDS / PCAP stream', status: 'DONE' },
    { number: 2, name: 'Preprocessing', detail: 'SMOTE & feature scaling', status: 'DONE' },
    { number: 3, name: 'AI Model', detail: 'Random Forest (baseline) / XGBoost (planned)', status: 'DONE' },
    { number: 4, name: 'Monitoring', detail: 'KS drift detector', status: 'PLANNED' },
    { number: 5, name: 'Output', detail: 'Azure Sentinel SOC alert schema', status: 'DONE' },
    { number: 6, name: 'SOC Analyst Decision', detail: 'Advisory human triage endpoint (no automated traffic drop)', status: 'ENDPOINT' },
  ],

  sentinelSchemaSample: {
    label: 'Illustrative shape, not the final schema',
    jsonPreview: `{
  "$schema": "https://sentinel.azure.com/schemas/2026-01/alert.json",
  "Type": "VarionIntrusionAlert",
  "Properties": {
    "AlertId": "FLOW-0x3A",
    "ModelEngine": "RandomForest-Baseline",
    "InferredClass": "R2L",
    "SeverityScore": "HIGH",
    "DecisionMode": "ADVISORY_ANALYST_TRIAGE",
    "AutoDisruption": false,
    "TargetDestination": "10.0.4.15"
  }
}`
  }
};

// ============================================================================
// SYNTHETIC SIMULATION DATASET
// Label: "Interactive simulation using synthetic data"
// Numbers tagged: "ILLUSTRATIVE"
// ============================================================================

export const SYNTHETIC_ALERTS: SyntheticAlert[] = [
  {
    id: 'SAMPLE-ALERT-0x1A',
    sourceIp: '10.240.12.109',
    destIp: '10.0.0.12',
    flowId: 'FLOW-0x1A',
    threatClass: 'U2R',
    severity: 'CRITICAL',
    confidencePercent: 94, // ILLUSTRATIVE
    qualitativeReason: 'Non-standard privilege escalation vector flagged in validation flow test.',
    timestamp: '14:02:18',
    nodeId: 'NODE-04',
    attackPathNodeIds: ['NODE-01', 'NODE-03', 'NODE-04'],
    status: 'REVIEW_PENDING'
  },
  {
    id: 'SAMPLE-ALERT-0x2B',
    sourceIp: '10.100.8.44',
    destIp: '10.0.2.80',
    flowId: 'FLOW-0x2B',
    threatClass: 'R2L',
    severity: 'HIGH',
    confidencePercent: 88, // ILLUSTRATIVE
    qualitativeReason: 'Anomalous remote authentication sequence identified in synthetic traffic sample.',
    timestamp: '13:58:05',
    nodeId: 'NODE-07',
    attackPathNodeIds: ['NODE-02', 'NODE-05', 'NODE-07'],
    status: 'REVIEW_PENDING'
  },
  {
    id: 'SAMPLE-ALERT-0x3C',
    sourceIp: '10.120.4.19',
    destIp: '10.0.1.5',
    flowId: 'FLOW-0x3C',
    threatClass: 'Botnet',
    severity: 'HIGH',
    confidencePercent: 82, // ILLUSTRATIVE
    qualitativeReason: 'Repeated synchronized connection cadence matching botnet command vector.',
    timestamp: '13:51:40',
    nodeId: 'NODE-08',
    attackPathNodeIds: ['NODE-02', 'NODE-06', 'NODE-08'],
    status: 'REVIEW_PENDING'
  },
  {
    id: 'SAMPLE-ALERT-0x4D',
    sourceIp: '10.160.2.55',
    destIp: '10.0.0.4',
    flowId: 'FLOW-0x4D',
    threatClass: 'Probe',
    severity: 'WARNING',
    confidencePercent: 74, // ILLUSTRATIVE
    qualitativeReason: 'Sequential multi-port scan probe flagged in synthetic subnet flow.',
    timestamp: '13:42:15',
    nodeId: 'NODE-05',
    attackPathNodeIds: ['NODE-01', 'NODE-05'],
    status: 'REVIEW_PENDING'
  },
  {
    id: 'SAMPLE-ALERT-0x5E',
    sourceIp: '10.200.1.90',
    destIp: '10.0.3.11',
    flowId: 'FLOW-0x5E',
    threatClass: 'DDoS',
    severity: 'WARNING',
    confidencePercent: 69, // ILLUSTRATIVE
    qualitativeReason: 'Abnormal volumetric request spike detected on ingress synthetic flow.',
    timestamp: '13:30:00',
    nodeId: 'NODE-03',
    attackPathNodeIds: ['NODE-01', 'NODE-03'],
    status: 'REVIEW_PENDING'
  },
  {
    id: 'SAMPLE-ALERT-0x6F',
    sourceIp: '10.0.1.20',
    destIp: '10.0.1.25',
    flowId: 'FLOW-0x6F',
    threatClass: 'Normal',
    severity: 'NOMINAL',
    confidencePercent: 98, // ILLUSTRATIVE
    qualitativeReason: 'Verified benign cluster telemetry classified within normal feature bounds.',
    timestamp: '13:15:22',
    nodeId: 'NODE-02',
    attackPathNodeIds: ['NODE-01', 'NODE-02'],
    status: 'BENIGN_FLAGGED'
  }
];

export const SYNTHETIC_TIMELINE_EVENTS: SyntheticTimelineEvent[] = [
  {
    id: 'TL-01',
    alertId: 'SAMPLE-ALERT-0x1A',
    step: 'DETECTED',
    time: '14:02:18',
    summary: 'Flow anomaly flagged by baseline Random Forest classifier.',
    nodeId: 'NODE-04'
  },
  {
    id: 'TL-02',
    alertId: 'SAMPLE-ALERT-0x1A',
    step: 'SCORED',
    time: '14:02:19',
    summary: 'Classified as U2R with 94% illustrative confidence; severity assigned as CRITICAL.',
    nodeId: 'NODE-04'
  },
  {
    id: 'TL-03',
    alertId: 'SAMPLE-ALERT-0x1A',
    step: 'ANALYST_REVIEW',
    time: '14:03:05',
    summary: 'Surfaced to SOC queue for human-in-the-loop inspection.',
    nodeId: 'NODE-04'
  },
  {
    id: 'TL-04',
    alertId: 'SAMPLE-ALERT-0x1A',
    step: 'ANALYST_DECISION',
    time: '14:04:12',
    summary: 'Analyst triage pending. Advisory system produces zero automated network disruption.',
    nodeId: 'NODE-04'
  }
];

export interface TopologyNode {
  id: string;
  label: string;
  ip: string;
  tier: number; // 0, 1, 2 for layered depth
  coords: [number, number, number];
  severity: SeverityLevel;
  threatClass?: ThreatClass;
  associatedAlertId?: string;
  connections: string[];
}

export const SYNTHETIC_TOPOLOGY_NODES: TopologyNode[] = [
  { id: 'NODE-01', label: 'Gateway Ingress', ip: '10.0.0.1', tier: 0, coords: [0, 0, 0], severity: 'NOMINAL', connections: ['NODE-02', 'NODE-03', 'NODE-05'] },
  { id: 'NODE-02', label: 'Internal Core', ip: '10.0.1.1', tier: 1, coords: [1.8, 0.6, -0.6], severity: 'NOMINAL', connections: ['NODE-06', 'NODE-07', 'NODE-08'] },
  { id: 'NODE-03', label: 'Web Tier Alpha', ip: '10.0.2.1', tier: 1, coords: [-1.8, 0.8, -0.5], severity: 'WARNING', threatClass: 'DDoS', associatedAlertId: 'SAMPLE-ALERT-0x5E', connections: ['NODE-04'] },
  { id: 'NODE-04', label: 'Auth Subnet', ip: '10.0.0.12', tier: 2, coords: [-2.5, 1.4, -1.5], severity: 'CRITICAL', threatClass: 'U2R', associatedAlertId: 'SAMPLE-ALERT-0x1A', connections: [] },
  { id: 'NODE-05', label: 'App Cluster Beta', ip: '10.0.0.4', tier: 1, coords: [-0.6, -1.2, -0.8], severity: 'WARNING', threatClass: 'Probe', associatedAlertId: 'SAMPLE-ALERT-0x4D', connections: [] },
  { id: 'NODE-06', label: 'Service Mesh', ip: '10.0.1.15', tier: 2, coords: [1.2, -1.0, -1.4], severity: 'NOMINAL', connections: [] },
  { id: 'NODE-07', label: 'Finance Service', ip: '10.0.2.80', tier: 2, coords: [2.6, 1.2, -1.6], severity: 'HIGH', threatClass: 'R2L', associatedAlertId: 'SAMPLE-ALERT-0x2B', connections: [] },
  { id: 'NODE-08', label: 'Egress Broker', ip: '10.0.1.5', tier: 2, coords: [2.2, -0.4, -1.8], severity: 'HIGH', threatClass: 'Botnet', associatedAlertId: 'SAMPLE-ALERT-0x3C', connections: [] },
];
