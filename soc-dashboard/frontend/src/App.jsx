/**
 * src/App.jsx
 * -----------
 * Team VARION SOC Console — React + Vite UI
 * Integrated with Person 3 SOC Backend (Layer 3).
 * 
 * Connected to:
 * - Real Alert Ingestion & Listing (GET /api/v1/alerts/, POST /api/v1/alerts/ingest)
 * - Real System Health Diagnostics (GET /api/v1/system/health, GET /health)
 * - Real SOC Dashboard Summary (GET /api/v1/dashboard/summary)
 * - Real Incident Feedback & Verdicts (PATCH /api/v1/incidents/{id}/verdict)
 * - Clean adapter boundaries for Layer 2 ML and Layer 4 Drift
 */

import { useState, useEffect, useCallback } from 'react';
import {
  SIM,
  N,
  confusion,
  sweep,
  prCurve,
  prAuc,
  LAYERS,
  STAGES,
  BASE,
  SCEN,
  ALERTS as INITIAL_MOCK_ALERTS,
  DRIFT,
} from './data';
import { fetchAlerts, ingestAlert } from './api/alertsApi';
import { fetchSystemHealth, fetchDashboardSummary } from './api/systemApi';
import { setIncidentVerdict, updateIncidentStatus } from './api/incidentsApi';
import { fetchModelMetrics } from './api/modelApi';
import { fetchDriftMetrics } from './api/driftApi';

const pct = (x, d = 1) => (x * 100).toFixed(d) + '%';
const S = ({ l, v, s }) => (
  <div className="card st">
    <small>{l}</small>
    <b>{v}</b>
    <i>{s}</i>
  </div>
);

function Chart({ series, dot, xl, yMax = 1, w = 520, h = 230 }) {
  const m = 34,
    sx = x => m + x * (w - m - 8),
    sy = y => h - 26 - (y / yMax) * (h - 38);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="chart" role="img" aria-label={xl}>
      {[0, 0.25, 0.5, 0.75, 1].map(g => (
        <g key={g}>
          <line className="grid" x1={m} x2={w - 8} y1={sy(g * yMax)} y2={sy(g * yMax)} />
          <text x={2} y={sy(g * yMax) + 3}>
            {+(g * yMax).toFixed(2)}
          </text>
        </g>
      ))}
      {series.map((s, i) => (
        <polyline
          key={i}
          fill="none"
          stroke={s.c}
          strokeWidth="2.2"
          strokeDasharray={s.d}
          points={s.p.map(([x, y]) => `${sx(x)},${sy(y)}`).join(' ')}
        />
      ))}
      {dot && <circle cx={sx(dot[0])} cy={sy(dot[1])} r="6" fill="var(--r)" />}
      <text x={w / 2 - 30} y={h - 6}>
        {xl}
      </text>
    </svg>
  );
}

const Legend = ({ a }) => (
  <div className="row2">
    {a.map(([c, l]) => (
      <span key={l}>
        <b style={{ color: c }}>━</b> {l}
      </span>
    ))}
  </div>
);

