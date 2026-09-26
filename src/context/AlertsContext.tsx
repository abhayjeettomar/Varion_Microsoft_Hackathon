import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { IntrusionAlert, IncidentReport, ModelMetricWeek, AttackTypeDistribution, AlertStatus } from '../types';

interface AccessRequest {
  id: string;
  name: string;
  email: string;
  team: string;
  reason: string;
  requestedRole: string;
  timestamp: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

interface AlertsContextType {
  alerts: IntrusionAlert[];
  loading: boolean;
  refreshAlerts: () => void;
  kpi: {
    alertsToday: number;
    precision: number;
    recall: number;
    fpr: number;
  };
  sensitivityCutoff: number;
  estDailyAlerts: number;
  estMissedAttacks: number;
  setSensitivityCutoff: (val: number) => void;
  settings: {
    pageOnCall: boolean;
    groupBySourceIp: boolean;
    emailDailySummary: boolean;
  };
  updateSettings: (newSettings: Partial<AlertsContextType['settings']>) => void;
  updateAlertStatus: (id: string, status: AlertStatus) => void;
  markFalsePositive: (id: string) => void;
  addNote: (id: string, content: string, author?: string) => void;
  getAlertById: (id: string) => IntrusionAlert | undefined;
  incidents: IncidentReport[];
  createIncident: (report: Omit<IncidentReport, 'id' | 'createdAt'>) => string;
  modelMetrics: {
    auc: number;
    driftScore: 'Low' | 'Moderate' | 'High';
    retrainDueDays: number;
    trendWeekly: ModelMetricWeek[];
    distribution: AttackTypeDistribution[];
  };
  accessRequests: AccessRequest[];
  submitAccessRequest: (req: Omit<AccessRequest, 'id' | 'timestamp' | 'status'>) => void;
  approveAccessRequest: (id: string) => void;
  rejectAccessRequest: (id: string) => void;
}

const INITIAL_ALERTS: IntrusionAlert[] = [
  {
    id: 'A-20482',
    severity: 'High',
    sourceIp: '192.168.1.44',
    destIp: '10.0.0.12',
    attackType: 'Port scan',
    predictedType: 'Port scan (reconnaissance)',
    protocolPorts: 'TCP / 22, 80, 443, 3389 (sequential)',
    confidence: 94,
    timestamp: '2 min ago',
    status: 'New',
    features: [
      { name: 'Unique ports touched', percentage: 90, color: 'red' },
      { name: 'Connection rate', percentage: 80, color: 'red' },
      { name: 'Packet size variance', percentage: 52, color: 'blue' }
    ],
    notes: [
      {
        id: 'n-1',
        author: 'System Intrusion Engine',
        timestamp: '2 min ago',
        content: 'Sequential port sweep across 22/80/443/3389 within 4 seconds. Non-standard scanning pattern.'
      }
    ],
    pastActivity: [
      { timestamp: 'Today, 17:36', summary: 'High volume TCP SYN probes across subnet', severity: 'High' },
      { timestamp: 'Yesterday, 22:15', summary: 'ICMP ping sweep detected from gateway', severity: 'Medium' },
      { timestamp: '3 days ago', summary: 'New DHCP host leased with MAC 52:54:00:8a:bc:19', severity: 'Low' }
    ]
  },
  {
    id: 'A-20483',
    severity: 'Medium',
    sourceIp: '172.16.0.9',
    destIp: '10.0.0.5',
    attackType: 'DoS attempt',
    predictedType: 'SYN flood / Ingress Denial of Service',
    protocolPorts: 'TCP / 80 (high SYN packet velocity)',
    confidence: 68,
    timestamp: '6 min ago',
    status: 'Reviewing',
    features: [
      { name: 'SYN packet velocity', percentage: 85, color: 'red' },
      { name: 'TCP flags anomaly', percentage: 74, color: 'red' },
      { name: 'Source subnet dispersion', percentage: 44, color: 'blue' }
    ],
    notes: [
      {
        id: 'n-2',
        author: 'Atharva Purohit (Analyst)',
        timestamp: '4 min ago',
        content: 'Traffic volume approaching ingress threshold on web-proxy-02. Rate limiter active.'
      }
    ],
    pastActivity: [
      { timestamp: 'Today, 17:30', summary: 'Elevated HTTP request count from origin', severity: 'Medium' }
    ]
  },
  {
    id: 'A-20484',
    severity: 'High',
    sourceIp: '203.0.113.7',
    destIp: '10.0.0.31',
    attackType: 'Brute force',
    predictedType: 'SSH credential dictionary stuffing',
    protocolPorts: 'TCP / 22 (SSH)',
    confidence: 89,
    timestamp: '14 min ago',
    status: 'New',
    features: [
      { name: 'Failed authentication rate', percentage: 95, color: 'red' },
      { name: 'Rapid credential mutation', percentage: 88, color: 'red' },
      { name: 'Payload entropy', percentage: 56, color: 'blue' }
    ],
    notes: [
      {
        id: 'n-3',
        author: 'System Intrusion Engine',
        timestamp: '14 min ago',
        content: '46 failed login attempts detected in 15 seconds against user admin, root, and deploy.'
      }
    ],
    pastActivity: [
      { timestamp: '2 days ago', summary: 'External IP listed in Threat Intelligence feed for SSH scans', severity: 'High' }
    ]
  },
  {
    id: 'A-20485',
    severity: 'Low',
    sourceIp: '10.0.0.88',
    destIp: '8.8.8.8',
    attackType: 'Anomalous DNS',
    predictedType: 'DNS Tunneling / High entropy query',
    protocolPorts: 'UDP / 53 (DNS recursive query)',
    confidence: 52,
    timestamp: '31 min ago',
    status: 'Dismissed',
    features: [
      { name: 'Subdomain character length', percentage: 65, color: 'blue' },
      { name: 'Query entropy index', percentage: 58, color: 'blue' },
      { name: 'TXT record request volume', percentage: 48, color: 'blue' }
    ],
    notes: [
      {
        id: 'n-4',
        author: 'Sarah Connor (Team Lead)',
        timestamp: '25 min ago',
        content: 'Verified as internal telemetry reporter for cloud backups. Confirmed false positive.'
      }
    ],
    pastActivity: [
      { timestamp: '1 week ago', summary: 'Periodic high-entropy DNS queries on scheduled backups', severity: 'Low' }
    ]
  },
  {
    id: 'A-20486',
    severity: 'High',
    sourceIp: '198.51.100.24',
    destIp: '10.0.0.15',
    attackType: 'SQL Injection',
    predictedType: 'Blind Boolean SQLi on /api/v1/auth',
    protocolPorts: 'TCP / 443 (HTTPS)',
    confidence: 96,
    timestamp: '48 min ago',
    status: 'Reviewing',
    features: [
      { name: 'SQL syntax character ratio', percentage: 98, color: 'red' },
      { name: 'WAF evasion signatures', percentage: 89, color: 'red' },
      { name: 'Response delay variance', percentage: 70, color: 'amber' }
    ],
    notes: [
      {
        id: 'n-5',
        author: 'System Intrusion Engine',
        timestamp: '48 min ago',
        content: 'Malformed query parameters payload matched OWASP A03 SQL Injection rule.'
      }
    ],
    pastActivity: [
      { timestamp: '1 hour ago', summary: 'Directory traversal attempt against /etc/passwd', severity: 'High' }
    ]
  }
];

const INITIAL_METRICS_WEEKLY: ModelMetricWeek[] = [
  { week: 'W1', precision: 93.5, recall: 89.5 },
  { week: 'W2', precision: 93.2, recall: 89.0 },
  { week: 'W3', precision: 92.5, recall: 88.5 },
  { week: 'W4', precision: 91.4, recall: 88.0 },
  { week: 'W5', precision: 91.0, recall: 87.2 },
  { week: 'W6', precision: 91.4, recall: 87.9 }
];

const INITIAL_DISTRIBUTION: AttackTypeDistribution[] = [
  { type: 'Port scan', percentage: 62, count: 153 },
  { type: 'Brute force', percentage: 21, count: 52 },
  { type: 'DoS', percentage: 11, count: 27 },
  { type: 'Other', percentage: 6, count: 15 }
];

const AlertsContext = createContext<AlertsContextType | undefined>(undefined);

export const AlertsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [alerts, setAlerts] = useState<IntrusionAlert[]>(INITIAL_ALERTS);
  const [loading, setLoading] = useState<boolean>(true);

