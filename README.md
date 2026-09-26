# Varion — Network Intrusion Detection Console (SOC)
**Microsoft Hackathon Project** | Active Branch: `AtharvaPurohit`

Varion is an enterprise Security Operations Center (SOC) web application built with **React, Vite, TypeScript, Tailwind CSS, and React Router**. Security analysts use Varion to triage machine learning-classified network intrusion alerts and take coordinated response actions.

> [!IMPORTANT]
> **Strict Operational Constraint:** The system **NEVER auto-blocks traffic** — all actions require explicit human analyst review and authorization.

---

## 🛠️ Tech Stack & Architecture

- **Core**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS (Enterprise SaaS aesthetic inspired by Microsoft Fluent Design / Azure Portal / Defender)
- **Routing**: React Router DOM (Declarative multi-page routing with session protection)
- **Visualizations**: Recharts (Model health precision vs. recall trend lines & attack distributions)
- **Icons**: Lucide React
- **Theme**: Full Dark Mode & Light Mode support with manual toggle and system preference detection

---

## 🚀 Pages & Features Built

### 1. Authentication & Security Flow
- **Login Page (`/login`)**:
  - Email & password with client-side validation
  - "Remember me" checkbox
  - "Forgot password?" link to self-service recovery
  - Styled Microsoft Entra ID (SSO) button placeholder
  - Generic authentication error messages to prevent user enumeration
  - Account lockout protection after 5 consecutive failed attempts with a live countdown timer
  - One-click demo credential chips for **Analyst**, **Team Lead**, and **Admin**
- **Two-Factor Authentication (`/login/2fa`)**:
  - 6-digit authenticator code entry with auto-advancing fields
  - "Resend code" with cooldown timer (mock-accepts any 6 digits for prototype evaluation)
- **Forgot Password Page (`/forgot-password`)**:
  - Email input & delivery confirmation message
- **Reset Password Page (`/reset-password`)**:
  - Real-time password strength meter (Weak / Medium / Strong)
  - Security policy validation (min 8 chars, numbers, symbols, matching passwords)
- **Request Access Page (`/request-access`)**:
  - Enterprise role provisioning form routed to administrators
- **Session Management & Idle Expiration**:
  - Role-based capabilities (Analyst, Team Lead, Admin)
  - 2-minute idle detection timer that triggers a "Your session has expired" modal

### 2. Main Alert Feed Dashboard (`/`)
- **Top KPI Cards**: Alerts today (`247`), Precision (`91.4%`), Recall (`87.9%`), False positive rate (`2.8%`).
- **Interactive Intrusion Table**: Sortable and filterable by severity, status, attack type, or IP search.
- **Loading State**: Simulated loading skeletons on initial load and manual refresh.
- **Export**: One-click CSV export of the alert queue.
- **Row Navigation**: Clicking any alert navigates to its full detail page.

### 3. Alert Detail Page (`/alerts/:id`)
- Deep metadata inspection: Source/destination IPs, protocol/ports (`TCP / 22, 80, 443, 3389 sequential`), predicted type, and confidence score.
- **Top Contributing Features**: Horizontal bar indicators (*Unique ports touched: 90%*, *Connection rate: 80%*, *Packet size variance: 52%*).
- **Analyst Actions**:
  - `Escalate`: Pre-fills and transitions to the Incident Report form.
  - `Mark false positive`: Updates status to Dismissed and logs to audit history.
  - `Add note`: Modal dialog to append observations to the immutable audit log.
  - `View past activity for this IP`: Historical timeline modal of host anomalies.
- **Human Oversight**: Strict adherence to no auto-block actions.

### 4. Incident Report Page (`/incident-report`)
- Pre-filled from linked alerts with incident title, priority dropdown (`Critical`, `High`, `Medium`, `Low`), assignee dropdown (`Tier 2 — network team`), and analyst notes.
- Advisory banner: `⚠️ Submitting notifies the network team but does not block traffic automatically.`
- `Save as draft` and `Submit report` (creates ticket ID `#INC-XXXXX` and updates alert status to *Escalated*).

### 5. Model Health & Diagnostics (`/model-health`)
- **KPI Metrics**: AUC 30-day (`0.96`), Drift score (`Moderate`), Retrain due (`5 days`).
- **Recharts Line Chart**: Precision vs. Recall trend across 6 weeks (`W1` through `W6`) with custom interactive tooltips.
- **Distribution Breakdown**: Horizontal bar breakdown of alerts by attack type this week (*Port scan: 62%*, *Brute force: 21%*, *DoS: 11%*, *Other: 6%*).
- **Drift Diagnostic**: Simulated Kolmogorov-Smirnov test runner.

### 6. Alert Sensitivity Settings (`/settings`)
- **Interactive Cutoff Slider**: Range `50%` to `95%` (default `71%`).
- **Real-Time Trade-off Modeling**: Moving the slider live-recalculates `Est. daily alerts` and `Est. missed attacks` to visualize the classifier trade-off curve.
- **Notification Toggles**: Page on-call for high severity, group similar alerts by source IP, email daily summary to team lead.
- **Save Settings**: Persists thresholds with notification feedback.

### 7. User Management (`/users` — Admin Role Only)
- Visible in sidebar exclusively when signed in as **Admin**.
- Review and process pending access requests with **Approve** and **Reject** controls.
- Active SOC team roster and analyst invitation modal.

---

## 💻 Running the App Locally

```bash
# 1. Install dependencies
npm install

# 2. Run Vite dev server
npm run dev

# 3. Build production bundle
npm run build
```

Open **`http://localhost:3000`** in your browser to interact with the application.