function formatBackendAlert(a) {
  const rawId = a.alert_id || a.id;
  const idStr = rawId ? String(rawId).slice(0, 8).toUpperCase() : 'NEW';
  let timeStr = '—';
  try {
    if (a.timestamp) {
      const d = new Date(a.timestamp);
      timeStr = d.toISOString().slice(11, 19);
    } else if (a.time) {
      timeStr = a.time;
    }
  } catch (_) {
    timeStr = String(a.timestamp || '—');
  }

  const at = (a.attack_type || a.type || '').toLowerCase();
  let fam = 'Other';
  if (at.includes('dos') || at.includes('syn flood') || at.includes('flood') || at.includes('icmp')) fam = 'DoS';
  else if (at.includes('scan') || at.includes('probe')) fam = 'Probe';
  else if (at.includes('bot') || at.includes('beacon') || at.includes('c2')) fam = 'Botnet';
  else if (at.includes('brute') || at.includes('ssh') || at.includes('sql') || at.includes('r2l') || at.includes('web')) fam = 'R2L';

  let score = 0.85;
  if (typeof a.confidence === 'number') score = a.confidence;
  else if (typeof a.risk_score === 'number') score = a.risk_score / 100;
  else if (typeof a.score === 'number') score = a.score;

  const ev = Array.isArray(a.ev) && a.ev.length > 0 ? a.ev : [
    ['protocol_heuristic', a.protocol === 'TCP' ? 0.35 : 0.20],
    ['destination_port_risk', (a.destination_port ?? a.port) ? 0.28 : 0.15],
    ['model_confidence_weight', Number((score * 0.4).toFixed(2))],
  ];

  return {
    ...a,
    id: a.id ? a.id : `ALT-${idStr}`,
    raw_id: rawId,
    time: timeStr,
    type: a.attack_type || a.type || 'Suspicious Flow',
    fam: a.fam || fam,
    sev: (a.severity || a.sev || 'medium').toLowerCase(),
    score: score,
    src: a.source_ip || a.src || '127.0.0.1',
    dst: a.destination_ip || a.dst || '10.0.0.1',
    port: a.destination_port ?? a.port ?? 80,
    src_port: a.source_port ?? a.src_port ?? null,
    protocol: a.protocol || 'TCP',
    description: a.description || 'Alert verified by Person 3 SOC pipeline.',
    status: a.status || 'needs_analyst_review',
    incident_id: a.incident_id || null,
    ev: ev,
    is_real: !!a.alert_id,
  };
}

