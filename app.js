/**
 * Varion - Network Intrusion Console
 * Core Application Logic & Interactive State
 * Author: Atharva Purohit
 */

document.addEventListener('DOMContentLoaded', () => {

  // =========================================================================
  // State Management
  // =========================================================================
  const state = {
    currentView: 'dashboard',
    activeAlertId: 'A-20482',
    alertsToday: 247,
    precision: 91.4,
    recall: 87.9,
    fpr: 2.8,
    sensitivityCutoff: 71,
    filters: {
      severity: 'all',
      status: 'all',
      search: ''
    },
    alerts: [
      {
        id: 'A-20482',
        severity: 'High',
        sourceIp: '192.168.1.44',
        destIp: '10.0.0.12',
        attackType: 'Port scan',
        predictedType: 'Port scan (reconnaissance)',
        ports: 'TCP / 22, 80, 443, 3389 (sequential)',
        confidence: 94,
        time: '2 min ago',
        status: 'New',
        features: [
          { name: 'Unique ports touched', pct: 90, color: 'red' },
          { name: 'Connection rate', pct: 80, color: 'red' },
          { name: 'Packet size variance', pct: 52, color: 'blue' }
        ],
        notes: [
          { author: 'System Intrusion Engine', time: '2 min ago', text: 'Classified high-velocity port sweep from source subnet. Automated quarantine flag pending triage.' }
        ]
      },
      {
        id: 'A-20483',
        severity: 'Medium',
        sourceIp: '172.16.0.9',
        destIp: '10.0.0.5',
        attackType: 'DoS attempt',
        predictedType: 'SYN Flood / DoS attempt',
        ports: 'TCP / 80 (anomalous SYN burst)',
        confidence: 68,
        time: '6 min ago',
        status: 'Reviewing',
        features: [
          { name: 'SYN packet frequency', pct: 85, color: 'red' },
          { name: 'TCP flags anomaly', pct: 74, color: 'red' },
          { name: 'Source IP entropy', pct: 44, color: 'blue' }
        ],
        notes: [
          { author: 'Analyst (AP)', time: '4 min ago', text: 'Traffic spike detected on ingress proxy. Monitoring ingress rate limiter.' }
        ]
      },
      {
        id: 'A-20484',
        severity: 'High',
        sourceIp: '203.0.113.7',
        destIp: '10.0.0.31',
        attackType: 'Brute force',
        predictedType: 'SSH credential stuffing',
        ports: 'TCP / 22 (SSH sequential dictionary)',
        confidence: 89,
        time: '14 min ago',
        status: 'New',
        features: [
          { name: 'Failed auth frequency', pct: 94, color: 'red' },
          { name: 'Request burst rate', pct: 88, color: 'red' },
          { name: 'Payload entropy', pct: 56, color: 'blue' }
        ],
        notes: [
          { author: 'System Intrusion Engine', time: '14 min ago', text: '42 consecutive failed root SSH attempts logged within 12 seconds.' }
        ]
      },
      {
        id: 'A-20485',
        severity: 'Low',
        sourceIp: '10.0.0.88',
        destIp: '8.8.8.8',
        attackType: 'Anomalous DNS',
        predictedType: 'DNS Tunneling / High entropy query',
        ports: 'UDP / 53 (DNS recursive query)',
        confidence: 52,
        time: '31 min ago',
        status: 'Dismissed',
        features: [
          { name: 'Subdomain length variance', pct: 64, color: 'blue' },
          { name: 'TXT query volume', pct: 54, color: 'blue' },
          { name: 'Base64 pattern detection', pct: 48, color: 'blue' }
        ],
        notes: [
          { author: 'Analyst (AP)', time: '20 min ago', text: 'Verified benign CDN telemetry service query; safe to dismiss.' }
        ]
      }
    ]
  };

  // =========================================================================
  // DOM Elements
  // =========================================================================
  const navItems = document.querySelectorAll('.nav-item');
  const viewPanels = document.querySelectorAll('.view-panel');
  const alertsTableBody = document.getElementById('alerts-table-body');
  
  // Dashboard stats
  const statAlertsToday = document.getElementById('stat-alerts-today');
  const statPrecision = document.getElementById('stat-precision');
  const statRecall = document.getElementById('stat-recall');
  const statFpr = document.getElementById('stat-fpr');

  // Filter bar
  const btnFilter = document.getElementById('btn-filter');
  const filterBar = document.getElementById('filter-bar');
  const filterSeverity = document.getElementById('filter-severity');
  const filterStatus = document.getElementById('filter-status');
  const filterSearch = document.getElementById('filter-search');
  const btnResetFilter = document.getElementById('btn-reset-filter');
  const btnExport = document.getElementById('btn-export');
  const btnSimulateAlert = document.getElementById('btn-simulate-alert');

  // Alert detail elements
  const btnBackToDashboard = document.getElementById('btn-back-to-dashboard');
  const detailAlertTitle = document.getElementById('detail-alert-title');
  const detailAlertSubtitle = document.getElementById('detail-alert-subtitle');
  const detailSeverityPill = document.getElementById('detail-severity-pill');
  const detailSourceIp = document.getElementById('detail-source-ip');
  const detailDestIp = document.getElementById('detail-dest-ip');
  const detailPorts = document.getElementById('detail-ports');
  const detailAttackType = document.getElementById('detail-attack-type');
  const detailConfidenceVal = document.getElementById('detail-confidence-val');
  const featureBarsContainer = document.getElementById('feature-bars-container');
  const notesTimeline = document.getElementById('notes-timeline');

  // Detail buttons
  const btnEscalateAlert = document.getElementById('btn-escalate-alert');
  const btnMarkFalsePositive = document.getElementById('btn-mark-false-positive');
  const btnAddNote = document.getElementById('btn-add-note');
  const btnViewPastActivity = document.getElementById('btn-view-past-activity');

  // Incident report form
  const incidentTitleInput = document.getElementById('incident-title');
  const incidentLinkedSubtitle = document.getElementById('incident-linked-alert-text');
  const incidentPriority = document.getElementById('incident-priority');
  const incidentAssignee = document.getElementById('incident-assignee');
  const incidentNotes = document.getElementById('incident-notes');
  const btnSaveDraft = document.getElementById('btn-save-draft');
  const btnSubmitReport = document.getElementById('btn-submit-report');
  const incidentForm = document.getElementById('incident-report-form');

  // Model health
  const btnRunDriftCheck = document.getElementById('btn-run-drift-check');
  const chartDots = document.querySelectorAll('.chart-dot');
  const chartTooltip = document.getElementById('chart-tooltip');
  const chartSvg = document.getElementById('trend-svg');

  // Settings
  const cutoffSlider = document.getElementById('cutoff-slider');
  const cutoffDisplay = document.getElementById('cutoff-display');
  const estDailyAlerts = document.getElementById('est-daily-alerts');
  const estMissedAttacks = document.getElementById('est-missed-attacks');
  const btnSaveSettings = document.getElementById('btn-save-settings');

  // Copilot Chat
  const btnToggleChat = document.getElementById('btn-toggle-chat');
  const chatDrawer = document.getElementById('chat-drawer');
  const btnCloseChat = document.getElementById('btn-close-chat');
  const drawerOverlay = document.getElementById('drawer-overlay');
  const chatMessages = document.getElementById('chat-messages');
  const chatInput = document.getElementById('chat-input');
  const btnSendChat = document.getElementById('btn-send-chat');
  const quickChips = document.querySelectorAll('.quick-chip');

  // Modals
  const addNoteModal = document.getElementById('add-note-modal');
  const btnCloseNoteModal = document.getElementById('btn-close-note-modal');
  const btnCancelNote = document.getElementById('btn-cancel-note');
  const btnSaveNote = document.getElementById('btn-save-note');
  const newNoteText = document.getElementById('new-note-text');

  const pastActivityModal = document.getElementById('past-activity-modal');
  const btnCloseActivityModal = document.getElementById('btn-close-activity-modal');
  const btnCloseActivity = document.getElementById('btn-close-activity');

  // Dropdown
  const clusterDropdownBtn = document.getElementById('cluster-dropdown-btn');
  const clusterDropdownMenu = document.getElementById('cluster-dropdown-menu');

  // Toast Container
  const toastContainer = document.getElementById('toast-container');


  // =========================================================================
  // Toast Notification System
  // =========================================================================
  function showToast(message, type = 'info', duration = 3500) {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let iconSvg = '';
    if (type === 'success') {
      iconSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22c55e" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>`;
    } else if (type === 'error') {
      iconSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`;
    } else if (type === 'warning') {
      iconSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`;
    } else {
      iconSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
    }

    toast.innerHTML = `
      ${iconSvg}
      <span>${message}</span>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'fadeOutToast 0.25s forwards';
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 250);
    }, duration);
  }


  // =========================================================================
  // Navigation / View Switching
  // =========================================================================
  function switchView(viewName) {
    state.currentView = viewName;

    // Update sidebar navigation active state
    navItems.forEach(item => {
      if (item.getAttribute('data-view') === viewName) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // Update panels
    viewPanels.forEach(panel => {
      if (panel.id === `view-${viewName}`) {
        panel.classList.add('active');
      } else {
        panel.classList.remove('active');
      }
    });

    // Scroll viewport to top
    document.getElementById('content-viewport').scrollTop = 0;
  }

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const view = item.getAttribute('data-view');
      if (view) {
        switchView(view);
      }
    });
  });

  if (btnBackToDashboard) {
    btnBackToDashboard.addEventListener('click', () => {
      switchView('dashboard');
    });
  }


  // =========================================================================
  // Render Alerts Table (Dashboard)
  // =========================================================================
  function renderAlertsTable() {
    alertsTableBody.innerHTML = '';

    const filteredAlerts = state.alerts.filter(alert => {
      // Filter severity
      if (state.filters.severity !== 'all' && alert.severity !== state.filters.severity) {
        return false;
      }
      // Filter status
      if (state.filters.status !== 'all' && alert.status !== state.filters.status) {
        return false;
      }
      // Search query
      if (state.filters.search) {
        const q = state.filters.search.toLowerCase();
        const match = alert.sourceIp.toLowerCase().includes(q) ||
                      alert.destIp.toLowerCase().includes(q) ||
                      alert.attackType.toLowerCase().includes(q) ||
                      alert.id.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });

    if (filteredAlerts.length === 0) {
      alertsTableBody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align: center; padding: 32px; color: var(--text-muted);">
            No matching intrusion alerts found for active filters.
          </td>
        </tr>
      `;
      return;
    }

    filteredAlerts.forEach(alert => {
      const tr = document.createElement('tr');
      tr.setAttribute('data-alert-id', alert.id);

      const sevClass = alert.severity.toLowerCase();
      const statusClass = alert.status.toLowerCase();

      tr.innerHTML = `
        <td>
          <span class="severity-pill ${sevClass}">${alert.severity}</span>
        </td>
        <td>
          <span class="ip-flow">${alert.sourceIp} <span class="ip-arrow">→</span> ${alert.destIp}</span>
        </td>
        <td>${alert.attackType}</td>
        <td>
          <div class="confidence-cell">
            <div class="confidence-bar-track">
              <div class="confidence-bar-fill ${alert.confidence >= 80 ? 'high' : ''}" style="width: ${alert.confidence}%;"></div>
            </div>
            <span class="confidence-pct">${alert.confidence}%</span>
          </div>
        </td>
        <td class="time-cell">${alert.time}</td>
        <td>
          <span class="status-cell ${statusClass}">${alert.status}</span>
        </td>
        <td style="text-align: right;">
          <svg class="row-action-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </td>
      `;

      tr.addEventListener('click', () => {
        openAlertDetail(alert.id);
      });

      alertsTableBody.appendChild(tr);
    });
  }


  // =========================================================================
  // Alert Detail View Population
  // =========================================================================
  function openAlertDetail(alertId) {
    const alert = state.alerts.find(a => a.id === alertId);
    if (!alert) return;

    state.activeAlertId = alert.id;

    // Header updates
    detailAlertTitle.textContent = `Alert #${alert.id}`;
    detailAlertSubtitle.textContent = `${alert.attackType} · ${alert.sourceIp} → ${alert.destIp}`;
    
    // Severity pill
    detailSeverityPill.textContent = `${alert.severity} severity`;
    detailSeverityPill.className = `severity-badge-pill ${alert.severity.toLowerCase()}`;

    // Metadata card
    detailSourceIp.textContent = alert.sourceIp;
    detailDestIp.textContent = alert.destIp;
    detailPorts.textContent = alert.ports;
    detailAttackType.textContent = alert.predictedType;
    detailConfidenceVal.textContent = `${alert.confidence}%`;
    detailConfidenceVal.className = `meta-value confidence-highlight ${alert.confidence >= 80 ? 'red' : ''}`;

    // Feature importance progress bars
    featureBarsContainer.innerHTML = '';
    alert.features.forEach(feat => {
      const row = document.createElement('div');
      row.className = 'feature-bar-row';
      row.innerHTML = `
        <div class="feature-name">${feat.name}</div>
        <div class="progress-track">
          <div class="progress-fill ${feat.color}" style="width: ${feat.pct}%;"></div>
        </div>
      `;
      featureBarsContainer.appendChild(row);
    });

    // Notes timeline
    renderNotesTimeline(alert);

    // Switch view
    switchView('alert-detail');
  }

  function renderNotesTimeline(alert) {
    notesTimeline.innerHTML = '';
    alert.notes.forEach(note => {
      const item = document.createElement('div');
      item.className = 'timeline-entry';
      item.innerHTML = `
        <div class="entry-dot"></div>
        <div class="entry-content">
          <div class="entry-header">
            <span class="author">${note.author}</span>
            <span class="time">${note.time}</span>
          </div>
          <div class="entry-body">${note.text}</div>
        </div>
      `;
      notesTimeline.appendChild(item);
    });
  }


  // =========================================================================
  // Alert Detail Buttons Actions
  // =========================================================================

  // 1. Escalate -> Jump to Incident Report View
  if (btnEscalateAlert) {
    btnEscalateAlert.addEventListener('click', () => {
      const alert = state.alerts.find(a => a.id === state.activeAlertId);
      if (alert) {
        incidentTitleInput.value = `Reconnaissance scan from ${alert.sourceIp}`;
        incidentLinkedSubtitle.textContent = `Linked to alert #${alert.id}`;
        incidentPriority.value = alert.severity === 'Critical' ? 'Critical' : 'High';
        incidentNotes.value = `Sequential port sweep detected on ${alert.ports}. High confidence (${alert.confidence}%) ML classification indicates active adversary reconnaissance. Escalated for immediate source isolation.`;
        
        switchView('incident-report');
        showToast(`Escalating Alert #${alert.id} to Incident Response`, 'warning');
      }
    });
  }

  // 2. Mark False Positive
  if (btnMarkFalsePositive) {
    btnMarkFalsePositive.addEventListener('click', () => {
      const alert = state.alerts.find(a => a.id === state.activeAlertId);
      if (alert) {
        alert.status = 'Dismissed';
        alert.notes.unshift({
          author: 'Analyst (AP)',
          time: 'Just now',
          text: 'Verified benign behavior; marked as False Positive.'
        });
        renderNotesTimeline(alert);
        renderAlertsTable();
        showToast(`Alert #${alert.id} marked as False Positive`, 'info');
      }
    });
  }

  // 3. Add Note Modal
  if (btnAddNote) {
    btnAddNote.addEventListener('click', () => {
      newNoteText.value = '';
      addNoteModal.classList.add('active');
      newNoteText.focus();
    });
  }

  if (btnCloseNoteModal) {
    btnCloseNoteModal.addEventListener('click', () => addNoteModal.classList.remove('active'));
  }
  if (btnCancelNote) {
    btnCancelNote.addEventListener('click', () => addNoteModal.classList.remove('active'));
  }

  if (btnSaveNote) {
    btnSaveNote.addEventListener('click', () => {
      const text = newNoteText.value.trim();
      if (!text) {
        showToast('Please type a note first.', 'warning');
        return;
      }
      const alert = state.alerts.find(a => a.id === state.activeAlertId);
      if (alert) {
        alert.notes.unshift({
          author: 'Atharva Purohit (SecOps)',
          time: 'Just now',
          text: text
        });
        renderNotesTimeline(alert);
        addNoteModal.classList.remove('active');
        showToast('Note added to audit log', 'success');
      }
    });
  }

  // 4. View Past Activity Modal
  if (btnViewPastActivity) {
    btnViewPastActivity.addEventListener('click', () => {
      pastActivityModal.classList.add('active');
    });
  }

  if (btnCloseActivityModal) {
    btnCloseActivityModal.addEventListener('click', () => pastActivityModal.classList.remove('active'));
  }
  if (btnCloseActivity) {
    btnCloseActivity.addEventListener('click', () => pastActivityModal.classList.remove('active'));
  }


  // =========================================================================
  // Incident Report Form Actions
  // =========================================================================
  if (btnSaveDraft) {
    btnSaveDraft.addEventListener('click', () => {
      showToast('Incident report saved as draft.', 'info');
    });
  }

  if (incidentForm) {
    incidentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const ticketId = `INC-${Math.floor(10000 + Math.random() * 90000)}`;
      const alert = state.alerts.find(a => a.id === state.activeAlertId);
      if (alert) {
        alert.status = 'Escalated';
        alert.notes.unshift({
          author: 'Incident Manager',
          time: 'Just now',
          text: `Incident report filed: ${ticketId}. Assigned to: ${incidentAssignee.value}.`
        });
      }
      renderAlertsTable();
      showToast(`Incident submitted! Ticket #${ticketId} created.`, 'success', 5000);
      setTimeout(() => {
        switchView('dashboard');
      }, 1200);
    });
  }


  // =========================================================================
  // Settings & Sensitivity Slider Calculations
  // =========================================================================
  function updateSensitivityMetrics(cutoff) {
    cutoffDisplay.textContent = `${cutoff}%`;

    // Dynamic mathematical calculations representing ML classifier threshold trade-off:
    // Lower cutoff -> more alerts, fewer missed attacks
    // Higher cutoff -> fewer alerts, more missed attacks
    const baseDailyAlerts = 469;
    const factorAlerts = Math.pow(0.97, cutoff - 71);
    const estAlerts = Math.round(baseDailyAlerts * factorAlerts);

    const baseMissed = 4.2;
    const factorMissed = Math.pow(1.05, cutoff - 71);
    const estMissed = (baseMissed * factorMissed).toFixed(1);

    estDailyAlerts.textContent = `~${estAlerts.toLocaleString()}`;
    estMissedAttacks.textContent = `~${estMissed}%`;
  }

  if (cutoffSlider) {
    cutoffSlider.addEventListener('input', (e) => {
      state.sensitivityCutoff = parseInt(e.target.value, 10);
      updateSensitivityMetrics(state.sensitivityCutoff);
    });
  }

  if (btnSaveSettings) {
    btnSaveSettings.addEventListener('click', () => {
      showToast('Settings saved! Intrusion model cutoff updated.', 'success');
    });
  }


  // =========================================================================
  // Filter Drawer & Table Actions
  // =========================================================================
  if (btnFilter) {
    btnFilter.addEventListener('click', () => {
      const isHidden = filterBar.style.display === 'none';
      filterBar.style.display = isHidden ? 'flex' : 'none';
    });
  }

  if (filterSeverity) {
    filterSeverity.addEventListener('change', (e) => {
      state.filters.severity = e.target.value;
      renderAlertsTable();
    });
  }

  if (filterStatus) {
    filterStatus.addEventListener('change', (e) => {
      state.filters.status = e.target.value;
      renderAlertsTable();
    });
  }

  if (filterSearch) {
    filterSearch.addEventListener('input', (e) => {
      state.filters.search = e.target.value;
      renderAlertsTable();
    });
  }

  if (btnResetFilter) {
    btnResetFilter.addEventListener('click', () => {
      filterSeverity.value = 'all';
      filterStatus.value = 'all';
      filterSearch.value = '';
      state.filters = { severity: 'all', status: 'all', search: '' };
      renderAlertsTable();
      showToast('Filters reset to default', 'info');
    });
  }

  // Export to CSV
  if (btnExport) {
    btnExport.addEventListener('click', () => {
      let csvContent = 'data:text/csv;charset=utf-8,Alert_ID,Severity,Source_IP,Destination_IP,Attack_Type,Confidence,Time,Status\n';
      state.alerts.forEach(a => {
        csvContent += `${a.id},${a.severity},${a.sourceIp},${a.destIp},"${a.attackType}",${a.confidence}%,${a.time},${a.status}\n`;
      });
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement('a');
      link.setAttribute('href', encodedUri);
      link.setAttribute('download', `varion_alerts_export_${Date.now()}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast('Alerts exported to CSV file', 'success');
    });
  }

  // Simulate Live Alert incoming
  if (btnSimulateAlert) {
    btnSimulateAlert.addEventListener('click', () => {
      const newId = `A-${Math.floor(20486 + Math.random() * 500)}`;
      const severities = ['High', 'Medium', 'Low'];
      const attackTypes = [
        { type: 'SQL Injection', pred: 'Blind Boolean SQLi on /api/v1/auth', ports: 'TCP / 443 (HTTPS)', sev: 'High' },
        { type: 'DNS Amplification', pred: 'UDP Flood reflecting through public resolvers', ports: 'UDP / 53', sev: 'Medium' },
        { type: 'Cryptominer Egress', pred: 'Stratum mining protocol outbound ping', ports: 'TCP / 3333', sev: 'High' }
      ];
      const selected = attackTypes[Math.floor(Math.random() * attackTypes.length)];

      const newAlert = {
        id: newId,
        severity: selected.sev,
        sourceIp: `192.168.${Math.floor(Math.random() * 200)}.${Math.floor(Math.random() * 250)}`,
        destIp: '10.0.0.18',
        attackType: selected.type,
        predictedType: selected.pred,
        ports: selected.ports,
        confidence: Math.floor(75 + Math.random() * 23),
        time: 'Just now',
        status: 'New',
        features: [
          { name: 'Packet burst frequency', pct: 88, color: 'red' },
          { name: 'Header anomaly index', pct: 72, color: 'red' },
          { name: 'Entropy variance', pct: 45, color: 'blue' }
        ],
        notes: [
          { author: 'System Intrusion Engine', time: 'Just now', text: 'Real-time classification triggered by packet inspection unit.' }
        ]
      };

      state.alerts.unshift(newAlert);
      state.alertsToday += 1;
      statAlertsToday.textContent = state.alertsToday;

      renderAlertsTable();
      showToast(`⚡ New Alert #${newId} detected: ${newAlert.attackType} from ${newAlert.sourceIp}`, 'warning', 4500);
    });
  }


  // =========================================================================
  // Model Health Actions
  // =========================================================================
  if (btnRunDriftCheck) {
    btnRunDriftCheck.addEventListener('click', () => {
      btnRunDriftCheck.disabled = true;
      btnRunDriftCheck.innerHTML = `
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="pulsing-dot">
          <circle cx="12" cy="12" r="10"/>
        </svg>
        <span>Running Kolmogorov-Smirnov Test...</span>
      `;
      setTimeout(() => {
        btnRunDriftCheck.disabled = false;
        btnRunDriftCheck.innerHTML = `
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
          </svg>
          <span>Run Drift Diagnostic</span>
        `;
        showToast('Drift Diagnostic passed: p-value 0.048, distribution within tolerance.', 'success');
      }, 1500);
    });
  }

  // Interactive SVG chart hover tooltips
  chartDots.forEach(dot => {
    dot.addEventListener('mouseenter', (e) => {
      const pointText = dot.getAttribute('data-point');
      const rect = dot.getBoundingClientRect();
      const containerRect = document.getElementById('chart-precision-recall-container').getBoundingClientRect();

      chartTooltip.textContent = pointText;
      chartTooltip.style.display = 'block';
      chartTooltip.style.left = `${rect.left - containerRect.left + 10}px`;
      chartTooltip.style.top = `${rect.top - containerRect.top - 28}px`;
    });

    dot.addEventListener('mouseleave', () => {
      chartTooltip.style.display = 'none';
    });
  });


  // =========================================================================
  // AI SOC Copilot Drawer & Chat
  // =========================================================================
  function toggleChat(open) {
    if (open) {
      chatDrawer.classList.add('open');
      drawerOverlay.classList.add('active');
      chatInput.focus();
    } else {
      chatDrawer.classList.remove('open');
      drawerOverlay.classList.remove('active');
    }
  }

  if (btnToggleChat) {
    btnToggleChat.addEventListener('click', () => toggleChat(true));
  }
  if (btnCloseChat) {
    btnCloseChat.addEventListener('click', () => toggleChat(false));
  }
  if (drawerOverlay) {
    drawerOverlay.addEventListener('click', () => toggleChat(false));
  }

  function appendChatMessage(sender, htmlContent) {
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${sender}`;
    bubble.innerHTML = htmlContent;
    chatMessages.appendChild(bubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function handleSendChat() {
    const text = chatInput.value.trim();
    if (!text) return;

    appendChatMessage('user', text);
    chatInput.value = '';

    // Simulate AI response
    setTimeout(() => {
      const q = text.toLowerCase();
      let response = '';

      if (q.includes('20482') || q.includes('port scan') || q.includes('192.168.1.44')) {
        response = `
          <p><strong>Incident Analysis for Alert #A-20482:</strong></p>
          <p>The host at <code>192.168.1.44</code> touched 4 critical listening services (SSH 22, HTTP 80, HTTPS 443, RDP 3389) in 3.8 seconds. This has a <strong>94% model confidence</strong> matching stealth reconnaissance scanning.</p>
          <p><strong>Recommended Mitigation:</strong></p>
          <pre style="background:#0f1115; padding:6px 10px; border-radius:4px; font-size:11px; margin:6px 0; overflow-x:auto;">sudo iptables -A INPUT -s 192.168.1.44 -j DROP</pre>
          <p>You can click <em>Escalate</em> on the alert detail view to file ticket with Tier 2.</p>
        `;
      } else if (q.includes('mitigate') || q.includes('block') || q.includes('rule')) {
        response = `
          <p>Generated isolation rule for active intruder:</p>
          <pre style="background:#0f1115; padding:6px 10px; border-radius:4px; font-size:11px; margin:6px 0;"># Azure NSG Security Rule Command
az network nsg rule create \\
  --resource-group SecOps-RG \\
  --nsg-name Varion-Edge-NSG \\
  --name Block-192-168-1-44 \\
  --priority 100 \\
  --source-address-prefixes 192.168.1.44 \\
  --destination-port-ranges '*' \\
  --direction Inbound \\
  --access Deny --protocol '*'</pre>
        `;
      } else if (q.includes('health') || q.includes('drift') || q.includes('model')) {
        response = `
          <p><strong>Random Forest v4.2 Status:</strong></p>
          <p>• AUC: <strong>0.96</strong> (High accuracy)</p>
          <p>• Precision: <strong>91.4%</strong> | Recall: <strong>87.9%</strong></p>
          <p>• Drift Score: <strong>Moderate</strong>. A scheduled retrain is due in <strong>5 days</strong> using fresh network flow batches.</p>
        `;
      } else {
        response = `
          <p>Telemetry correlated with threat intelligence database:</p>
          <p>Source telemetry reflects active monitoring. No lateral movement has breached core databases. I am standing by to automate containment actions or draft firewall updates.</p>
        `;
      }

      appendChatMessage('ai', response);
    }, 600);
  }

  if (btnSendChat) {
    btnSendChat.addEventListener('click', handleSendChat);
  }
  if (chatInput) {
    chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleSendChat();
    });
  }

  quickChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const prompt = chip.getAttribute('data-prompt');
      if (prompt) {
        chatInput.value = prompt;
        handleSendChat();
      }
    });
  });


  // =========================================================================
  // Cluster Selector Dropdown
  // =========================================================================
  if (clusterDropdownBtn && clusterDropdownMenu) {
    clusterDropdownBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      clusterDropdownMenu.classList.toggle('show');
    });

    document.querySelectorAll('.dropdown-item').forEach(item => {
      item.addEventListener('click', () => {
        document.querySelectorAll('.dropdown-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        const clusterName = item.querySelector('.item-title').textContent;
        clusterDropdownMenu.classList.remove('show');
        showToast(`Connected to ${clusterName}`, 'info');
      });
    });

    document.addEventListener('click', () => {
      clusterDropdownMenu.classList.remove('show');
    });
  }


  // =========================================================================
  // Initialize Default State
  // =========================================================================
  renderAlertsTable();
  openAlertDetail('A-20482'); // pre-populate Alert Detail
  switchView('dashboard');    // start on Dashboard
  updateSensitivityMetrics(71);

  // Fullscreen button
  const btnToggleFullscreen = document.getElementById('btn-toggle-fullscreen');
  if (btnToggleFullscreen) {
    btnToggleFullscreen.addEventListener('click', () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
        showToast('Entering Fullscreen Mode', 'info');
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen();
        }
      }
    });
  }

  // Initial welcome toast
  setTimeout(() => {
    showToast('Varion SOC Console connected to US-East Cluster (AtharvaPurohit branch)', 'success');
  }, 500);

});
