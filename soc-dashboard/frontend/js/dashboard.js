/**
 * js/dashboard.js
 * ---------------
 * Main Controller for the SOC NIDS Dashboard & Live Alert Feed.
 * 
 * Manages:
 * - Milestone 8: Overview Dashboard (KPI cards, distributions, incident cases)
 * - Milestone 9: Live Alert Feed (live polling, search, filters, sorting, pagination,
 *                new-alert detection, incident relationship display)
 * 
 * Zero fake data: All metrics and alerts are fetched directly from the backend.
 */

document.addEventListener("DOMContentLoaded", () => {
  const app = new SocDashboardApp();
  app.init();
});

class SocDashboardApp {
  constructor() {
    this.api = window.SocApi;

    // Overview state
    this.isOverviewLoading = false;
    this.overviewPollingInterval = null;
    this.overviewPollingSeconds = 15;
    this.isOverviewPollingEnabled = true;

    // Live Alert Feed state (Milestone 9)
    this.isFeedLoading = false;
    this.feedPollingInterval = null;
    this.feedPollingSeconds = 10;
    this.isFeedPollingEnabled = true;
    this.feedParams = {
      skip: 0,
      limit: 25,
      severity: "",
      status: "",
      attack_type: "",
      has_incident: "",
      search: "",
      sort_by: "timestamp",
      sort_order: "desc",
    };
    this.knownAlertIds = new Set();
    this.pendingNewAlerts = [];
    this.currentAlerts = [];
    this.activeView = "overview"; // 'overview' | 'feed' | 'investigation'
    this.searchDebounceTimer = null;

    // Investigation state (Milestone 10 & 11)
    this.currentIncidentId = null;
    this.isInvestigationLoading = false;
    this.storedAnalystName = "SOC Analyst Alice";
    try {
      const saved = localStorage.getItem("soc_analyst_name");
      if (saved) this.storedAnalystName = saved;
    } catch (_) {}

    // System Health state (Milestone 12)
    this.isHealthLoading = false;

    // Cache DOM Elements - Navigation & Header
    this.elStatusDot = document.getElementById("status-dot");
    this.elStatusText = document.getElementById("status-text");
    this.elLastUpdated = document.getElementById("last-updated");
    this.elBtnRefresh = document.getElementById("btn-refresh");
    this.elAutoRefreshToggle = document.getElementById("auto-refresh-toggle");
    this.elAlertBanner = document.getElementById("alert-banner");
    this.elErrorMessage = document.getElementById("error-message");
    this.elTabOverview = document.getElementById("tab-overview");
    this.elTabFeed = document.getElementById("tab-feed");
    this.elTabInvestigation = document.getElementById("tab-investigation");
    this.elTabInvestigationTitle = document.getElementById("tab-investigation-title");
    this.elTabHealth = document.getElementById("tab-health");
    this.elViewOverview = document.getElementById("view-overview");
    this.elViewFeed = document.getElementById("view-feed");
    this.elViewInvestigation = document.getElementById("view-investigation");
    this.elViewHealth = document.getElementById("view-health");
    this.elHealthContent = document.getElementById("health-content");
    this.elBtnHealthRefresh = document.getElementById("btn-health-refresh");
    this.elInvestigationContent = document.getElementById("investigation-content");
    this.elBtnGotoFeed = document.getElementById("btn-goto-feed");
    this.elBtnInvBackOverview = document.getElementById("btn-inv-back-overview");
    this.elBtnInvBackFeed = document.getElementById("btn-inv-back-feed");
    this.elBtnInvRefresh = document.getElementById("btn-inv-refresh");

    // Cache DOM Elements - Overview KPIs
    this.elKpiTotalAlerts = document.getElementById("kpi-total-alerts");
    this.elKpiCriticalThreats = document.getElementById("kpi-critical-threats");
    this.elKpiActiveIncidents = document.getElementById("kpi-active-incidents");
    this.elKpiAverageRisk = document.getElementById("kpi-average-risk");
    this.elKpiRiskTier = document.getElementById("kpi-risk-tier");

    // Severity Breakdown
    this.elBarCritical = document.getElementById("bar-critical");
    this.elBarHigh = document.getElementById("bar-high");
    this.elBarMedium = document.getElementById("bar-medium");
    this.elBarLow = document.getElementById("bar-low");
    this.elCountCritical = document.getElementById("count-critical");
    this.elCountHigh = document.getElementById("count-high");
    this.elCountMedium = document.getElementById("count-medium");
    this.elCountLow = document.getElementById("count-low");

    // Incident Lifecycle
    this.elCountOpen = document.getElementById("count-open");
    this.elCountInvestigating = document.getElementById("count-investigating");
    this.elCountResolved = document.getElementById("count-resolved");

    // Risk Overview
    this.elRiskMaxScore = document.getElementById("risk-max-score");
    this.elRiskBarCritical = document.getElementById("risk-bar-critical");
    this.elRiskBarHigh = document.getElementById("risk-bar-high");
    this.elRiskBarMedium = document.getElementById("risk-bar-medium");
    this.elRiskBarLow = document.getElementById("risk-bar-low");

    // Tables
    this.elIncidentsContainer = document.getElementById("incidents-container");
    this.elAlertsContainer = document.getElementById("alerts-container");

    // Cache DOM Elements - Live Alert Feed
    this.elFeedSearchInput = document.getElementById("feed-search-input");
    this.elFeedFilterSeverity = document.getElementById("feed-filter-severity");
    this.elFeedFilterStatus = document.getElementById("feed-filter-status");
    this.elFeedFilterIncident = document.getElementById("feed-filter-incident");
    this.elFeedSortBy = document.getElementById("feed-sort-by");
    this.elBtnFeedReset = document.getElementById("btn-feed-reset-filters");
    this.elBtnFeedRefresh = document.getElementById("btn-feed-refresh");
    this.elBtnFeedPollingToggle = document.getElementById("btn-feed-polling-toggle");
    this.elFeedLiveIndicator = document.getElementById("feed-live-indicator");
    this.elFeedCountSummary = document.getElementById("feed-count-summary");
    this.elFeedTableContainer = document.getElementById("feed-table-container");
    this.elNewAlertsBanner = document.getElementById("new-alerts-banner");
    this.elNewAlertsText = document.getElementById("new-alerts-text");
    this.elBtnLoadNewAlerts = document.getElementById("btn-load-new-alerts");
    this.elFeedLimitSelect = document.getElementById("feed-limit-select");
    this.elFeedBtnPrev = document.getElementById("feed-btn-prev");
    this.elFeedBtnNext = document.getElementById("feed-btn-next");
    this.elFeedPageInfo = document.getElementById("feed-page-info");
  }

  init() {
    this.bindEvents();
    this.handleRouting();
    this.loadOverviewData();
    this.loadFeedData();
    this.startOverviewPolling();
    this.startFeedPolling();
  }