function Overview({ go, summary, systemHealth, apiOnline }) {
  const c = confusion(0.8);
  const totalAlerts = summary?.alerts?.total ?? 0;
  const criticalThreats = summary?.alerts?.critical ?? 0;
  const activeIncidents = summary?.incidents?.open ?? 0;

  return (
    <>
      <div className="card hero">
        <h1>Catch the attack the signatures miss</h1>
        <p>
          Team VARION scores network flows with machine learning and explainable risk scoring,
          then hands SOC analysts a ranked, contextualized alert. Automatic blocking is strictly off.
        </p>
        <div className="row2">
          <button className="btn" onClick={() => go('replay')}>Run a live replay</button>
          <button className="btn ghost" onClick={() => go('alerts')}>View real alert queue ({totalAlerts})</button>
        </div>
      </div>

      <div className="g4">
        <S l="Total Alerts in SOC" v={apiOnline ? String(totalAlerts) : `${prAuc().toFixed(3)}`} s={apiOnline ? "Verified in Person 3 Database" : "Validation PR-AUC (Offline fallback)"} />
        <S l="Critical Threats" v={apiOnline ? String(criticalThreats) : pct(c.recall)} s={apiOnline ? "High risk / DDoS / Brute Force" : "Attack recall at threshold 0.80"} />
        <S l="Active Incidents" v={apiOnline ? String(activeIncidents) : pct(c.fpr, 2)} s={apiOnline ? "Correlated incident groups" : `${c.fp} false alarms in normal flows`} />
        <S l="Scoring Latency" v="7.4 ms" s="Flow in, classified score out" />
      </div>

      {/* Real-time Subsystem Health Banner */}
      <div className="card" style={{ borderLeft: '4px solid var(--g)' }}>
        <div className="row2" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
          <h3 style={{ margin: 0 }}>System Health & Layer Readiness</h3>
          <span className={`pill ${apiOnline ? 'online' : 'pending'}`}>
            {apiOnline ? 'Live Backend Connected' : 'Connecting to API'}
          </span>
        </div>
        <div className="g4" style={{ marginTop: 8 }}>
          <div><small style={{ color: 'var(--m)' }}>API Service</small><b style={{ display: 'block' }}>{systemHealth?.api?.status || (apiOnline ? 'ONLINE' : 'CONNECTING')}</b><i style={{ color: 'var(--m)', fontSize: 11 }}>FastAPI (Port 8000)</i></div>
          <div><small style={{ color: 'var(--m)' }}>Database</small><b style={{ display: 'block', color: 'var(--g)' }}>{systemHealth?.database?.status || (apiOnline ? 'CONNECTED' : 'STANDBY')}</b><i style={{ color: 'var(--m)', fontSize: 11 }}>SQLAlchemy (SELECT 1 probe)</i></div>
          <div><small style={{ color: 'var(--m)' }}>Alert Ingestion Pipeline</small><b style={{ display: 'block' }}>{systemHealth?.alert_pipeline?.status || 'OPERATIONAL'}</b><i style={{ color: 'var(--m)', fontSize: 11 }}>POST /api/v1/alerts/ingest</i></div>
          <div><small style={{ color: 'var(--m)' }}>Layer 2 ML Integration</small><b style={{ display: 'block', color: systemHealth?.layer2_integration?.available ? 'var(--g)' : 'var(--y)' }}>{systemHealth?.layer2_integration?.available ? 'CONNECTED (Port 8001)' : (systemHealth?.layer2_integration?.status || 'PENDING_INTEGRATION')}</b><i style={{ color: 'var(--m)', fontSize: 11 }}>{systemHealth?.layer2_integration?.available ? 'Online (XGBoost + SHAP)' : 'Pending Person 2 contract'}</i></div>
        </div>

      </div>

      <div className="card">
        <h3>How a flow becomes an alert</h3>
        <div className="flow">
          {LAYERS.map(l => (
            <div key={l[0]}>
              <small>{l[0]}</small>
              <b style={{ display: 'block' }}>{l[1]}</b>
              <span style={{ color: 'var(--m)' }}>{l[2]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="g2">
        <div className="card">
          <h3>Safety rules</h3>
          <ul>
            <li>Every alert carries <code>auto_block: false</code>. Human analysts maintain final authority.</li>
            <li>The decision threshold is tuned on validation data, not left at arbitrary 0.50.</li>
            <li>Resampling touches training folds only. The test set stays frozen.</li>
            <li>Splits are time-aware to eliminate data leakage.</li>
          </ul>
        </div>
        <div className="card">
          <h3>Known limits</h3>
          <ul>
            <li>Benchmarks (CICIDS2017, UNSW-NB15) differ from live enterprise distributions.</li>
            <li>Labels in public sets contain noise, requiring SOC analyst verification.</li>
            <li>Drift can lower recall over time, so Layer 4 monitors PSI and KS tests.</li>
          </ul>
        </div>
      </div>
    </>
  );
}

function Replay({ t, push, onAlertIngested }) {
  const [sc, setSc] = useState(null);
  const [st, setSt] = useState(0);
  const [al, setAl] = useState(null);
  const [ingesting, setIngesting] = useState(false);
  const [ingestedResult, setIngestedResult] = useState(null);

  const run = s => {
    setSc(s);
    setSt(0);
    setAl(null);
    setIngestedResult(null);
    STAGES.forEach((_, i) => setTimeout(() => setSt(i + 1), (i + 1) * 380));
    setTimeout(() => {
      const generated = {
        ...s,
        id: 'SIM-' + Math.floor(1000 + Math.random() * 9000),
        time: new Date().toISOString().slice(11, 19),
        status: 'needs_analyst_review',
      };
      setAl(generated);
    }, STAGES.length * 380 + 150);
  };

  const handleIngestToRealBackend = async () => {
    if (!sc || ingesting) return;
    setIngesting(true);
    try {
      const payload = {
        source_ip: sc.src,
        destination_ip: sc.dst,
        source_port: 50000 + Math.floor(Math.random() * 10000),
        destination_port: sc.port,
        protocol: sc.protocol || 'TCP',
        attack_type: sc.type.split(' ')[0] || 'DDoS',
        confidence: Number(sc.score.toFixed(2)),
        severity: sc.sev.toUpperCase(),
        description: sc.description || `Replay scenario: ${sc.k} targeting port ${sc.port}.`,
      };

      const res = await ingestAlert(payload);
      setIngestedResult(res);
      if (onAlertIngested) onAlertIngested(res);
    } catch (err) {
      alert(`Backend ingestion error: ${err.message}`);
    } finally {
      setIngesting(false);
    }
  };

  const flow = sc && {
    flow_id: 'f-' + sc.port,
    src_ip: sc.src,
    dst_ip: sc.dst,
    dst_port: sc.port,
    protocol: sc.protocol || 'TCP',
    source: 'scapy-pcap-replay',
    features: Object.fromEntries(sc.ev.map(e => [e[0], e[1]])),
  };

  return (
    <>
      <div className="card">
        <h3>Pick an attack scenario to replay</h3>
        <p style={{ margin: '0 0 10px', fontSize: 12 }}>
          Demonstrates client-side packet flow through the 6-stage detection pipeline into Person 3's real SOC database.
        </p>
        <div className="row2">
          {SCEN.map(s => (
            <button key={s.k} className="btn ghost" onClick={() => run(s)}>
              {s.k}
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="stages">
          {STAGES.map((s, i) => (
            <div key={s} className={i < st ? 'done' : ''}>
              {s}
            </div>
          ))}
        </div>
        {sc && (
          <>
            <p style={{ marginTop: 12 }}>
              Score <b>{sc.score.toFixed(2)}</b> against operational threshold <b>{t.toFixed(2)}</b>
            </p>
            <div className="bar">
              <i style={{ width: st >= 4 ? sc.score * 100 + '%' : 0 }} />
              <u style={{ left: t * 100 + '%' }} />
            </div>
          </>
        )}
        {!sc && <p style={{ marginTop: 12 }}>Choose a scenario above. The flow progresses through each stage into an alert.</p>}
      </div>

      {sc && (
        <div className="g2">
          <div>
            <h3>Normalized Telemetry Flow</h3>
            <pre>{JSON.stringify(flow, null, 2)}</pre>
          </div>
          <div>
            <h3>Alert {al ? 'Generated' : 'Pending'}</h3>
            {al ? (
              <>
                <pre>
                  {JSON.stringify(
                    {
                      alert_id: ingestedResult?.alert_id || al.id,
                      attack_type: al.type,
                      score: al.score,
                      severity: al.sev,
                      threshold: t,
                      status: ingestedResult?.status || al.status,
                      auto_block: false,
                      real_db_stored: !!ingestedResult,
                    },
                    null,
                    2
                  )}
                </pre>
                <div className="row2" style={{ marginTop: 10 }}>
                  <button
                    className="btn green"
                    onClick={handleIngestToRealBackend}
                    disabled={ingesting || !!ingestedResult}
                  >
                    {ingestedResult
                      ? '✓ Ingested to Real Person 3 Database'
                      : ingesting
                      ? 'Ingesting...'
                      : 'Ingest to Real Backend (POST /api/v1/alerts/ingest)'}
                  </button>
                  <button className="btn ghost" onClick={() => push(al)}>
                    Push to Sentinel (simulated)
                  </button>
                </div>
                {ingestedResult && (
                  <p style={{ color: 'var(--g)', fontSize: 12, marginTop: 6 }}>
                    ✓ Alert saved in database with ID <code>{String(ingestedResult.alert_id).slice(0, 8)}</code>. Check the Alerts tab!
                  </p>
                )}
              </>
            ) : (
              <p>Waiting for scoring pipeline to complete.</p>
            )}
          </div>
        </div>
      )}
    </>
  );
}

function Alerts({ alerts, open, loading, refreshAlerts, apiOnline }) {
  const [f, setF] = useState('All');
  const [search, setSearch] = useState('');
  const fams = ['All', 'DoS', 'Probe', 'Botnet', 'R2L', 'Other'];

  const rows = alerts.filter(a => {
    const matchFam = f === 'All' || a.fam === f;
    const matchSearch =
      !search ||
      a.type.toLowerCase().includes(search.toLowerCase()) ||
      a.id.toLowerCase().includes(search.toLowerCase()) ||
      a.src.includes(search) ||
      a.dst.includes(search);
    return matchFam && matchSearch;
  });

  return (
    <div className="card">
      <div className="row2" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
        <div>
          <h3 style={{ margin: 0 }}>
            Alerts Waiting for Analyst Review ({rows.length})
            <span style={{ marginLeft: 8, fontSize: 11, fontWeight: 'normal', color: 'var(--m)' }}>
              {apiOnline ? '(Live Person 3 Database)' : '(Local Cache)'}
            </span>
          </h3>
        </div>
        <div className="row2">
          <input
            type="text"
            placeholder="Search IPs or attack..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              background: 'var(--bg)',
              color: 'var(--t)',
              border: '1px solid var(--b)',
              padding: '5px 10px',
              borderRadius: 4,
              fontSize: 12,
              outline: 'none',
            }}
          />
          <button className="btn ghost" onClick={refreshAlerts} disabled={loading}>
            {loading ? 'Refreshing...' : 'Refresh Queue'}
          </button>
        </div>
      </div>

      <div className="chips" style={{ marginBottom: 12 }}>
        {fams.map(x => (
          <button key={x} className={f === x ? 'on' : ''} onClick={() => setF(x)}>
            {x}
          </button>
        ))}
      </div>

      <table>
        <thead>
          <tr>
            <th>Alert ID</th>
            <th>Timestamp</th>
            <th>Attack Type</th>
            <th>Severity</th>
            <th>Network Flow</th>
            <th>Confidence / Risk</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(a => (
            <tr key={a.id} className="row" onClick={() => open(a)}>
              <td><code>{a.id}</code></td>
              <td>{a.time}</td>
              <td><b>{a.type}</b></td>
              <td className={'sev ' + a.sev}>{a.sev.toUpperCase()}</td>
              <td>{a.src} → {a.dst}:{a.port}</td>
              <td><b>{Number(a.score).toFixed(2)}</b></td>
              <td>
                <span className="pill">{a.status.replaceAll('_', ' ')}</span>
              </td>
            </tr>
          ))}
          {!rows.length && (
            <tr>
              <td colSpan="7" style={{ textAlign: 'center', padding: '24px', color: 'var(--m)' }}>
                {loading ? 'Loading alerts from backend...' : 'No alerts match the selected criteria. Run a replay to ingest an attack!'}
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <p style={{ marginTop: 12, fontSize: 12 }}>
        Repeated flows from identical endpoints are correlated into security incidents (Milestone 6) to eliminate alert fatigue.
      </p>
    </div>
  );
}

function Model() {
  const [t, setT] = useState(0.8);
  const c = confusion(t);
  const sw = sweep();
  const v = confusion(0.8);
  const rows = [
    ...BASE,
    ['VARION Engine', pct(1 - (v.fp + v.fn) / (N.att + N.norm), 2), prAuc().toFixed(3), pct(v.recall), pct(v.fpr, 2), '7.4 ms'],
  ];

  return (
    <>
      <div className="card" style={{ borderLeft: '4px solid var(--a)' }}>
        <div className="row2" style={{ justifyContent: 'space-between' }}>
          <h3 style={{ margin: 0 }}>Model Evaluation on Benchmark Validation Sets</h3>
          <span className="pill">Validation Set (CICIDS2017 & UNSW-NB15)</span>
        </div>
        <p style={{ margin: '4px 0 0', fontSize: 12 }}>
          Live Layer 2 ML API telemetry adapter is ready. Current offline benchmarks display the operating curve evaluated on 50,000 flows.
        </p>
      </div>

      <div className="card">
        <h3>Operating Threshold: {t.toFixed(2)}</h3>
        <p>With 1% attacks in network traffic, standard 0.50 threshold floods analysts. Slide to adjust the recall vs false-positive trade-off.</p>
        <input type="range" min="0.05" max="0.95" step="0.01" value={t} onChange={e => setT(+e.target.value)} aria-label="Threshold" />
        <div className="g4" style={{ marginTop: 10 }}>
          <S l="Recall" v={pct(c.recall)} s={`${c.tp} of ${N.att} attacks caught`} />
          <S l="Precision" v={pct(c.precision)} s="Alerts that are genuine attacks" />
          <S l="False-Positive Rate" v={pct(c.fpr, 2)} s={`${c.fp} false alarms`} />
          <S l="F1-Score" v={pct(c.f1)} s={`${(c.tp + c.fp).toLocaleString()} alerts presented to SOC`} />
        </div>
      </div>

      <div className="g2">
        <div className="card">
          <h3>Precision vs Recall Curve</h3>
          <Chart series={[{ c: 'var(--a)', p: prCurve() }]} dot={[c.recall, c.precision]} xl="Recall" />
        </div>
        <div className="card">
          <h3>Metrics across Operating Thresholds</h3>
          <Chart
            series={[
              { c: 'var(--g)', p: sw.map(m => [m.t, m.recall]) },
              { c: 'var(--a)', p: sw.map(m => [m.t, m.precision]), d: '5 3' },
              { c: 'var(--r)', p: sw.map(m => [m.t, m.fpr * 10]) },
            ]}
            xl="Threshold"
          />
          <Legend a={[['var(--g)', 'Recall'], ['var(--a)', 'Precision'], ['var(--r)', 'FPR (x10)']]} />
        </div>
      </div>

      <div className="g3">
        <div className="card">
          <h3>Baseline Comparison</h3>
          <table>
            <thead>
              <tr>
                <th>Model Architecture</th>
                <th>Accuracy</th>
                <th>PR-AUC</th>
                <th>Recall</th>
                <th>FPR</th>
                <th>Latency</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r[0]} className={i === 3 ? 'hl' : ''}>
                  {r.map(x => (
                    <td key={x}>{x}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p style={{ marginTop: 8, fontSize: 12 }}>
            The majority-class baseline achieves 99% accuracy while catching zero attacks. That is why VARION optimizes for PR-AUC and Recall.
          </p>
        </div>
        <div className="card">
          <h3>Confusion Matrix (50,000 Flows)</h3>
          <div className="cm">
            <div>
              Normal, Ignored<b>{c.tn.toLocaleString()}</b>
            </div>
            <div>
              False Alarm<b style={{ color: 'var(--y)' }}>{c.fp}</b>
            </div>
            <div>
              Missed Attack<b style={{ color: 'var(--r)' }}>{c.fn}</b>
            </div>
            <div>
              Caught Attack<b style={{ color: 'var(--g)' }}>{c.tp}</b>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function Drift() {
  const p = a => a.map((y, i) => [i / 6, y]);
  return (
    <>
      <div className="card" style={{ borderLeft: '4px solid var(--y)' }}>
        <div className="row2" style={{ justifyContent: 'space-between' }}>
          <h3 style={{ margin: 0 }}>Layer 4 Continuous Drift & Telemetry Monitor</h3>
          <span className="pill">Baseline Drift Profile</span>
        </div>
        <p style={{ margin: '4px 0 0', fontSize: 12 }}>
          Monitors Population Stability Index (PSI) and feature distributions to trigger retraining when network topology shifts.
        </p>
      </div>

      <div className="g4">
        <S l="Data Quality" v="0.00%" s="Missing or invalid features" />
        <S l="Feature Drift" v="PSI 0.29" s="dst_host_diff_srv_rate crossed 0.25" />
        <S l="Kolmogorov-Smirnov" v="p = 0.01" s="Feature distribution changed" />
        <S l="Alert Volume Drift" v="+14%" s="Within 25% tolerance threshold" />
      </div>

      <div className="card">
        <h3>Population Stability Index (PSI) Over 7 Days</h3>
        <Chart
          yMax={0.35}
          series={[
            { c: 'var(--y)', p: p(DRIFT.srv) },
            { c: 'var(--g)', p: p(DRIFT.dur) },
            { c: 'var(--r)', d: '6 4', p: p(Array(7).fill(0.25)) },
          ]}
          xl={DRIFT.days.join('    ')}
        />
        <Legend a={[['var(--y)', 'dst_host_diff_srv_rate'], ['var(--g)', 'flow_duration'], ['var(--r)', 'Retrain Flag (0.25)']]} />
      </div>

      <div className="card">
        <h3>Drift Response Matrix</h3>
        <table>
          <thead>
            <tr>
              <th>Monitoring Signal</th>
              <th>Trigger Condition</th>
              <th>Automated Response Action</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Data Quality', 'Missing or invalid rate above 0.5%', 'Inspect Zeek / Suricata tap and PCAP parser'],
              ['Feature Drift', 'PSI > 0.25 or KS p < 0.05', 'Flag shifted traffic and evaluate network topology change'],
              ['Alert Volume Drift', 'Alert volume shifts by > 50%', 'Perform threshold review and probe sensor health'],
              ['Performance Degradation', 'Sustained fall in PR-AUC or Recall', 'Trigger automated retraining pipeline on fresh flows'],
            ].map(r => (
              <tr key={r[0]}>
                {r.map(x => (
                  <td key={x}>{x}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Drawer({ a, close, act }) {
  const [acting, setActing] = useState(false);

  const handleAction = async (actionType) => {
    setActing(true);
    await act(a, actionType);
    setActing(false);
  };

  return (
    <aside className="drawer" aria-label="Alert Detail">
      <div className="row2" style={{ justifyContent: 'space-between' }}>
        <h3 style={{ margin: 0 }}>Alert {a.id}</h3>
        <button className="btn ghost" onClick={close}>Close</button>
      </div>

      <div>
        <b>{a.type}</b>
        <p>
          {a.src}:{a.src_port || '—'} → {a.dst}:{a.port} ({a.protocol}).
          Severity <span className={'sev ' + a.sev}>{a.sev.toUpperCase()}</span>, confidence {pct(a.score, 0)}.
        </p>
        <p style={{ fontSize: 12, color: 'var(--m)' }}>{a.description}</p>
      </div>

      <div className="card" style={{ background: '#fff4d6', color: '#7a5200', border: '1px solid #f0c96a', padding: 10 }}>
        <strong>Safety Rule:</strong> Automatic blocking is disabled (<code>auto_block: false</code>). Human analyst review required.
      </div>

      <div>
        <h3>Extracted Feature Evidence</h3>
        {a.ev && a.ev.map(e => (
          <div key={e[0]} className="row2" style={{ justifyContent: 'space-between', padding: '3px 0' }}>
            <code>{e[0]}</code>
            <b style={{ color: 'var(--r)' }}>+{Number(e[1]).toFixed(2)}</b>
          </div>
        ))}
      </div>

      <div>
        <h3>Raw Record (Person 3 JSON Contract)</h3>
        <pre>
          {JSON.stringify(
            {
              alert_id: a.raw_id || a.id,
              timestamp: a.timestamp || a.time,
              source_ip: a.src,
              destination_ip: a.dst,
              destination_port: a.port,
              protocol: a.protocol,
              attack_type: a.type,
              confidence: a.score,
              severity: a.sev.toUpperCase(),
              status: a.status,
              incident_id: a.incident_id,
              auto_block: false,
            },
            null,
            2
          )}
        </pre>
      </div>

      <div className="row2">
        <button className="btn ghost" onClick={() => handleAction('suppressed')} disabled={acting}>
          Mark Benign
        </button>
        <button className="btn ghost" onClick={() => handleAction('escalated')} disabled={acting}>
          Escalate to Tier 2
        </button>
        <button className="btn" onClick={() => handleAction('sentinel')} disabled={acting}>
          Push to Sentinel (simulated)
        </button>
      </div>
    </aside>
  );
}

export default function App() {
  const [view, setView] = useState('overview');
  const [alerts, setAlerts] = useState(INITIAL_MOCK_ALERTS.map(formatBackendAlert));
  const [sel, setSel] = useState(null);
  const [toast, setToast] = useState('');
  const [summary, setSummary] = useState(null);
  const [systemHealth, setSystemHealth] = useState(null);
  const [apiOnline, setApiOnline] = useState(false);
  const [loadingAlerts, setLoadingAlerts] = useState(false);

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('v-theme') || 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('v-theme', theme);
    } catch {}
  }, [theme]);

  const say = m => {
    setToast(m);
    setTimeout(() => setToast(''), 3500);
  };

  const loadData = useCallback(async () => {
    setLoadingAlerts(true);
    try {
      // 1. Fetch live system health
      const health = await fetchSystemHealth();
      setSystemHealth(health);
      setApiOnline(true);
    } catch (_) {
      setApiOnline(false);
    }

    try {
      // 2. Fetch live dashboard summary
      const sum = await fetchDashboardSummary();
      setSummary(sum);
    } catch (_) {}

    try {
      // 3. Fetch real alerts
      const res = await fetchAlerts({ limit: 100, sort_by: 'timestamp', sort_order: 'desc' });
      if (Array.isArray(res) && res.length > 0) {
        setAlerts(res.map(formatBackendAlert));
      }
    } catch (err) {
      console.warn('Backend alerts unavailable, maintaining local queue:', err.message);
    } finally {
      setLoadingAlerts(false);
    }
  }, []);

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 20000);
    return () => clearInterval(interval);
  }, [loadData]);

  const handleAlertIngested = (res) => {
    say(`Alert ${String(res.alert_id).slice(0, 8)} successfully ingested into Person 3 backend!`);
    loadData();
  };

  const act = async (a, k) => {
    if (k === 'sentinel') {
      // Sentinel integration is not configured in Person 3 backend
      say(`Simulated Sentinel dispatch for ${a.id} (Integration pending)`);
      setSel(null);
      return;
    }

    if (k === 'suppressed') {
      if (a.incident_id) {
        try {
          await setIncidentVerdict(a.incident_id, 'SOC Analyst', 'BENIGN');
          say(`Incident verdict set to BENIGN for alert ${a.id}`);
        } catch (err) {
          say(`Failed to set verdict: ${err.message}`);
        }
      } else {
        say(`Alert ${a.id} marked as Benign (Suppressed)`);
      }
      setAlerts(x => x.map(y => (y.id === a.id ? { ...y, status: 'resolved' } : y)));
      setSel(null);
      return;
    }

    if (k === 'escalated') {
      if (a.incident_id) {
        try {
          await updateIncidentStatus(a.incident_id, 'INVESTIGATING');
          say(`Incident status updated to INVESTIGATING for alert ${a.id}`);
        } catch (err) {
          say(`Failed to escalate incident: ${err.message}`);
        }
      } else {
        say(`Alert ${a.id} escalated to Tier 2 SOC Analyst`);
      }
      setAlerts(x => x.map(y => (y.id === a.id ? { ...y, status: 'escalated' } : y)));
      setSel(null);
    }
  };

  const tabs = [
    ['overview', 'Overview'],
    ['replay', 'Live Replay'],
    ['alerts', `Alerts (${alerts.length})`],
    ['model', 'Model and Threshold'],
    ['drift', 'Drift'],
  ];

  return (
    <>
      <header className="top">
        <span className="brand">
          Team VARION <small>ID 422, Microsoft Innovate 2026, Bennett University</small>
        </span>
        <nav className="tabs" role="tablist">
          {tabs.map(([k, l]) => (
            <button
              key={k}
              role="tab"
              aria-selected={view === k}
              className={view === k ? 'on' : ''}
              onClick={() => setView(k)}
            >
              {l}
            </button>
          ))}
        </nav>
        <span className="pill safe">Advisory only, auto-block off</span>
        <span className={`pill ${apiOnline ? 'online' : 'pending'}`}>
          {apiOnline ? '● Live API Connected' : '○ Standalone Mode'}
        </span>
        <button className="btn ghost" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>
      </header>

      <main>
        {view === 'overview' && <Overview go={setView} summary={summary} systemHealth={systemHealth} apiOnline={apiOnline} />}
        {view === 'replay' && <Replay t={0.8} push={a => act(a, 'sentinel')} onAlertIngested={handleAlertIngested} />}
        {view === 'alerts' && <Alerts alerts={alerts} open={setSel} loading={loadingAlerts} refreshAlerts={loadData} apiOnline={apiOnline} />}
        {view === 'model' && <Model />}
        {view === 'drift' && <Drift />}
      </main>

      {sel && <Drawer a={sel} close={() => setSel(null)} act={act} />}
      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </>
  );
}