  // Simulate loading state on initial mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 450);
    return () => clearTimeout(timer);
  }, []);

  const refreshAlerts = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 400);
  };

  // Sensitivity Cutoff (50% to 95%, default 71%)
  const [sensitivityCutoff, setSensitivityCutoff] = useState<number>(71);

  // Dynamic mathematical calculation of estimates (inverse trade-off)
  // At 71%: estDailyAlerts ~ 469, estMissedAttacks ~ 4.2%
  const estDailyAlerts = Math.round(469 * Math.pow(0.97, sensitivityCutoff - 71));
  const estMissedAttacks = parseFloat((4.2 * Math.pow(1.05, sensitivityCutoff - 71)).toFixed(1));

  // Settings
  const [settings, setSettings] = useState({
    pageOnCall: true,
    groupBySourceIp: true,
    emailDailySummary: true
  });

  const updateSettings = (newSettings: Partial<typeof settings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  // Incident Reports
  const [incidents, setIncidents] = useState<IncidentReport[]>([
    {
      id: 'INC-80921',
      linkedAlertId: 'A-20482',
      title: 'Reconnaissance scan from 192.168.1.44',
      priority: 'High',
      assignedTo: 'Tier 2 — network team',
      analystNotes: 'Sequential port sweep across 22/80/443/3389 within 4 seconds. Escalated for network-team review and possible source isolation.',
      status: 'Submitted',
      createdAt: '10 min ago'
    }
  ]);

  // Access Requests (for Admin page)
  const [accessRequests, setAccessRequests] = useState<AccessRequest[]>([
    {
      id: 'req-1',
      name: 'Elena Rostova',
      email: 'e.rostova@contoso.com',
      team: 'Cloud SecOps Operations',
      reason: 'Need read access to investigate ingress DDoS alerts for the Azure migration project.',
      requestedRole: 'Analyst',
      timestamp: 'Today, 14:20',
      status: 'Pending'
    },
    {
      id: 'req-2',
      name: 'David Kim',
      email: 'd.kim@contoso.com',
      team: 'Network Engineering',
      reason: 'Overseeing perimeter firewall policy review and intrusion incident handoffs.',
      requestedRole: 'Team Lead',
      timestamp: 'Yesterday, 19:10',
      status: 'Pending'
    }
  ]);

  const updateAlertStatus = (id: string, status: AlertStatus) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, status } : a));
  };

  const markFalsePositive = (id: string) => {
    setAlerts(prev => prev.map(a => {
      if (a.id === id) {
        return {
          ...a,
          status: 'Dismissed',
          notes: [
            {
              id: `n-${Date.now()}`,
              author: 'Security Analyst',
              timestamp: 'Just now',
              content: 'Flagged as benign network artifact / False Positive. Traffic will not be alerted on.'
            },
            ...a.notes
          ]
        };
      }
      return a;
    }));
  };

  const addNote = (id: string, content: string, author: string = 'Security Analyst') => {
    setAlerts(prev => prev.map(a => {
      if (a.id === id) {
        return {
          ...a,
          notes: [
            {
              id: `n-${Date.now()}`,
              author,
              timestamp: 'Just now',
              content
            },
            ...a.notes
          ]
        };
      }
      return a;
    }));
  };

  const getAlertById = (id: string) => {
    return alerts.find(a => a.id === id);
  };

  const createIncident = (reportData: Omit<IncidentReport, 'id' | 'createdAt'>): string => {
    const newId = `INC-${Math.floor(10000 + Math.random() * 90000)}`;
    const newIncident: IncidentReport = {
      ...reportData,
      id: newId,
      createdAt: 'Just now'
    };

    setIncidents(prev => [newIncident, ...prev]);

    if (reportData.linkedAlertId) {
      updateAlertStatus(reportData.linkedAlertId, 'Escalated');
      addNote(
        reportData.linkedAlertId,
        `Incident report filed: ${newId} (${reportData.title}). Assigned to: ${reportData.assignedTo}.`,
        'Incident Coordinator'
      );
    }

    return newId;
  };

  const submitAccessRequest = (req: Omit<AccessRequest, 'id' | 'timestamp' | 'status'>) => {
    const newReq: AccessRequest = {
      ...req,
      id: `req-${Date.now()}`,
      timestamp: 'Just now',
      status: 'Pending'
    };
    setAccessRequests(prev => [newReq, ...prev]);
  };

  const approveAccessRequest = (id: string) => {
    setAccessRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'Approved' } : r));
  };

  const rejectAccessRequest = (id: string) => {
    setAccessRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'Rejected' } : r));
  };

  return (
    <AlertsContext.Provider
      value={{
        alerts,
        loading,
        refreshAlerts,
        kpi: {
          alertsToday: 247,
          precision: 91.4,
          recall: 87.9,
          fpr: 2.8
        },
        sensitivityCutoff,
        estDailyAlerts,
        estMissedAttacks,
        setSensitivityCutoff,
        settings,
        updateSettings,
        updateAlertStatus,
        markFalsePositive,
        addNote,
        getAlertById,
        incidents,
        createIncident,
        modelMetrics: {
          auc: 0.96,
          driftScore: 'Moderate',
          retrainDueDays: 5,
          trendWeekly: INITIAL_METRICS_WEEKLY,
          distribution: INITIAL_DISTRIBUTION
        },
        accessRequests,
        submitAccessRequest,
        approveAccessRequest,
        rejectAccessRequest
      }}
    >
      {children}
    </AlertsContext.Provider>
  );
};

export const useAlerts = () => {
  const context = useContext(AlertsContext);
  if (!context) {
    throw new Error('useAlerts must be used within an AlertsProvider');
  }
  return context;
};
