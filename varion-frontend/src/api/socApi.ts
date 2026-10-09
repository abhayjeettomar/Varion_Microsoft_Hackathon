import { SYNTHETIC_ALERTS, SyntheticAlert, ThreatClass, SeverityLevel } from '../content/projectFacts';

export interface BackendAlert {
  alert_id: string;
  timestamp: string;
  source_ip: string;
  destination_ip: string;
  source_port?: number;
  destination_port?: number;
  protocol: string;
  attack_type: string;
  confidence: number;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  description?: string;
  status: string;
  incident_id?: string | null;
  risk_score: number;
}

export interface DashboardSummary {
  total_alerts: number;
  total_incidents: number;
  unresolved_incidents: number;
  high_risk_alerts: number;
  critical_alerts: number;
  severity_distribution: {
    alerts: Record<string, number>;
    incidents: Record<string, number>;
  };
  recent_alerts: BackendAlert[];
  system_status: string;
  generated_at: string;
}

export interface Layer2Metrics {
  validation_summary?: {
    model_version?: string;
    dataset_records?: number;
    pr_auc?: number;
    roc_auc?: number;
    fpr?: number;
    f1_score?: number;
    precision?: number;
    recall?: number;
  };
  thresholds?: {
    default_mode?: string;
    default_threshold?: number;
  };
  live_tracker?: {
    uptime_seconds?: number;
    requests_total?: number;
    latency_p50_ms?: number;
    latency_p95_ms?: number;
  };
}

const API_BASE = '/api/v1';

function mapThreatClass(raw: string): ThreatClass {
  const lower = (raw || '').toLowerCase();
  if (lower.includes('ddos') || lower.includes('dos')) return 'DDoS';
  if (lower.includes('scan') || lower.includes('probe') || lower.includes('recon')) return 'Probe';
  if (lower.includes('u2r') || lower.includes('privilege') || lower.includes('root')) return 'U2R';
  if (lower.includes('r2l') || lower.includes('brute') || lower.includes('auth')) return 'R2L';
  if (lower.includes('bot') || lower.includes('c2') || lower.includes('beacon') || lower.includes('malware')) return 'Botnet';
  if (lower.includes('benign') || lower.includes('normal')) return 'Normal';
  return 'Probe';
}

function mapSeverity(raw: string): SeverityLevel {
  const upper = (raw || '').toUpperCase();
  if (upper === 'CRITICAL') return 'CRITICAL';
  if (upper === 'HIGH') return 'HIGH';
  if (upper === 'MEDIUM') return 'WARNING';
  if (upper === 'LOW') return 'NOMINAL';
  return 'WARNING';
}

function mapNodeAssignment(threatClass: ThreatClass, index: number): { nodeId: string; attackPathNodeIds: string[] } {
  switch (threatClass) {
    case 'DDoS':
      return { nodeId: 'NODE-03', attackPathNodeIds: ['NODE-01', 'NODE-03'] };
    case 'U2R':
      return { nodeId: 'NODE-04', attackPathNodeIds: ['NODE-01', 'NODE-03', 'NODE-04'] };
    case 'Probe':
      return { nodeId: 'NODE-05', attackPathNodeIds: ['NODE-01', 'NODE-05'] };
    case 'R2L':
      return { nodeId: 'NODE-07', attackPathNodeIds: ['NODE-02', 'NODE-05', 'NODE-07'] };
    case 'Botnet':
      return { nodeId: 'NODE-08', attackPathNodeIds: ['NODE-02', 'NODE-06', 'NODE-08'] };
    case 'Normal':
    default:
      return { nodeId: 'NODE-02', attackPathNodeIds: ['NODE-01', 'NODE-02'] };
  }
}

export function mapBackendAlertToSynthetic(backendAlert: BackendAlert, index: number): SyntheticAlert {
  const threatClass = mapThreatClass(backendAlert.attack_type);
  const severity = mapSeverity(backendAlert.severity);
  const { nodeId, attackPathNodeIds } = mapNodeAssignment(threatClass, index);

  let formattedTime = backendAlert.timestamp;
  try {
    const d = new Date(backendAlert.timestamp);
    if (!isNaN(d.getTime())) {
      formattedTime = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    }
  } catch {
    // keep original
  }

  const confidencePercent = Math.min(100, Math.max(10, Math.round(
    backendAlert.confidence <= 1 ? backendAlert.confidence * 100 : backendAlert.confidence
  )));

  let status: SyntheticAlert['status'] = 'REVIEW_PENDING';
  const stUpper = (backendAlert.status || '').toUpperCase();
  if (stUpper === 'INVESTIGATING') status = 'INVESTIGATING';
  else if (stUpper === 'ESCALATED') status = 'ESCALATED';
  else if (stUpper === 'RESOLVED' || stUpper === 'BENIGN_FLAGGED') status = 'BENIGN_FLAGGED';

  return {
    id: `ALERT-0x${backendAlert.alert_id.substring(0, 4).toUpperCase()}`,
    sourceIp: backendAlert.source_ip,
    destIp: backendAlert.destination_ip,
    flowId: `FLOW-0x${backendAlert.alert_id.substring(0, 4).toUpperCase()}`,
    threatClass,
    severity,
    confidencePercent,
    qualitativeReason: backendAlert.description || `${backendAlert.attack_type} detected with risk score ${backendAlert.risk_score}/100.`,
    timestamp: formattedTime,
    nodeId,
    attackPathNodeIds,
    status
  };
}