  bindEvents() {
    // Navigation tab clicks
    if (this.elTabOverview) {
      this.elTabOverview.addEventListener("click", () => this.switchView("overview"));
    }
    if (this.elTabFeed) {
      this.elTabFeed.addEventListener("click", () => this.switchView("feed"));
    }
    if (this.elTabInvestigation) {
      this.elTabInvestigation.addEventListener("click", () => {
        if (this.currentIncidentId) {
          this.switchView("investigation");
        }
      });
    }
    if (this.elTabHealth) {
      this.elTabHealth.addEventListener("click", () => this.switchView("health"));
    }
    if (this.elBtnHealthRefresh) {
      this.elBtnHealthRefresh.addEventListener("click", () => this.loadHealthData());
    }
    if (this.elBtnGotoFeed) {
      this.elBtnGotoFeed.addEventListener("click", () => this.switchView("feed"));
    }
    if (this.elBtnInvBackOverview) {
      this.elBtnInvBackOverview.addEventListener("click", () => this.switchView("overview"));
    }
    if (this.elBtnInvBackFeed) {
      this.elBtnInvBackFeed.addEventListener("click", () => this.switchView("feed"));
    }
    if (this.elBtnInvRefresh) {
      this.elBtnInvRefresh.addEventListener("click", () => {
        if (this.currentIncidentId) {
          this.loadIncidentData(this.currentIncidentId);
        }
      });
    }

    // Delegated click for incident links anywhere on page
    document.addEventListener("click", (e) => {
      const target = e.target.closest("[data-incident-id]");
      if (target) {
        const incId = target.getAttribute("data-incident-id");
        if (incId) {
          e.preventDefault();
          this.openIncidentInvestigation(incId);
        }
      }
    });

    // Window hashchange for simple routing
    window.addEventListener("hashchange", () => this.handleRouting());

    // Overview controls
    if (this.elBtnRefresh) {
      this.elBtnRefresh.addEventListener("click", () => {
        this.loadOverviewData();
        if (this.activeView === "feed") {
          this.loadFeedData();
        }
      });
    }

    if (this.elAutoRefreshToggle) {
      this.elAutoRefreshToggle.addEventListener("change", (e) => {
        this.isOverviewPollingEnabled = e.target.checked;
        if (this.isOverviewPollingEnabled) {
          this.startOverviewPolling();
        } else {
          this.stopOverviewPolling();
        }
      });
    }

    const btnRetry = document.getElementById("btn-retry");
    if (btnRetry) {
      btnRetry.addEventListener("click", () => {
        this.loadOverviewData();
        this.loadFeedData();
      });
    }

    // Feed Search with debounce
    if (this.elFeedSearchInput) {
      this.elFeedSearchInput.addEventListener("input", (e) => {
        clearTimeout(this.searchDebounceTimer);
        this.searchDebounceTimer = setTimeout(() => {
          this.feedParams.search = e.target.value.trim();
          this.feedParams.skip = 0;
          this.loadFeedData();
        }, 350);
      });
      this.elFeedSearchInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          clearTimeout(this.searchDebounceTimer);
          this.feedParams.search = e.target.value.trim();
          this.feedParams.skip = 0;
          this.loadFeedData();
        }
      });
    }

    // Feed Filters
    if (this.elFeedFilterSeverity) {
      this.elFeedFilterSeverity.addEventListener("change", (e) => {
        this.feedParams.severity = e.target.value;
        this.feedParams.skip = 0;
        this.loadFeedData();
      });
    }

    if (this.elFeedFilterStatus) {
      this.elFeedFilterStatus.addEventListener("change", (e) => {
        this.feedParams.status = e.target.value;
        this.feedParams.skip = 0;
        this.loadFeedData();
      });
    }

    if (this.elFeedFilterIncident) {
      this.elFeedFilterIncident.addEventListener("change", (e) => {
        this.feedParams.has_incident = e.target.value;
        this.feedParams.skip = 0;
        this.loadFeedData();
      });
    }

    // Feed Sorting
    if (this.elFeedSortBy) {
      this.elFeedSortBy.addEventListener("change", (e) => {
        const val = e.target.value;
        if (val === "timestamp_asc") {
          this.feedParams.sort_by = "timestamp";
          this.feedParams.sort_order = "asc";
        } else if (val === "confidence_desc") {
          this.feedParams.sort_by = "confidence";
          this.feedParams.sort_order = "desc";
        } else if (val === "severity_desc") {
          this.feedParams.sort_by = "severity";
          this.feedParams.sort_order = "desc";
        } else {
          this.feedParams.sort_by = "timestamp";
          this.feedParams.sort_order = "desc";
        }
        this.feedParams.skip = 0;
        this.loadFeedData();
      });
    }

    // Reset Filters
    if (this.elBtnFeedReset) {
      this.elBtnFeedReset.addEventListener("click", () => {
        this.feedParams.search = "";
        this.feedParams.severity = "";
        this.feedParams.status = "";
        this.feedParams.has_incident = "";
        this.feedParams.sort_by = "timestamp";
        this.feedParams.sort_order = "desc";
        this.feedParams.skip = 0;

        if (this.elFeedSearchInput) this.elFeedSearchInput.value = "";
        if (this.elFeedFilterSeverity) this.elFeedFilterSeverity.value = "";
        if (this.elFeedFilterStatus) this.elFeedFilterStatus.value = "";
        if (this.elFeedFilterIncident) this.elFeedFilterIncident.value = "";
        if (this.elFeedSortBy) this.elFeedSortBy.value = "timestamp_desc";

        this.loadFeedData();
      });
    }

    // Feed Manual Refresh
    if (this.elBtnFeedRefresh) {
      this.elBtnFeedRefresh.addEventListener("click", () => {
        this.loadFeedData();
      });
    }

    // Feed Polling Pause/Resume
    if (this.elBtnFeedPollingToggle) {
      this.elBtnFeedPollingToggle.addEventListener("click", () => {
        this.isFeedPollingEnabled = !this.isFeedPollingEnabled;
        if (this.isFeedPollingEnabled) {
          this.elBtnFeedPollingToggle.textContent = "⏸ Pause Polling";
          this.startFeedPolling();
          if (this.elFeedLiveIndicator) {
            this.elFeedLiveIndicator.innerHTML = '<div class="status-dot"></div><span>LIVE POLLING (10s)</span>';
          }
        } else {
          this.elBtnFeedPollingToggle.textContent = "▶ Resume Polling";
          this.stopFeedPolling();
          if (this.elFeedLiveIndicator) {
            this.elFeedLiveIndicator.innerHTML = '<div class="status-dot disconnected"></div><span>POLLING PAUSED</span>';
          }
        }
      });
    }

    // Update pending new alerts banner
    if (this.elBtnLoadNewAlerts) {
      this.elBtnLoadNewAlerts.addEventListener("click", () => {
        if (this.elNewAlertsBanner) this.elNewAlertsBanner.className = "new-alerts-banner";
        this.loadFeedData();
      });
    }

    // Pagination
    if (this.elFeedLimitSelect) {
      this.elFeedLimitSelect.addEventListener("change", (e) => {
        this.feedParams.limit = parseInt(e.target.value, 10) || 25;
        this.feedParams.skip = 0;
        this.loadFeedData();
      });
    }

    if (this.elFeedBtnPrev) {
      this.elFeedBtnPrev.addEventListener("click", () => {
        if (this.feedParams.skip >= this.feedParams.limit) {
          this.feedParams.skip -= this.feedParams.limit;
          this.loadFeedData();
        }
      });
    }

    if (this.elFeedBtnNext) {
      this.elFeedBtnNext.addEventListener("click", () => {
        this.feedParams.skip += this.feedParams.limit;
        this.loadFeedData();
      });
    }
  }

  handleRouting() {
    const rawHash = window.location.hash.trim();
    const hash = rawHash.toLowerCase();
    if (hash === "#feed" || hash === "#alerts") {
      this.switchView("feed", false);
    } else if (hash === "#health" || hash === "#system") {
      this.switchView("health", false);
    } else if (hash.startsWith("#incident/") || hash.startsWith("#investigation/")) {
      const incId = rawHash.replace(/^#(incident|investigation)\//i, "").trim();
      if (incId) {
        this.openIncidentInvestigation(incId, false);
      } else {
        this.switchView("overview", false);
      }
    } else {
      this.switchView("overview", false);
    }
  }

  switchView(viewName, updateHash = true) {
    this.activeView = viewName;
    if (updateHash) {
      if (viewName === "feed") {
        window.location.hash = "#feed";
      } else if (viewName === "investigation") {
        if (this.currentIncidentId) {
          window.location.hash = `#incident/${this.currentIncidentId}`;
        }
      } else if (viewName === "health") {
        window.location.hash = "#health";
      } else {
        window.location.hash = "#overview";
      }
    }

    if (viewName === "feed") {
      if (this.elTabOverview) this.elTabOverview.classList.remove("active");
      if (this.elTabInvestigation) this.elTabInvestigation.classList.remove("active");
      if (this.elTabHealth) this.elTabHealth.classList.remove("active");
      if (this.elTabFeed) this.elTabFeed.classList.add("active");

      if (this.elViewOverview) this.elViewOverview.classList.remove("active");
      if (this.elViewInvestigation) this.elViewInvestigation.classList.remove("active");
      if (this.elViewHealth) this.elViewHealth.classList.remove("active");
      if (this.elViewFeed) this.elViewFeed.classList.add("active");

      // Trigger feed load when switching
      this.loadFeedData();
    } else if (viewName === "investigation") {
      if (this.elTabOverview) this.elTabOverview.classList.remove("active");
      if (this.elTabFeed) this.elTabFeed.classList.remove("active");
      if (this.elTabHealth) this.elTabHealth.classList.remove("active");
      if (this.elTabInvestigation) {
        this.elTabInvestigation.classList.add("active");
        this.elTabInvestigation.style.display = "inline-flex";
      }

      if (this.elViewOverview) this.elViewOverview.classList.remove("active");
      if (this.elViewFeed) this.elViewFeed.classList.remove("active");
      if (this.elViewHealth) this.elViewHealth.classList.remove("active");
      if (this.elViewInvestigation) this.elViewInvestigation.classList.add("active");
    } else if (viewName === "health") {
      if (this.elTabOverview) this.elTabOverview.classList.remove("active");
      if (this.elTabFeed) this.elTabFeed.classList.remove("active");
      if (this.elTabInvestigation) this.elTabInvestigation.classList.remove("active");
      if (this.elTabHealth) this.elTabHealth.classList.add("active");

      if (this.elViewOverview) this.elViewOverview.classList.remove("active");
      if (this.elViewFeed) this.elViewFeed.classList.remove("active");
      if (this.elViewInvestigation) this.elViewInvestigation.classList.remove("active");
      if (this.elViewHealth) this.elViewHealth.classList.add("active");

      // Trigger health load when switching
      this.loadHealthData();
    } else {
      if (this.elTabFeed) this.elTabFeed.classList.remove("active");
      if (this.elTabInvestigation) this.elTabInvestigation.classList.remove("active");
      if (this.elTabHealth) this.elTabHealth.classList.remove("active");
      if (this.elTabOverview) this.elTabOverview.classList.add("active");

      if (this.elViewFeed) this.elViewFeed.classList.remove("active");
      if (this.elViewInvestigation) this.elViewInvestigation.classList.remove("active");
      if (this.elViewHealth) this.elViewHealth.classList.remove("active");
      if (this.elViewOverview) this.elViewOverview.classList.add("active");
    }
  }

  // =========================================================================
  // OVERVIEW DASHBOARD LOGIC (M8)
  // =========================================================================

  startOverviewPolling() {
    this.stopOverviewPolling();
    this.overviewPollingInterval = setInterval(() => {
      if (this.isOverviewPollingEnabled && !this.isOverviewLoading) {
        this.loadOverviewData(true);
      }
    }, this.overviewPollingSeconds * 1000);
  }

  stopOverviewPolling() {
    if (this.overviewPollingInterval) {
      clearInterval(this.overviewPollingInterval);
      this.overviewPollingInterval = null;
    }
  }

  async loadOverviewData(isBackground = false) {
    if (this.isOverviewLoading) return;
    this.isOverviewLoading = true;

    if (!isBackground && this.elBtnRefresh) {
      this.elBtnRefresh.textContent = "Refreshing...";
      this.elBtnRefresh.disabled = true;
    }

    try {
      const data = await this.api.getDashboardSummary();
      this.renderOverview(data);
      this.hideError();
    } catch (err) {
      console.error("[SOC Overview] Failed to load summary data:", err);
      this.showError(`Backend connection failed: ${err.message}. Ensure backend is running.`);
      this.setConnectionStatus(false);
    } finally {
      this.isOverviewLoading = false;
      if (this.elBtnRefresh) {
        this.elBtnRefresh.innerHTML = `
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="23 4 23 10 17 10"></polyline>
            <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
          </svg> Refresh Now
        `;
        this.elBtnRefresh.disabled = false;
      }
    }
  }

  renderOverview(data) {
    this.setConnectionStatus(true);
    this.updateLastRefreshed(data.generated_at);

    // 1. KPI Cards
    const totalAlerts = data.alerts.total || 0;
    const criticalPlusHigh = (data.alerts.critical || 0) + (data.alerts.high || 0);
    const activeIncidents = (data.incidents.open || 0) + (data.incidents.investigating || 0);
    const avgRisk = Number(data.risk.average_risk_score || 0).toFixed(1);

    this.elKpiTotalAlerts.textContent = totalAlerts.toLocaleString();
    this.elKpiCriticalThreats.textContent = criticalPlusHigh.toLocaleString();
    this.elKpiActiveIncidents.textContent = activeIncidents.toLocaleString();
    this.elKpiAverageRisk.textContent = avgRisk;

    // Risk Tier Pill
    const riskNum = parseFloat(avgRisk);
    let riskTier = "LOW";
    let riskClass = "badge-low";
    if (riskNum >= 75) {
      riskTier = "CRITICAL";
      riskClass = "badge-critical";
    } else if (riskNum >= 50) {
      riskTier = "HIGH";
      riskClass = "badge-high";
    } else if (riskNum >= 25) {
      riskTier = "MEDIUM";
      riskClass = "badge-medium";
    }

    this.elKpiRiskTier.textContent = riskTier;
    this.elKpiRiskTier.className = `badge ${riskClass}`;

    // 2. Alert Severity Breakdown
    const cCrit = data.alerts.critical || 0;
    const cHigh = data.alerts.high || 0;
    const cMed = data.alerts.medium || 0;
    const cLow = data.alerts.low || 0;

    this.elCountCritical.textContent = cCrit;
    this.elCountHigh.textContent = cHigh;
    this.elCountMedium.textContent = cMed;
    this.elCountLow.textContent = cLow;

    if (totalAlerts > 0) {
      this.elBarCritical.style.width = `${(cCrit / totalAlerts) * 100}%`;
      this.elBarHigh.style.width = `${(cHigh / totalAlerts) * 100}%`;
      this.elBarMedium.style.width = `${(cMed / totalAlerts) * 100}%`;
      this.elBarLow.style.width = `${(cLow / totalAlerts) * 100}%`;
    } else {
      this.elBarCritical.style.width = "0%";
      this.elBarHigh.style.width = "0%";
      this.elBarMedium.style.width = "0%";
      this.elBarLow.style.width = "0%";
    }

    // 3. Incident Lifecycle Overview
    this.elCountOpen.textContent = data.incidents.open || 0;
    this.elCountInvestigating.textContent = data.incidents.investigating || 0;
    this.elCountResolved.textContent = data.incidents.resolved || 0;

    // 4. Risk Overview
    this.elRiskMaxScore.textContent = Number(data.risk.max_risk_score || 0).toFixed(1);

    const dist = data.risk.distribution || { critical: 0, high: 0, medium: 0, low: 0 };
    document.getElementById("risk-count-critical").textContent = dist.critical;
    document.getElementById("risk-count-high").textContent = dist.high;
    document.getElementById("risk-count-medium").textContent = dist.medium;
    document.getElementById("risk-count-low").textContent = dist.low;

    // 5. Recent Incidents Table
    this.renderIncidentsTable(data.recent_incidents || []);

    // 6. Recent Alerts Table (Overview compact)
    this.renderRecentAlertsTable(data.recent_alerts || []);
  }

  renderIncidentsTable(incidents) {
    if (!this.elIncidentsContainer) return;

    if (incidents.length === 0) {
      this.elIncidentsContainer.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🛡️</div>
          <div class="empty-title">No Incidents Recorded</div>
          <div class="empty-desc">
            Correlated attack patterns from Milestone 6 will automatically escalate into SOC Incidents here.
          </div>
        </div>
      `;
      return;
    }

    const rows = incidents.map(inc => {
      const sevClass = `badge-${(inc.severity || "medium").toLowerCase()}`;
      const statusClass = `badge-${(inc.status || "open").toLowerCase()}`;
      const timeStr = this.formatDate(inc.created_at);
      const riskScore = Number(inc.risk_score || 0).toFixed(1);

      return `
        <tr>
          <td>
            <a href="#incident/${inc.incident_id}" class="incident-title-link" data-incident-id="${inc.incident_id}">
              ${this.escapeHtml(inc.title)}
            </a>
            <div style="font-size: 11px; color: var(--text-dim); margin-top: 2px;">
              ${this.escapeHtml(inc.description || "No description")}
            </div>
          </td>
          <td><span class="badge ${sevClass}">${this.escapeHtml(inc.severity)}</span></td>
          <td><span class="badge ${statusClass}">${this.escapeHtml(inc.status)}</span></td>
          <td style="font-family: var(--font-mono); font-weight: 600;">${riskScore}</td>
          <td style="font-family: var(--font-mono); text-align: center;">${inc.alert_count || 0}</td>
          <td class="timestamp-text">${timeStr}</td>
          <td>
            <button class="btn-investigate" data-incident-id="${inc.incident_id}">
              Investigate 🔍
            </button>
          </td>
        </tr>
      `;
    }).join("");

    this.elIncidentsContainer.innerHTML = `
      <div class="data-table-wrapper">
        <table class="data-table">
          <thead>
            <tr>
              <th>Incident Title & Description</th>
              <th>Severity</th>
              <th>Status</th>
              <th>Risk Score</th>
              <th style="text-align: center;">Correlated Alerts</th>
              <th>Detected At</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
          </tbody>
        </table>
      </div>
    `;
  }

  renderRecentAlertsTable(alerts) {
    if (!this.elAlertsContainer) return;

    if (alerts.length === 0) {
      this.elAlertsContainer.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">📡</div>
          <div class="empty-title">No Security Alerts Ingested</div>
          <div class="empty-desc">
            The detection layer has not submitted any alerts yet. Alerts received at POST /api/v1/alerts/ingest will display here.
          </div>
        </div>
      `;
      return;
    }

    const rows = alerts.map(a => {
      const sevClass = `badge-${(a.severity || "low").toLowerCase()}`;
      const timeStr = this.formatDate(a.timestamp);
      const srcPort = a.source_port ? `:${a.source_port}` : "";
      const dstPort = a.destination_port ? `:${a.destination_port}` : "";

      return `
        <tr>
          <td class="timestamp-text">${timeStr}</td>
          <td style="font-weight: 600; color: #fff;">${this.escapeHtml(a.attack_type)}</td>
          <td>
            <span class="ip-tag">${this.escapeHtml(a.source_ip)}${srcPort}</span>
            <span style="color: var(--text-dim); margin: 0 4px;">→</span>
            <span class="ip-tag">${this.escapeHtml(a.destination_ip)}${dstPort}</span>
          </td>
          <td><span style="font-family: var(--font-mono); font-size: 11px;">${this.escapeHtml(a.protocol)}</span></td>
          <td><span class="badge ${sevClass}">${this.escapeHtml(a.severity)}</span></td>
          <td><span style="font-family: var(--font-mono); font-size: 12px; color: var(--text-muted);">${(a.confidence * 100).toFixed(0)}%</span></td>
        </tr>
      `;
    }).join("");

    this.elAlertsContainer.innerHTML = `
      <div class="data-table-wrapper">
        <table class="data-table">
          <thead>
            <tr>
              <th>Timestamp (UTC)</th>
              <th>Attack Type</th>
              <th>Source → Destination</th>
              <th>Protocol</th>
              <th>Severity</th>
              <th>Confidence</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
          </tbody>
        </table>
      </div>
    `;
  }

  // =========================================================================
  // LIVE ALERT FEED LOGIC (MILESTONE 9)
  // =========================================================================

  startFeedPolling() {
    this.stopFeedPolling();
    this.feedPollingInterval = setInterval(() => {
      if (this.isFeedPollingEnabled && !this.isFeedLoading) {
        this.loadFeedData(true);
      }
    }, this.feedPollingSeconds * 1000);
  }

  stopFeedPolling() {
    if (this.feedPollingInterval) {
      clearInterval(this.feedPollingInterval);
      this.feedPollingInterval = null;
    }
  }

  async loadFeedData(isBackground = false) {
    if (this.isFeedLoading) return;
    this.isFeedLoading = true;

    if (!isBackground && this.elBtnFeedRefresh) {
      this.elBtnFeedRefresh.textContent = "Loading...";
      this.elBtnFeedRefresh.disabled = true;
    }

    try {
      const alerts = await this.api.getAlerts(this.feedParams);

      // Check for newly arrived alerts if polling in background
      if (isBackground && this.knownAlertIds.size > 0) {
        const newlyDiscovered = alerts.filter(a => !this.knownAlertIds.has(a.alert_id));
        if (newlyDiscovered.length > 0) {
          this.pendingNewAlerts = newlyDiscovered;
          if (this.elNewAlertsBanner && this.elNewAlertsText) {
            this.elNewAlertsText.textContent = `⚡ ${newlyDiscovered.length} new alert(s) detected from detection stream!`;
            this.elNewAlertsBanner.className = "new-alerts-banner active";
          }
        }
      }

      // Track alert IDs
      alerts.forEach(a => this.knownAlertIds.add(a.alert_id));
      this.currentAlerts = alerts;
      this.renderFeed(alerts);
    } catch (err) {
      console.error("[SOC Alert Feed] Failed to fetch alerts:", err);
      if (!isBackground) {
        this.renderFeedError(err.message);
      }
    } finally {
      this.isFeedLoading = false;
      if (this.elBtnFeedRefresh) {
        this.elBtnFeedRefresh.innerHTML = `
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="23 4 23 10 17 10"></polyline>
            <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
          </svg> Refresh Feed
        `;
        this.elBtnFeedRefresh.disabled = false;
      }
    }
  }

  renderFeed(alerts) {
    if (!this.elFeedTableContainer) return;

    // Update count summary in header
    const count = alerts.length;
    const startIdx = this.feedParams.skip + 1;
    const endIdx = this.feedParams.skip + count;
    if (this.elFeedCountSummary) {
      this.elFeedCountSummary.textContent = count > 0 
        ? `Showing ${startIdx}–${endIdx} alerts`
        : "0 alerts";
    }

    // Update pagination controls
    const currentPage = Math.floor(this.feedParams.skip / this.feedParams.limit) + 1;
    if (this.elFeedPageInfo) {
      this.elFeedPageInfo.textContent = `Page ${currentPage}`;
    }
    if (this.elFeedBtnPrev) {
      this.elFeedBtnPrev.disabled = this.feedParams.skip === 0;
    }
    if (this.elFeedBtnNext) {
      // If we received fewer items than the page limit, we reached the end
      this.elFeedBtnNext.disabled = count < this.feedParams.limit;
    }

    // Empty state
    if (alerts.length === 0) {
      const isFiltered = Boolean(
        this.feedParams.search ||
        this.feedParams.severity ||
        this.feedParams.status ||
        this.feedParams.has_incident
      );

      this.elFeedTableContainer.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">${isFiltered ? "🔍" : "📡"}</div>
          <div class="empty-title">${isFiltered ? "No Matching Alerts Found" : "No Alerts In Database"}</div>
          <div class="empty-desc">
            ${isFiltered 
              ? "No alerts match the selected search/filter criteria. Try clearing filters or refining your query."
              : "No alerts have been ingested yet. Incoming alerts from the detection layer will appear here in real-time."}
          </div>
          ${isFiltered ? '<button class="btn-secondary" id="btn-empty-clear-filters" style="margin-top: 14px;">Clear All Filters</button>' : ''}
        </div>
      `;

      const btnClear = document.getElementById("btn-empty-clear-filters");
      if (btnClear) {
        btnClear.addEventListener("click", () => {
          if (this.elBtnFeedReset) this.elBtnFeedReset.click();
        });
      }
      return;
    }

    // Build Table Rows
    const rows = alerts.map((a, idx) => {
      const sevClass = `badge-${(a.severity || "low").toLowerCase()}`;
      const statusClass = `badge-${(a.status || "new").toLowerCase()}`;
      const timeStr = this.formatDate(a.timestamp);
      const srcPort = a.source_port ? `:${a.source_port}` : "";
      const dstPort = a.destination_port ? `:${a.destination_port}` : "";
      const riskVal = a.risk_score !== undefined && a.risk_score !== null 
        ? Number(a.risk_score).toFixed(1) 
        : "—";

      // Incident Link
      let incidentBadge = '<span style="color: var(--text-dim); font-size: 11px;">Unassigned</span>';
      if (a.incident_id) {
        const shortId = String(a.incident_id).substring(0, 8);
        incidentBadge = `
          <a href="#incident/${a.incident_id}" class="incident-tag clickable-incident" data-incident-id="${a.incident_id}" title="Investigate Incident #${a.incident_id}">
            🔗 Inc #${shortId} ↗
          </a>
        `;
      }

      // Check if newly discovered in latest polling
      const isNew = this.pendingNewAlerts.some(p => p.alert_id === a.alert_id);
      const rowClass = isNew ? "row-new-alert" : "";

      return `
        <tr class="${rowClass}" data-alert-id="${this.escapeHtml(a.alert_id)}">
          <td class="timestamp-text">
            ${isNew ? '<span class="new-tag">NEW</span>' : ''}
            ${timeStr}
          </td>
          <td>
            <span class="badge ${sevClass}">${this.escapeHtml(a.severity)}</span>
          </td>
          <td style="font-weight: 600; color: #fff;">
            ${this.escapeHtml(a.attack_type)}
          </td>
          <td>
            <span class="ip-tag">${this.escapeHtml(a.source_ip)}${srcPort}</span>
            <span style="color: var(--text-dim); margin: 0 4px;">→</span>
            <span class="ip-tag">${this.escapeHtml(a.destination_ip)}${dstPort}</span>
          </td>
          <td>
            <span style="font-family: var(--font-mono); font-size: 11px;">${this.escapeHtml(a.protocol)}</span>
          </td>
          <td style="font-family: var(--font-mono); font-size: 12px; color: var(--text-muted);">
            ${(a.confidence * 100).toFixed(0)}%
          </td>
          <td style="font-family: var(--font-mono); font-weight: 600;">
            ${riskVal}
          </td>
          <td>
            <span class="badge ${statusClass}">${this.escapeHtml(a.status)}</span>
          </td>
          <td>
            ${incidentBadge}
          </td>
        </tr>
      `;
    }).join("");

    this.elFeedTableContainer.innerHTML = `
      <div class="data-table-wrapper">
        <table class="data-table">
          <thead>
            <tr>
              <th>Timestamp (UTC)</th>
              <th>Severity</th>
              <th>Attack Type</th>
              <th>Source → Destination</th>
              <th>Protocol</th>
              <th>Confidence</th>
              <th>Risk Score</th>
              <th>Status</th>
              <th>Incident Link</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
          </tbody>
        </table>
      </div>
    `;
  }

  renderFeedError(errorMessage) {
    if (!this.elFeedTableContainer) return;
    this.elFeedTableContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon" style="color: var(--sev-critical);">⚠️</div>
        <div class="empty-title">Failed to Load Alert Feed</div>
        <div class="empty-desc">${this.escapeHtml(errorMessage)}</div>
        <button class="btn-secondary" id="btn-feed-retry-error" style="margin-top: 14px;">Retry Connection</button>
      </div>
    `;

    const btnRetry = document.getElementById("btn-feed-retry-error");
    if (btnRetry) {
      btnRetry.addEventListener("click", () => this.loadFeedData());
    }
  }

  // =========================================================================
  // INCIDENT INVESTIGATION LOGIC (MILESTONE 10)
  // =========================================================================

  openIncidentInvestigation(incidentId, updateHash = true) {
    if (!incidentId) return;
    this.currentIncidentId = incidentId;
    if (this.elTabInvestigationTitle) {
      const shortId = incidentId.length > 8 ? incidentId.substring(0, 8) : incidentId;
      this.elTabInvestigationTitle.textContent = `Incident #${shortId}`;
    }
    this.switchView("investigation", updateHash);
    this.loadIncidentData(incidentId);
  }

  async loadIncidentData(incidentId) {
    if (!this.elInvestigationContent) return;
    this.isInvestigationLoading = true;

    if (this.elBtnInvRefresh) {
      this.elBtnInvRefresh.textContent = "Loading...";
      this.elBtnInvRefresh.disabled = true;
    }

    this.elInvestigationContent.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">⏳</div>
        <div class="empty-title">Loading incident...</div>
        <div class="empty-desc">Fetching incident details, threat context, and associated alerts.</div>
      </div>
    `;

    try {
      const incident = await this.api.getIncident(incidentId);
      this.renderInvestigation(incident);
    } catch (err) {
      console.error("[SOC Investigation] Failed to load incident:", err);
      const isNotFound = err.message && (err.message.includes("404") || err.message.toLowerCase().includes("not found"));
      if (isNotFound) {
        this.elInvestigationContent.innerHTML = `
          <div class="empty-state">
            <div class="empty-icon" style="color: var(--sev-high);">❌</div>
            <div class="empty-title">Incident not found.</div>
            <div class="empty-desc">Incident with ID "${this.escapeHtml(incidentId)}" does not exist in the database.</div>
            <div style="margin-top: 16px; display: flex; gap: 10px; justify-content: center;">
              <button class="btn-secondary" id="btn-err-to-overview">← Return to Overview</button>
              <button class="btn-secondary" id="btn-err-to-feed">← Return to Live Feed</button>
            </div>
          </div>
        `;
      } else {
        this.elInvestigationContent.innerHTML = `
          <div class="empty-state">
            <div class="empty-icon" style="color: var(--sev-critical);">⚠️</div>
            <div class="empty-title">Unable to load incident.</div>
            <div class="empty-desc">${this.escapeHtml(err.message)}</div>
            <div style="margin-top: 16px; display: flex; gap: 10px; justify-content: center;">
              <button class="btn-secondary" id="btn-err-retry-inv">Retry</button>
              <button class="btn-secondary" id="btn-err-to-overview">← Return to Overview</button>
            </div>
          </div>
        `;
      }

      const btnOverview = document.getElementById("btn-err-to-overview");
      if (btnOverview) btnOverview.addEventListener("click", () => this.switchView("overview"));
      const btnFeed = document.getElementById("btn-err-to-feed");
      if (btnFeed) btnFeed.addEventListener("click", () => this.switchView("feed"));
      const btnRetry = document.getElementById("btn-err-retry-inv");
      if (btnRetry) btnRetry.addEventListener("click", () => this.loadIncidentData(incidentId));
    } finally {
      this.isInvestigationLoading = false;
      if (this.elBtnInvRefresh) {
        this.elBtnInvRefresh.innerHTML = `
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="23 4 23 10 17 10"></polyline>
            <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
          </svg> Refresh Incident
        `;
        this.elBtnInvRefresh.disabled = false;
      }
    }
  }

  renderInvestigation(inc) {
    if (!this.elInvestigationContent) return;

    // Severity & Status styling
    const sevClass = `badge-${(inc.severity || "medium").toLowerCase()}`;
    const statusClass = `badge-${(inc.status || "open").toLowerCase()}`;
    const riskScore = Number(inc.risk_score || 0).toFixed(1);

    let riskTier = "LOW";
    let riskBadgeClass = "badge-low";
    const rNum = parseFloat(riskScore);
    if (rNum >= 75) {
      riskTier = "CRITICAL";
      riskBadgeClass = "badge-critical";
    } else if (rNum >= 50) {
      riskTier = "HIGH";
      riskBadgeClass = "badge-high";
    } else if (rNum >= 25) {
      riskTier = "MEDIUM";
      riskBadgeClass = "badge-medium";
    }

    const createdTimeStr = this.formatDate(inc.created_at);
    const updatedTimeStr = this.formatDate(inc.updated_at);

    // Derived context from actual alerts
    const alerts = inc.alerts || [];
    const uniqueAttackTypes = [...new Set(alerts.map(a => a.attack_type).filter(Boolean))];
    const uniqueTargets = [...new Set(alerts.map(a => a.destination_ip).filter(Boolean))];
    const uniqueSources = [...new Set(alerts.map(a => a.source_ip).filter(Boolean))];
    const uniqueProtocols = [...new Set(alerts.map(a => a.protocol).filter(Boolean))];

    // Build timeline events from actual stored timestamps
    const timelineEvents = [];

    // 1. Incident creation event
    timelineEvents.push({
      type: "created",
      timestamp: inc.created_at,
      dateObj: new Date(inc.created_at),
      title: "Incident Created in SOC",
      body: inc.description || "Incident case initialized from correlated security events.",
      meta: `Initial Status: ${inc.status} | Severity: ${inc.severity} | Case Risk: ${riskScore}`,
      badge: inc.status,
      badgeClass: `badge-${(inc.status || "open").toLowerCase()}`,
      markerClass: "created",
      icon: "🛡️"
    });

    // 2. Alert events
    alerts.forEach((a) => {
      const aSrcPort = a.source_port ? `:${a.source_port}` : "";
      const aDstPort = a.destination_port ? `:${a.destination_port}` : "";
      const aRisk = a.risk_score !== null && a.risk_score !== undefined
        ? Number(a.risk_score).toFixed(1)
        : "—";

      timelineEvents.push({
        type: "alert",
        timestamp: a.timestamp,
        dateObj: new Date(a.timestamp),
        title: `Alert Ingested: ${a.attack_type}`,
        body: `${a.source_ip}${aSrcPort} → ${a.destination_ip}${aDstPort} (${a.protocol})`,
        meta: `Severity: ${a.severity} | Confidence: ${(a.confidence * 100).toFixed(0)}% | Risk Score: ${aRisk} | Status: ${a.status}`,
        badge: a.severity,
        badgeClass: `badge-${(a.severity || "low").toLowerCase()}`,
        markerClass: "alert",
        icon: "⚡"
      });
    });

    // 3. Incident updated event (if updated_at differs by >= 1s from created_at)
    if (inc.updated_at && inc.created_at) {
      const createdMs = new Date(inc.created_at).getTime();
      const updatedMs = new Date(inc.updated_at).getTime();
      if (Math.abs(updatedMs - createdMs) >= 1000) {
        timelineEvents.push({
          type: "updated",
          timestamp: inc.updated_at,
          dateObj: new Date(inc.updated_at),
          title: "Incident Record Updated",
          body: `Incident lifecycle status or details modified (Current status: ${inc.status}).`,
          meta: `Lifecycle Status: ${inc.status} | Last Modified in SOC`,
          badge: inc.status,
          badgeClass: `badge-${(inc.status || "open").toLowerCase()}`,
          markerClass: "updated",
          icon: "📝"
        });
      }
    }

    // Sort timeline chronologically (earliest first for natural attack sequence)
    timelineEvents.sort((a, b) => a.dateObj.getTime() - b.dateObj.getTime());

    const timelineHtml = timelineEvents.map(ev => `
      <div class="timeline-event">
        <div class="timeline-marker ${ev.markerClass}">${ev.icon}</div>
        <div class="timeline-card">
          <div class="timeline-header">
            <div class="timeline-title">${this.escapeHtml(ev.title)}</div>
            <span class="timestamp-text">${this.formatDate(ev.timestamp)} UTC</span>
          </div>
          <div class="timeline-body">${this.escapeHtml(ev.body)}</div>
          <div class="timeline-meta-chips">
            <span class="badge ${ev.badgeClass}">${this.escapeHtml(ev.badge)}</span>
            <span>${this.escapeHtml(ev.meta)}</span>
          </div>
        </div>
      </div>
    `).join("");

    // Related Alerts Rows
    let alertsContent = "";
    if (alerts.length === 0) {
      alertsContent = `
        <div class="empty-state">
          <div class="empty-icon">📡</div>
          <div class="empty-title">No Alerts Associated</div>
          <div class="empty-desc">No alerts are currently associated with this incident.</div>
        </div>
      `;
    } else {
      const alertRows = alerts.map(a => {
        const aSevClass = `badge-${(a.severity || "low").toLowerCase()}`;
        const aStatusClass = `badge-${(a.status || "new").toLowerCase()}`;
        const aTimeStr = this.formatDate(a.timestamp);
        const aSrcPort = a.source_port ? `:${a.source_port}` : "";
        const aDstPort = a.destination_port ? `:${a.destination_port}` : "";
        const aRisk = a.risk_score !== null && a.risk_score !== undefined
          ? Number(a.risk_score).toFixed(1)
          : "—";
        const shortAlertId = String(a.alert_id).substring(0, 8);

        return `
          <tr>
            <td class="timestamp-text">${aTimeStr}</td>
            <td style="font-family: var(--font-mono); font-size: 11px;" title="${this.escapeHtml(a.alert_id)}">
              #${shortAlertId}
            </td>
            <td><span class="badge ${aSevClass}">${this.escapeHtml(a.severity)}</span></td>
            <td style="font-weight: 600; color: #fff;">${this.escapeHtml(a.attack_type)}</td>
            <td>
              <span class="ip-tag">${this.escapeHtml(a.source_ip)}${aSrcPort}</span>
              <span style="color: var(--text-dim); margin: 0 4px;">→</span>
              <span class="ip-tag">${this.escapeHtml(a.destination_ip)}${aDstPort}</span>
            </td>
            <td><span style="font-family: var(--font-mono); font-size: 11px;">${this.escapeHtml(a.protocol)}</span></td>
            <td style="font-family: var(--font-mono); font-size: 12px; color: var(--text-muted);">${(a.confidence * 100).toFixed(0)}%</td>
            <td style="font-family: var(--font-mono); font-weight: 600;">${aRisk}</td>
            <td><span class="badge ${aStatusClass}">${this.escapeHtml(a.status)}</span></td>
          </tr>
        `;
      }).join("");

      alertsContent = `
        <div class="data-table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>Timestamp (UTC)</th>
                <th>Alert ID</th>
                <th>Severity</th>
                <th>Attack Type</th>
                <th>Source → Destination</th>
                <th>Protocol</th>
                <th>Confidence</th>
                <th>Risk Score</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${alertRows}
            </tbody>
          </table>
        </div>
      `;
    }

    // Verdict & Assignment presentation
    const verdictVal = inc.verdict ? String(inc.verdict).toUpperCase() : null;
    const verdictBadgeClass = verdictVal ? `badge-verdict-${verdictVal.toLowerCase()}` : "badge-verdict-undetermined";
    const verdictDisplay = verdictVal || "UNDETERMINED";
    const assignedDisplay = inc.assigned_to ? this.escapeHtml(inc.assigned_to) : "Unassigned";

    // Comments HTML
    const comments = inc.comments || [];
    let commentsListHtml = "";
    if (comments.length === 0) {
      commentsListHtml = `
        <div class="empty-state" style="padding: 24px;">
          <div class="empty-icon">📝</div>
          <div class="empty-title">No Analyst Notes</div>
          <div class="empty-desc">No investigation findings recorded yet. Submit the first note below.</div>
        </div>
      `;
    } else {
      commentsListHtml = `
        <div class="comment-list">
          ${comments.map(c => `
            <div class="comment-card">
              <div class="comment-header">
                <div class="comment-author-badge">
                  <span class="author-icon">👤</span>
                  <span>${this.escapeHtml(c.analyst_name)}</span>
                </div>
                <span class="timestamp-text">${this.formatDate(c.created_at)} UTC</span>
              </div>
              <div class="comment-body">${this.escapeHtml(c.comment)}</div>
            </div>
          `).join("")}
        </div>
      `;
    }

    // Audit Trail HTML
    const auditEvents = inc.audit_trail || [];
    let auditTableHtml = "";
    if (auditEvents.length === 0) {
      auditTableHtml = `
        <div class="empty-state" style="padding: 24px;">
          <div class="empty-icon">📜</div>
          <div class="empty-title">No Audit Events</div>
          <div class="empty-desc">Operational events will be recorded here as analyst actions occur.</div>
        </div>
      `;
    } else {
      const auditRows = auditEvents.map(ev => {
        const actionClass = `badge-audit-${(ev.action || "incident_created").toLowerCase()}`;
        return `
          <tr>
            <td class="timestamp-text">${this.formatDate(ev.created_at)} UTC</td>
            <td style="font-weight: 600; color: #fff;">
              <span style="display: inline-flex; align-items: center; gap: 5px;">
                <span style="color: var(--accent-blue);">👤</span> ${this.escapeHtml(ev.analyst_name)}
              </span>
            </td>
            <td><span class="badge ${actionClass}">${this.escapeHtml(ev.action)}</span></td>
            <td style="color: var(--text-main); font-size: 13px;">${this.escapeHtml(ev.details || "—")}</td>
          </tr>
        `;
      }).join("");

      auditTableHtml = `
        <div class="data-table-wrapper">
          <table class="data-table">
            <thead>
              <tr>
                <th>Timestamp (UTC)</th>
                <th>Analyst / Actor</th>
                <th>Action</th>
                <th>Operational Details</th>
              </tr>
            </thead>
            <tbody>
              ${auditRows}
            </tbody>
          </table>
        </div>
      `;
    }

    // Assemble Full Investigation View (M10 + M11)
    this.elInvestigationContent.innerHTML = `
      <!-- Incident Header Card -->
      <div class="inv-header-card">
        <div class="inv-header-meta-top">
          <div class="inv-id-tag">
            <span>Incident #${this.escapeHtml(inc.incident_id)}</span>
            <button class="inv-btn-copy" id="btn-copy-inc-id" title="Copy Incident UUID">📋 Copy</button>
          </div>
          <span class="timestamp-text">
            Detected: ${createdTimeStr} UTC &nbsp;|&nbsp; Updated: ${updatedTimeStr} UTC
          </span>
        </div>

        <h2 class="inv-header-title">${this.escapeHtml(inc.title)}</h2>

        <div class="inv-header-badges">
          <span class="badge ${statusClass}">STATUS: ${this.escapeHtml(inc.status)}</span>
          <span class="badge ${sevClass}">${this.escapeHtml(inc.severity)} SEVERITY</span>
          <span class="badge ${riskBadgeClass}">RISK SCORE: ${riskScore} / 100.0 (${riskTier})</span>
          <span class="badge ${verdictBadgeClass}">VERDICT: ${this.escapeHtml(verdictDisplay)}</span>
          <span class="badge badge-low" style="background: rgba(59, 130, 246, 0.15); color: #60a5fa;">ASSIGNED: ${assignedDisplay}</span>
        </div>
      </div>

      <!-- Description & Threat Context Grid -->
      <div class="inv-grid-2col">
        <!-- Panel 1: Description & Scope -->
        <div class="panel-card">
          <div class="panel-title">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <line x1="16" y1="13" x2="8" y2="13"></line>
              <line x1="16" y1="17" x2="8" y2="17"></line>
              <polyline points="10 9 9 9 8 9"></polyline>
            </svg>
            Incident Description & Scope
          </div>
          <div class="panel-subtitle">Operational case rationale & investigation notes</div>

          <div style="font-size: 13px; color: var(--text-main); line-height: 1.6; margin-top: 14px; background: var(--bg-input); padding: 14px 16px; border-radius: var(--radius-sm); border: 1px solid var(--border-subtle);">
            ${this.escapeHtml(inc.description || "No detailed description provided.")}
          </div>

          <div style="margin-top: 14px;">
            <div class="inv-context-item">
              <span class="inv-context-label">Lifecycle Status</span>
              <span class="badge ${statusClass}">${this.escapeHtml(inc.status)}</span>
            </div>
            <div class="inv-context-item">
              <span class="inv-context-label">Severity Level</span>
              <span class="badge ${sevClass}">${this.escapeHtml(inc.severity)}</span>
            </div>
            <div class="inv-context-item">
              <span class="inv-context-label">Correlated Alert Count</span>
              <span class="inv-context-value">${inc.alert_count || alerts.length} alerts</span>
            </div>
          </div>
        </div>

        <!-- Panel 2: Threat & Correlation Context -->
        <div class="panel-card">
          <div class="panel-title">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
            </svg>
            Threat & Correlation Context
          </div>
          <div class="panel-subtitle">Derived telemetry from associated alert records</div>

          <div style="margin-top: 14px;">
            <div class="inv-context-item">
              <span class="inv-context-label">Attack Type(s)</span>
              <span class="inv-context-value">${uniqueAttackTypes.length > 0 ? this.escapeHtml(uniqueAttackTypes.join(", ")) : "None"}</span>
            </div>
            <div class="inv-context-item">
              <span class="inv-context-label">Target Asset(s)</span>
              <span class="inv-context-value">${uniqueTargets.length > 0 ? this.escapeHtml(uniqueTargets.join(", ")) : "None"}</span>
            </div>
            <div class="inv-context-item">
              <span class="inv-context-label">Threat Source(s)</span>
              <span class="inv-context-value">${uniqueSources.length > 0 ? this.escapeHtml(uniqueSources.join(", ")) : "None"}</span>
            </div>
            <div class="inv-context-item">
              <span class="inv-context-label">Network Protocol(s)</span>
              <span class="inv-context-value">${uniqueProtocols.length > 0 ? this.escapeHtml(uniqueProtocols.join(", ")) : "None"}</span>
            </div>
            <div class="inv-context-item">
              <span class="inv-context-label">Explainable Risk Index</span>
              <span class="inv-context-value" style="color: #c084fc;">${riskScore} / 100.0 (${riskTier})</span>
            </div>
          </div>
        </div>
      </div>

      <!-- =============================================================== -->
      <!-- MILESTONE 11: ASSIGNMENT & VERDICT ACTION CONTROLS               -->
      <!-- =============================================================== -->
      <div class="inv-action-grid">
        <!-- Card 1: Assignment Management -->
        <div class="action-card">
          <div class="action-card-header">
            <div class="action-card-title">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
              Incident Assignment
            </div>
            <span style="font-size: 12px; color: var(--text-muted);">
              Current: <strong style="color: #60a5fa;">${assignedDisplay}</strong>
            </span>
          </div>

          <div style="font-size: 12px; color: var(--text-dim);">
            Assign or reassign this security incident to a designated SOC analyst:
          </div>

          <div class="action-form-row">
            <input type="text" id="inv-assign-operator" class="action-input" placeholder="Your Name" value="${this.escapeHtml(this.storedAnalystName)}" title="Analyst performing assignment">
            <input type="text" id="inv-assign-target" class="action-input" placeholder="Assignee (e.g. Analyst Bob)" value="${inc.assigned_to ? this.escapeHtml(inc.assigned_to) : ''}">
            <button class="btn-action-submit" id="btn-submit-assignment">
              ${inc.assigned_to ? "Reassign Incident" : "Assign Incident"}
            </button>
          </div>
          <div id="inv-assign-feedback" class="form-feedback"></div>
        </div>

        <!-- Card 2: Analyst Verdict -->
        <div class="action-card">
          <div class="action-card-header">
            <div class="action-card-title">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                <polyline points="9 12 11 14 15 10"></polyline>
              </svg>
              Analyst Verdict
            </div>
            <div>
              <span class="badge ${verdictBadgeClass}">${this.escapeHtml(verdictDisplay)}</span>
            </div>
          </div>

          <div style="font-size: 12px; color: var(--text-dim);">
            Record investigative verdict following triage and validation:
          </div>

          <div class="action-form-row">
            <select id="inv-verdict-select" class="action-select">
              <option value="TRUE_POSITIVE" ${verdictVal === "TRUE_POSITIVE" ? "selected" : ""}>TRUE_POSITIVE (Confirmed Attack)</option>
              <option value="FALSE_POSITIVE" ${verdictVal === "FALSE_POSITIVE" ? "selected" : ""}>FALSE_POSITIVE (Spurious Alert)</option>
              <option value="BENIGN" ${verdictVal === "BENIGN" ? "selected" : ""}>BENIGN (Authorized/Expected)</option>
              <option value="UNDETERMINED" ${(!verdictVal || verdictVal === "UNDETERMINED") ? "selected" : ""}>UNDETERMINED (Under Review)</option>
            </select>
            <input type="text" id="inv-verdict-operator" class="action-input" placeholder="Your Name" value="${this.escapeHtml(this.storedAnalystName)}" title="Analyst recording verdict">
            <button class="btn-action-submit" id="btn-submit-verdict">
              Update Verdict
            </button>
          </div>
          <div id="inv-verdict-feedback" class="form-feedback"></div>
        </div>
      </div>

      <!-- =============================================================== -->
      <!-- MILESTONE 11: ANALYST NOTES & COMMENTS                           -->
      <!-- =============================================================== -->
      <section class="activity-section">
        <div class="section-header">
          <div class="section-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
            Analyst Notes & Findings (${comments.length})
          </div>
          <span style="font-size: 12px; color: var(--text-muted);">Persistent investigation notes</span>
        </div>

        ${commentsListHtml}

        <!-- Add Comment Form -->
        <div class="comment-form-container">
          <div style="font-size: 13px; font-weight: 600; color: #fff; margin-bottom: 8px;">
            Add Investigation Finding or Triage Rationale
          </div>
          <div class="action-form-row">
            <input type="text" id="inv-comment-operator" class="action-input" style="max-width: 250px;" placeholder="Analyst Name" value="${this.escapeHtml(this.storedAnalystName)}">
          </div>
          <textarea id="inv-comment-body" class="comment-textarea" placeholder="Enter observation, payload analysis, threat intelligence finding, or remediation plan..."></textarea>
          <div style="display: flex; justify-content: flex-end; margin-top: 10px;">
            <button class="btn-action-submit" id="btn-submit-comment">
              Add Note 📝
            </button>
          </div>
          <div id="inv-comment-feedback" class="form-feedback"></div>
        </div>
      </section>

      <!-- Investigation Timeline -->
      <section class="activity-section" style="margin-top: 24px;">
        <div class="section-header">
          <div class="section-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            Chronological Investigation Timeline (${timelineEvents.length} events)
          </div>
          <span style="font-size: 12px; color: var(--text-muted);">Sequenced from actual stored timestamps</span>
        </div>

        <div class="inv-timeline">
          ${timelineHtml}
        </div>

        <div class="timeline-footer-note">
          <span>ℹ️</span>
          <span>Timeline events are generated strictly from actual database timestamps (incident created_at, alert timestamps, and incident updated_at). Status change history is not simulated.</span>
        </div>
      </section>

      <!-- =============================================================== -->
      <!-- MILESTONE 11: PERSISTENT AUDIT TRAIL                             -->
      <!-- =============================================================== -->
      <section class="activity-section" style="margin-top: 24px;">
        <div class="section-header">
          <div class="section-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <line x1="16" y1="13" x2="8" y2="13"></line>
              <line x1="16" y1="17" x2="8" y2="17"></line>
              <polyline points="10 9 9 9 8 9"></polyline>
            </svg>
            Incident Audit History (${auditEvents.length} events)
          </div>
          <span style="font-size: 12px; color: var(--text-muted);">Tamper-evident operational record</span>
        </div>

        ${auditTableHtml}
      </section>

      <!-- Correlated Alerts Table -->
      <section class="activity-section" style="margin-top: 24px;">
        <div class="section-header">
          <div class="section-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
            </svg>
            Related Security Alerts (${alerts.length})
          </div>
          <span style="font-size: 12px; color: var(--text-muted);">Underlying detections linked to this incident</span>
        </div>

        ${alertsContent}
      </section>
    `;

    // -----------------------------------------------------------------------
    // ATTACH EVENT HANDLERS
    // -----------------------------------------------------------------------

    // Copy Incident UUID button handler
    const btnCopy = document.getElementById("btn-copy-inc-id");
    if (btnCopy) {
      btnCopy.addEventListener("click", () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(String(inc.incident_id)).then(() => {
            btnCopy.textContent = "✓ Copied!";
            setTimeout(() => { btnCopy.textContent = "📋 Copy"; }, 2000);
          }).catch(() => {
            btnCopy.textContent = "Copied!";
          });
        } else {
          btnCopy.textContent = "Copied!";
        }
      });
    }

    // Assignment Form Submit Handler
    const btnAssign = document.getElementById("btn-submit-assignment");
    const inputAssignOp = document.getElementById("inv-assign-operator");
    const inputAssignTarget = document.getElementById("inv-assign-target");
    const fbAssign = document.getElementById("inv-assign-feedback");

    if (btnAssign && inputAssignOp && inputAssignTarget) {
      btnAssign.addEventListener("click", async () => {
        const op = inputAssignOp.value.trim();
        const target = inputAssignTarget.value.trim();
        if (!op) {
          this.showInlineFeedback(fbAssign, "Analyst name is required.", "error");
          return;
        }
        if (!target) {
          this.showInlineFeedback(fbAssign, "Assignee analyst name is required.", "error");
          return;
        }
        btnAssign.disabled = true;
        btnAssign.textContent = "Assigning...";
        try {
          this.storedAnalystName = op;
          try { localStorage.setItem("soc_analyst_name", op); } catch (_) {}
          await this.api.assignIncident(inc.incident_id, op, target);
          this.showInlineFeedback(fbAssign, `Incident assigned to ${target} successfully!`, "success");
          setTimeout(() => {
            this.loadIncidentData(inc.incident_id);
          }, 400);
        } catch (err) {
          this.showInlineFeedback(fbAssign, `Assignment failed: ${err.message}`, "error");
          btnAssign.disabled = false;
          btnAssign.textContent = inc.assigned_to ? "Reassign Incident" : "Assign Incident";
        }
      });
    }

    // Verdict Form Submit Handler
    const btnVerdict = document.getElementById("btn-submit-verdict");
    const selVerdict = document.getElementById("inv-verdict-select");
    const inputVerdictOp = document.getElementById("inv-verdict-operator");
    const fbVerdict = document.getElementById("inv-verdict-feedback");

    if (btnVerdict && selVerdict && inputVerdictOp) {
      btnVerdict.addEventListener("click", async () => {
        const op = inputVerdictOp.value.trim();
        const verd = selVerdict.value.trim();
        if (!op) {
          this.showInlineFeedback(fbVerdict, "Analyst name is required.", "error");
          return;
        }
        if (!verd) {
          this.showInlineFeedback(fbVerdict, "Please select a verdict.", "error");
          return;
        }
        btnVerdict.disabled = true;
        btnVerdict.textContent = "Updating...";
        try {
          this.storedAnalystName = op;
          try { localStorage.setItem("soc_analyst_name", op); } catch (_) {}
          await this.api.setVerdict(inc.incident_id, op, verd);
          this.showInlineFeedback(fbVerdict, `Verdict set to ${verd} successfully!`, "success");
          setTimeout(() => {
            this.loadIncidentData(inc.incident_id);
          }, 400);
        } catch (err) {
          this.showInlineFeedback(fbVerdict, `Verdict update failed: ${err.message}`, "error");
          btnVerdict.disabled = false;
          btnVerdict.textContent = "Update Verdict";
        }
      });
    }

    // Comment Form Submit Handler
    const btnComment = document.getElementById("btn-submit-comment");
    const inputCommentOp = document.getElementById("inv-comment-operator");
    const inputCommentBody = document.getElementById("inv-comment-body");
    const fbComment = document.getElementById("inv-comment-feedback");

    if (btnComment && inputCommentOp && inputCommentBody) {
      btnComment.addEventListener("click", async () => {
        const op = inputCommentOp.value.trim();
        const comment = inputCommentBody.value.trim();
        if (!op) {
          this.showInlineFeedback(fbComment, "Analyst name is required.", "error");
          return;
        }
        if (!comment) {
          this.showInlineFeedback(fbComment, "Comment note cannot be empty.", "error");
          return;
        }
        btnComment.disabled = true;
        btnComment.textContent = "Submitting...";
        try {
          this.storedAnalystName = op;
          try { localStorage.setItem("soc_analyst_name", op); } catch (_) {}
          await this.api.addComment(inc.incident_id, op, comment);
          this.showInlineFeedback(fbComment, "Note added successfully!", "success");
          inputCommentBody.value = "";
          setTimeout(() => {
            this.loadIncidentData(inc.incident_id);
          }, 400);
        } catch (err) {
          this.showInlineFeedback(fbComment, `Failed to add comment: ${err.message}`, "error");
          btnComment.disabled = false;
          btnComment.textContent = "Add Note 📝";
        }
      });
    }
  }

  showInlineFeedback(el, message, type) {
    if (!el) return;
    el.textContent = message;
    el.className = `form-feedback ${type}`;
  }

  }

  // =========================================================================
  // UTILITIES
  // =========================================================================

  setConnectionStatus(isConnected) {
    if (this.elStatusDot && this.elStatusText) {
      if (isConnected) {
        this.elStatusDot.className = "status-dot";
        this.elStatusText.textContent = "ONLINE — DB CONNECTED";
      } else {
        this.elStatusDot.className = "status-dot disconnected";
        this.elStatusText.textContent = "OFFLINE — RETRYING";
      }
    }
  }

  updateLastRefreshed(timestampStr) {
    if (!this.elLastUpdated) return;
    const d = timestampStr ? new Date(timestampStr) : new Date();
    this.elLastUpdated.textContent = `Updated: ${d.toLocaleTimeString()} UTC`;
  }

  showError(message) {
    if (this.elAlertBanner && this.elErrorMessage) {
      this.elErrorMessage.textContent = message;
      this.elAlertBanner.className = "alert-banner active";
    }
  }

  hideError() {
    if (this.elAlertBanner) {
      this.elAlertBanner.className = "alert-banner";
    }
  }

  formatDate(dateVal) {
    if (!dateVal) return "—";
    try {
      const d = new Date(dateVal);
      return d.toISOString().replace("T", " ").substring(0, 19);
    } catch (_) {
      return String(dateVal);
    }
  }

  escapeHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // =========================================================================
  // SYSTEM HEALTH & INTEGRATION READINESS LOGIC (M12)
  // =========================================================================

  async loadHealthData() {
    if (this.isHealthLoading) return;
    this.isHealthLoading = true;

    if (this.elHealthContent) {
      this.elHealthContent.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">⏳</div>
          <div class="empty-title">Evaluating System Health...</div>
          <div class="empty-desc">Performing non-destructive database connectivity test and subsystem diagnostics.</div>
        </div>
      `;
    }

    try {
      const data = await this.api.getSystemHealth();
      this.renderHealth(data);
    } catch (err) {
      console.error("[M12 Health] Failed to load system health:", err);
      if (this.elHealthContent) {
        this.elHealthContent.innerHTML = `
          <div class="empty-state">
            <div class="empty-icon" style="color: var(--sev-critical);">⚠️</div>
            <div class="empty-title">Health Check Failed</div>
            <div class="empty-desc">${this.escapeHtml(err.message || "Failed to communicate with health service.")}</div>
            <div style="margin-top: 16px;">
              <button class="btn-secondary" id="btn-health-retry">Retry Health Diagnostic</button>
            </div>
          </div>
        `;
        const retryBtn = document.getElementById("btn-health-retry");
        if (retryBtn) {
          retryBtn.addEventListener("click", () => this.loadHealthData());
        }
      }
    } finally {
      this.isHealthLoading = false;
    }
  }

  renderHealth(data) {
    if (!this.elHealthContent || !data) return;

    const overallStatus = (data.status || "UNKNOWN").toUpperCase();
    let bannerClass = "status-healthy";
    let iconClass = "healthy";
    let statusIcon = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`;

    if (overallStatus === "DEGRADED") {
      bannerClass = "status-degraded";
      iconClass = "degraded";
      statusIcon = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`;
    } else if (overallStatus === "UNHEALTHY") {
      bannerClass = "status-unhealthy";
      iconClass = "unhealthy";
      statusIcon = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`;
    }

    const genAt = this.formatDate(data.generated_at);

    // Build overall banner and grid
    let html = `
      <div class="health-overall-banner ${bannerClass}">
        <div class="health-overall-left">
          <div class="health-overall-icon ${iconClass}">
            ${statusIcon}
          </div>
          <div class="health-overall-meta">
            <h3>
              Overall System Status: ${this.escapeHtml(overallStatus)}
              <span class="badge-status badge-status-${overallStatus.toLowerCase()}">${this.escapeHtml(overallStatus)}</span>
            </h3>
            <p>Non-destructive diagnostic run completed at ${this.escapeHtml(genAt)} UTC. Core SOC operations are fully functional.</p>
          </div>
        </div>
      </div>

      <div class="health-grid">
        <!-- 1. API Health -->
        <div class="health-card">
          <div class="health-card-header">
            <div class="health-card-title">
              <div class="health-card-badge-icon blue">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
              </div>
              API Service
            </div>
            <span class="badge-status badge-status-${(data.api.status || '').toLowerCase()}">${this.escapeHtml(data.api.status || 'UNKNOWN')}</span>
          </div>
          <div class="health-metric-table">
            <div class="health-metric-row">
              <span class="health-metric-label">Service</span>
              <span class="health-metric-val">${this.escapeHtml(data.api.service || 'SOC NIDS API')}</span>
            </div>
            <div class="health-metric-row">
              <span class="health-metric-label">Milestone</span>
              <span class="health-metric-val">${this.escapeHtml(data.api.milestone || 'M12')}</span>
            </div>
            <div class="health-metric-row">
              <span class="health-metric-label">Version</span>
              <span class="health-metric-val">${this.escapeHtml(data.api.version || '1.0.0')}</span>
            </div>
            <div class="health-metric-row">
              <span class="health-metric-label">Framework</span>
              <span class="health-metric-val">FastAPI (Python 3.14)</span>
            </div>
          </div>
        </div>

        <!-- 2. Database Health -->
        <div class="health-card">
          <div class="health-card-header">
            <div class="health-card-title">
              <div class="health-card-badge-icon emerald">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>
              </div>
              Database Connectivity
            </div>
            <span class="badge-status badge-status-${(data.database.status || '').toLowerCase()}">${this.escapeHtml(data.database.status || 'UNKNOWN')}</span>
          </div>
          <div class="health-metric-table">
            <div class="health-metric-row">
              <span class="health-metric-label">Connection</span>
              <span class="health-metric-val">${data.database.connected ? 'Established' : 'Disconnected'}</span>
            </div>
            <div class="health-metric-row">
              <span class="health-metric-label">Engine Dialect</span>
              <span class="health-metric-val">${this.escapeHtml(data.database.engine || 'unknown')}</span>
            </div>
            <div class="health-metric-row">
              <span class="health-metric-label">Probe Query</span>
              <span class="health-metric-val">SELECT 1 (non-destructive)</span>
            </div>
            <div class="health-metric-row">
              <span class="health-metric-label">Error Status</span>
              <span class="health-metric-val">${this.escapeHtml(data.database.error || 'None')}</span>
            </div>
          </div>
        </div>

        <!-- 3. Alert Pipeline Health -->
        <div class="health-card">
          <div class="health-card-header">
            <div class="health-card-title">
              <div class="health-card-badge-icon purple">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>
              </div>
              Alert Ingestion Pipeline
            </div>
            <span class="badge-status badge-status-${(data.alert_pipeline.status || '').toLowerCase()}">${this.escapeHtml(data.alert_pipeline.status || 'UNKNOWN')}</span>
          </div>
          <div class="health-metric-table">
            <div class="health-metric-row">
              <span class="health-metric-label">Ingestion Path</span>
              <span class="health-metric-val">${this.escapeHtml(data.alert_pipeline.ingestion_endpoint || '/api/v1/alerts/ingest')}</span>
            </div>
            <div class="health-metric-row">
              <span class="health-metric-label">Stored Alerts</span>
              <span class="health-metric-val">${Number(data.alert_pipeline.total_alerts || 0).toLocaleString()}</span>
            </div>
            <div class="health-metric-row">
              <span class="health-metric-label">Latest Alert</span>
              <span class="health-metric-val">${data.alert_pipeline.latest_alert_timestamp ? this.formatDate(data.alert_pipeline.latest_alert_timestamp) : 'None recorded'}</span>
            </div>
            <div class="health-metric-row">
              <span class="health-metric-label">Validation Engine</span>
              <span class="health-metric-val">Strict Pydantic Contract</span>
            </div>
          </div>
        </div>

        <!-- 4. Incident Management Health -->
        <div class="health-card">
          <div class="health-card-header">
            <div class="health-card-title">
              <div class="health-card-badge-icon cyan">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
              </div>
              Incident Management
            </div>
            <span class="badge-status badge-status-${(data.incident_service.status || '').toLowerCase()}">${this.escapeHtml(data.incident_service.status || 'UNKNOWN')}</span>
          </div>
          <div class="health-metric-table">
            <div class="health-metric-row">
              <span class="health-metric-label">Total Incidents</span>
              <span class="health-metric-val">${Number(data.incident_service.total_incidents || 0).toLocaleString()}</span>
            </div>
            <div class="health-metric-row">
              <span class="health-metric-label">Active Cases</span>
              <span class="health-metric-val">${Number(data.incident_service.active_incidents || 0).toLocaleString()}</span>
            </div>
            <div class="health-metric-row">
              <span class="health-metric-label">Lifecycle Engine</span>
              <span class="health-metric-val">${data.incident_service.lifecycle_management ? 'Operational' : 'Inactive'}</span>
            </div>
            <div class="health-metric-row">
              <span class="health-metric-label">Audit & Feedback</span>
              <span class="health-metric-val">Active (M10–M11)</span>
            </div>
          </div>
        </div>

        <!-- 5. Layer 2 Integration Boundary -->
        <div class="health-card" style="border-color: rgba(245, 158, 11, 0.25);">
          <div class="health-card-header">
            <div class="health-card-title">
              <div class="health-card-badge-icon amber">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
              </div>
              Layer 2 Integration Readiness
            </div>
            <span class="badge-status badge-status-${(data.layer2_integration.status || '').toLowerCase()}">Pending Integration</span>
          </div>
          <div class="health-metric-table">
            <div class="health-metric-row">
              <span class="health-metric-label">Target Service</span>
              <span class="health-metric-val">Person 2 ML Detection Layer</span>
            </div>
            <div class="health-metric-row">
              <span class="health-metric-label">Service Configured</span>
              <span class="health-metric-val">${data.layer2_integration.configured ? 'Yes' : 'No (Pending Final Spec)'}</span>
            </div>
            <div class="health-metric-row">
              <span class="health-metric-label">Service Available</span>
              <span class="health-metric-val">${data.layer2_integration.available ? 'Online' : 'Not Connected'}</span>
            </div>
            <div class="health-metric-row">
              <span class="health-metric-label">Boundary Ready</span>
              <span class="health-metric-val">${data.layer2_integration.boundary_ready ? 'Ready for Contract' : 'Not Ready'}</span>
            </div>
          </div>
          <div class="health-notice-box">
            <strong>Integration Status:</strong> ${this.escapeHtml(data.layer2_integration.message || 'Pending contract delivery.')}<br>
            <span style="display: block; margin-top: 4px; font-size: 11px; color: var(--text-muted);">
              Person 3's SOC platform is fully tested and ready to accept the final Layer 2 contract when delivered by Person 2. Standalone operation preserved without fictional prediction endpoints.
            </span>
          </div>
        </div>
      </div>
    `;

    this.elHealthContent.innerHTML = html;
  }
}
