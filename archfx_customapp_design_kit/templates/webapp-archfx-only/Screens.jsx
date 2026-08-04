// Screens.jsx — ArchFX content views: KPI Sets, Process Insights, React.
const { useState } = React;

const LINES = [
  { line: "SMT Line 1", oee: 94, uph: "13,210", yield: "99.2%", down: "4m",  status: "running" },
  { line: "SMT Line 3", oee: 92, uph: "12,480", yield: "98.7%", down: "0m",  status: "running" },
  { line: "SMT Line 5", oee: 78, uph: "9,640",  yield: "97.1%", down: "22m", status: "slow" },
  { line: "SMT Line 7", oee: 70, uph: "8,120",  yield: "95.5%", down: "41m", status: "slow" },
  { line: "Backend A",  oee: 0,  uph: "0",       yield: "—",     down: "1h 12m", status: "down" },
  { line: "Test Cell 2", oee: 88, uph: "5,300",  yield: "99.6%", down: "8m",  status: "running" },
  { line: "Conformal 1", oee: 0,  uph: "0",       yield: "—",     down: "—",   status: "idle" },
];

function oeeColor(v) {
  if (v >= 85) return "var(--success)";
  if (v >= 70) return "var(--warning)";
  if (v > 0)   return "var(--error-500)";
  return "var(--neutral-300)";
}