export async function fetchLiveAlerts(limit: number = 100): Promise<{ alerts: SyntheticAlert[]; isLive: boolean }> {
  try {
    const res = await fetch(`${API_BASE}/alerts/?limit=${limit}`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const rawList: BackendAlert[] = Array.isArray(data) ? data : data.value || [];
    if (rawList.length === 0) {
      return { alerts: SYNTHETIC_ALERTS, isLive: false };
    }
    const mapped = rawList.map((a, i) => mapBackendAlertToSynthetic(a, i));
    return { alerts: mapped, isLive: true };
  } catch (err) {
    console.warn('[Varion] Falling back to high-fidelity simulation alerts:', err);
    return { alerts: SYNTHETIC_ALERTS, isLive: false };
  }
}

export async function fetchDashboardSummary(): Promise<DashboardSummary | null> {
  try {
    const res = await fetch(`${API_BASE}/dashboard/summary`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn('[Varion] Could not fetch dashboard summary:', err);
    return null;
  }
}

export async function fetchLayer2Metrics(): Promise<Layer2Metrics | null> {
  try {
    const res = await fetch(`${API_BASE}/layer2/metrics`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn('[Varion] Could not fetch layer 2 metrics:', err);
    return null;
  }
}

export async function updateAlertStatus(alertId: string, status: string): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/alerts/${alertId}/status?status=${encodeURIComponent(status)}`, {
      method: 'PATCH'
    });
    return res.ok;
  } catch {
    return false;
  }
}

export interface IncidentItem {
  incident_id: string;
  title: string;
  description: string;
  status: 'OPEN' | 'INVESTIGATING' | 'RESOLVED' | 'CLOSED';
  severity: string;
  risk_score: number;
  alert_count: number;
  created_at: string;
  updated_at: string;
  verdict?: string | null;
  assigned_to?: string | null;
  alerts?: BackendAlert[];
  audit_trail?: Array<{ action: string; analyst_name: string; details: string; created_at: string }>;
}

export async function fetchRawAlerts(limit: number = 200, search?: string): Promise<BackendAlert[]> {
  try {
    let url = `${API_BASE}/alerts/?limit=${limit}`;
    if (search) url += `&search=${encodeURIComponent(search)}`;
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.warn('[Varion] Could not fetch raw alerts:', err);
    return [];
  }
}

export async function fetchIncidents(): Promise<IncidentItem[]> {
  try {
    const res = await fetch(`${API_BASE}/incidents/`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.warn('[Varion] Could not fetch incidents:', err);
    return [];
  }
}

export async function updateIncidentStatus(
  incidentId: string,
  newStatus: string,
  analystName: string = 'SOC Lead'
): Promise<IncidentItem | null> {
  try {
    const res = await fetch(`${API_BASE}/incidents/${incidentId}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus, analyst_name: analystName }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error('[Varion] Could not update incident status:', err);
    return null;
  }
}

export async function fetchPipelineStages(): Promise<any | null> {
  try {
    const res = await fetch(`${API_BASE}/pipeline/stages`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn('[Varion] Could not fetch pipeline stages:', err);
    return null;
  }
}

export async function fetchEvalCurves(): Promise<any | null> {
  try {
    const res = await fetch(`${API_BASE}/layer2/eval/curves`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    // Try port 8001 fallback if running
    try {
      const res2 = await fetch('/v1/eval/curves', { cache: 'no-store' });
      if (res2.ok) return await res2.json();
    } catch {}
    return null;
  }
}

export async function fetchEvalLatency(): Promise<any | null> {
  try {
    const res = await fetch(`${API_BASE}/layer2/eval/latency`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    try {
      const res2 = await fetch('/v1/eval/latency', { cache: 'no-store' });
      if (res2.ok) return await res2.json();
    } catch {}
    return null;
  }
}

export async function fetchStreamingDrift(): Promise<any | null> {
  try {
    const res = await fetch(`${API_BASE}/layer2/drift/streaming`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    try {
      const res2 = await fetch('/v1/drift/streaming', { cache: 'no-store' });
      if (res2.ok) return await res2.json();
    } catch {}
    return null;
  }
}

