# Varion — Network Intrusion Console
**Microsoft Hackathon Project** | Active Branch: `AtharvaPurohit`

Varion is a high-fidelity Security Operations Center (SOC) web application built for real-time network intrusion monitoring, machine learning alert triage, automated incident response, and classifier diagnostics.

---

## 🚀 Key Features & Views

### 1. Alert Feed (Dashboard)
- **Real-Time SOC Metrics**: 4 key indicator cards (Alerts today: `247`, Precision: `91.4%`, Recall: `87.9%`, False Positive Rate: `2.8%`).
- **Interactive Intrusion Table**: Live table with severity pills (High, Medium, Low), source/destination IP routing, attack classification, confidence progress bars, timestamps, and status tags (`New`, `Reviewing`, `Dismissed`, `Escalated`).
- **Live Search & Filter**: Filter by severity, status, or search IP and attack type dynamically.
- **Export to CSV**: Instant one-click CSV export of all alerts.
- **Simulate Alert**: Inject live simulated intrusions into the feed with updated counters.

### 2. Alert Detail View
- **Alert Telemetry Header**: Inspect deep alert metadata (`Alert #A-20482`, `Port scan · 192.168.1.44 → 10.0.0.12`).
- **Source & Port Diagnostics**: Source IP, destination IP, protocols/ports (`TCP / 22, 80, 443, 3389 sequential`), predicted type, and confidence score.
- **Top Contributing Features**: Dynamic progress bars representing feature importance (Unique ports touched, Connection rate, Packet size variance).
- **Interactive Action Buttons**:
  - `Escalate`: Transitions directly to Incident Report prefilled with alert telemetry.
  - `Mark false positive`: Updates alert status to Dismissed with audit logging.
  - `Add note`: Opens a modal dialog to append analyst notes to the live timeline.
  - `View past activity`: Slide-over modal showing historical IP network telemetry.

### 3. Create Incident Report View
- **Form Controls**: Incident title, linked alert badge, priority dropdown (`Critical`, `High`, `Medium`, `Low`), assignee dropdown (e.g. `Tier 2 — network team`), and analyst notes textarea.
- **Advisory Banner**: `⚠️ Submitting notifies the network team but does not block traffic automatically.`
- **Actions**: `Save as draft` and `Submit report` (generates incident ticket `#INC-XXXXX` and updates alert status).

### 4. Model Health & Diagnostics
- **3 Diagnostic Cards**: `AUC (30-day): 0.96`, `Drift score: Moderate`, `Retrain due: 5 days`.
- **Interactive Precision vs. Recall SVG Chart**: 6-week trend graph (`W1` through `W6`) with hover tooltips displaying exact percentages.
- **Distribution Breakdown**: Alerts by attack type (`Port scan: 62%`, `Brute force: 21%`, `DoS: 11%`, `Other: 6%`).
- **Run Drift Diagnostic**: Interactive Kolmogorov-Smirnov test simulation with toast results.

### 5. Alert Sensitivity Settings
- **Cutoff Slider**: Interactive slider (1% – 99%, default `71%`).
- **Real-Time Mathematical Estimates**: Dynamically recalculates `Est. daily alerts` and `Est. missed attacks` based on the classifier threshold trade-off curve.
- **Notification Toggles**: Page on-call, Group similar alerts by source IP, Email daily summary.
- **Save Settings**: Persists configurations with toast confirmation.

### 6. AI SOC Copilot (`✨ Chat`)
- Interactive slide-over assistant drawer accessible via the top-bar `✨ Chat` button.
- Quick prompt chips (`Analyze #A-20482`, `Mitigate 192.168.1.44`, `Check Model Health`).
- Instant contextual AI responses including suggested `iptables` and Azure NSG isolation rules.

---

## 🛠️ How to Run Locally

### Option 1: Direct Browser Launch
Open [index.html](file:///c:/Users/Atharva%20Purohit/.gemini/antigravity-ide/scratch/Varion_Microsoft_Hackathon/index.html) directly in any modern web browser (Edge, Chrome, Firefox).

### Option 2: Local Web Server
```bash
# Using Python
python -m http.server 4173

# Or using Node / npm
npm start
```
Then navigate to:
```
http://localhost:4173
```