function FilterBar() {
  const [line, setLine] = useState("All lines");
  const [open, setOpen] = useState(false);
  const options = ["All lines", "SMT (7)", "Backend (3)", "Test (2)"];
  return (
    <div className="kit-filterbar">
      <div className="kit-select" onClick={() => setOpen(!open)}>
        <Icon name="layer-group" className="kit-select__lead" />
        <span>{line}</span>
        <Icon name="chevron-down" className="kit-select__chev" />
        {open && (
          <div className="kit-select__menu" onClick={(e) => e.stopPropagation()}>
            {options.map((o) => (
              <div key={o} className={`kit-select__opt ${o === line ? "is-sel" : ""}`}
                   onClick={() => { setLine(o); setOpen(false); }}>
                {o}{o === line && <Icon name="check" />}
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="kit-chip"><Icon name="calendar-day" /> Today · Shift A</div>
      <div className="kit-chip kit-chip--ghost"><Icon name="filter" /> Filters</div>
      <div style={{ marginLeft: "auto" }} />
      <Btn variant="outline" size="sm" icon="arrows-rotate">Refresh</Btn>
      <Btn variant="primary" size="sm" icon="plus">New KPI set</Btn>
    </div>
  );
}

function KpiTabs() {
  const tabs = ["Overview", "Yield", "Downtime", "Alarms"];
  const [active, setActive] = useState("Overview");
  return (
    <div className="afx-tabs kit-tabs">
      {tabs.map((t) => (
        <button key={t} className={`afx-tab ${t === active ? "afx-tab--active" : ""}`} onClick={() => setActive(t)}>{t}</button>
      ))}
    </div>
  );
}

function KPISetsScreen() {
  return (
    <div className="kit-screen">
      <KpiTabs />
      <FilterBar />

      <div className="kit-metrics">
        <MetricCard title="Plant OEE" sub="vs 84% target" rows={[
          { value: "82.4%", label: "actual", color: "var(--warning)" },
          { value: "+1.8%", label: "WoW", color: "var(--success)" },
        ]} />
        <MetricCard title="Throughput" sub="units / hr" rows={[
          { value: "48,760", label: "UPH", color: "var(--brand-500)" },
          { value: "96%", label: "of plan", color: "var(--success)" },
        ]} />
        <MetricCard title="First-pass yield" rows={[
          { value: "98.1%", label: "FPY", color: "var(--success)" },
          { value: "1.9%", label: "scrap", color: "var(--neutral-300)" },
        ]} />
        <MetricCard title="Downtime" sub="this shift" rows={[
          { value: "2h 28m", label: "total", color: "var(--error-500)" },
          { value: "6", label: "events", color: "var(--neutral-300)" },
        ]} />
      </div>

      <div className="afx-card kit-tablecard">
        <div className="kit-tablecard__head">
          <h2 className="afx-h6">Lines &amp; cells</h2>
          <span className="kit-tablecard__count">{LINES.length} assets</span>
        </div>
        <table className="kit-table">
          <thead>
            <tr>
              <th>Asset</th><th>Status</th><th className="num">OEE</th><th className="num">UPH</th>
              <th className="num">Yield</th><th className="num">Downtime</th><th></th>
            </tr>
          </thead>
          <tbody>
            {LINES.map((r) => (
              <tr key={r.line}>
                <td className="kit-table__name">{r.line}</td>
                <td><StatusBadge status={r.status} /></td>
                <td className="num">
                  <div className="kit-oee">
                    <div className="kit-oee__track"><div className="kit-oee__fill" style={{ width: `${r.oee}%`, background: oeeColor(r.oee) }} /></div>
                    <span>{r.oee}%</span>
                  </div>
                </td>
                <td className="num mono">{r.uph}</td>
                <td className="num mono">{r.yield}</td>
                <td className="num mono">{r.down}</td>
                <td className="num"><button className="kit-rowbtn"><Icon name="ellipsis" /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ProcessInsightsScreen() {
  const insights = [
    { tone: "error",   icon: "circle-exclamation", t: "Solder paste volume drift on Line 7", d: "Stencil printer SPI flagged a 12% rise in volume variance over the last 4 hours.", tag: "Anomaly" },
    { tone: "warning", icon: "triangle-exclamation", t: "Reflow zone 4 trending high", d: "Peak temperature 6°C above recipe on Line 5. Predicted yield impact: −0.4%.", tag: "Trend" },
    { tone: "success", icon: "circle-check", t: "Placement accuracy recovered", d: "Line 3 mounter returned to nominal after nozzle change at 09:42.", tag: "Resolved" },
  ];
  return (
    <div className="kit-screen">
      <FilterBar />
      <div className="kit-insightgrid">
        <div className="afx-card kit-chart">
          <div className="kit-chart__head"><h2 className="afx-h6">Yield by line · 24h</h2><Badge tone="brand">Live</Badge></div>
          <div className="kit-bars">
            {[99,98,97,96,95,99,88].map((v,i)=>(
              <div className="kit-bars__col" key={i}>
                <div className="kit-bars__bar" style={{ height: `${(v-80)*4.5}px`, background: v>=97?"var(--brand-500)":"var(--warning)" }} />
                <span>L{i+1}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="afx-card kit-insights">
          <div className="kit-chart__head"><h2 className="afx-h6">Insights</h2><span className="kit-tablecard__count">3 new</span></div>
          {insights.map((x,i)=>(
            <div className={`kit-insight kit-insight--${x.tone}`} key={i}>
              <Icon name={x.icon} className="kit-insight__icon" />
              <div className="kit-insight__body">
                <div className="kit-insight__top"><span className="kit-insight__t">{x.t}</span><Badge tone={x.tone==="error"?"error":x.tone==="warning"?"warning":"success"}>{x.tag}</Badge></div>
                <p className="kit-insight__d">{x.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ReactScreen() {
  const rows = [
    { t: "PLC connection lost — Backend A", owner: "Unassigned", pri: "error", age: "12m", st: "Open" },
    { t: "Investigate Line 7 paste drift", owner: "M. Okafor", pri: "warning", age: "38m", st: "In progress" },
    { t: "Replace nozzle set — Line 5 mounter", owner: "J. Reyes", pri: "warning", age: "1h", st: "In progress" },
    { t: "Confirm reflow recipe v2.4 rollout", owner: "X. Fang", pri: "neutral", age: "3h", st: "Review" },
  ];
  return (
    <div className="kit-screen">
      <div className="kit-filterbar">
        <div className="kit-chip kit-chip--ghost"><Icon name="circle-dot" /> Open actions · 4</div>
        <div style={{ marginLeft: "auto" }} />
        <Btn variant="primary" size="sm" icon="plus">New action</Btn>
      </div>
      <div className="afx-card kit-tablecard">
        <table className="kit-table">
          <thead><tr><th>Action</th><th>Priority</th><th>Owner</th><th>Age</th><th>Status</th></tr></thead>
          <tbody>
            {rows.map((r,i)=>(
              <tr key={i}>
                <td className="kit-table__name">{r.t}</td>
                <td><Badge tone={r.pri} dot={r.pri!=="neutral"}>{r.pri==="error"?"Critical":r.pri==="warning"?"High":"Normal"}</Badge></td>
                <td>{r.owner}</td>
                <td className="mono">{r.age}</td>
                <td><span className="kit-state">{r.st}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function PlaceholderScreen({ label }) {
  return (
    <div className="kit-screen">
      <div className="afx-card kit-empty">
        <Icon name="screwdriver-wrench" />
        <h2 className="afx-h5">{label}</h2>
        <p className="afx-body muted">This module isn’t part of the kit sample. Foundations &amp; components above carry across every ArchFX screen.</p>
      </div>
    </div>
  );
}

Object.assign(window, { KPISetsScreen, ProcessInsightsScreen, ReactScreen, PlaceholderScreen });
