export type UserRole = 'Analyst' | 'Team Lead' | 'Admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
}

export type Severity = 'High' | 'Medium' | 'Low';
export type AlertStatus = 'New' | 'Reviewing' | 'Dismissed' | 'Escalated';

export interface ContributingFeature {
  name: string;
  percentage: number;
  color: 'red' | 'blue' | 'amber';
}

export interface AnalystNote {
  id: string;
  author: string;
  timestamp: string;
  content: string;
}

export interface PastActivityLog {
  timestamp: string;
  summary: string;
  severity: Severity;
}

export interface IntrusionAlert {
  id: string;
  severity: Severity;
  sourceIp: string;
  destIp: string;
  attackType: string;
  predictedType: string;
  protocolPorts: string;
  confidence: number; // 0-100
  timestamp: string;
  status: AlertStatus;
  features: ContributingFeature[];
  notes: AnalystNote[];
  pastActivity: PastActivityLog[];
}

export interface IncidentReport {
  id: string;
  linkedAlertId?: string;
  title: string;
  priority: 'Critical' | 'High' | 'Medium' | 'Low';
  assignedTo: string;
  analystNotes: string;
  status: 'Draft' | 'Submitted';
  createdAt: string;
}

export interface ModelMetricWeek {
  week: string;
  precision: number;
  recall: number;
}

export interface AttackTypeDistribution {
  type: string;
  percentage: number;
  count: number;
}
