// Primitives.jsx — small reusable ArchFX UI atoms (cosmetic recreations)
// Exposes: Btn, Badge, StatusDot, MetricCard, Icon, Avatar

function Icon({ name, className = "", style }) {
  return <i className={`fa-solid fa-${name} ${className}`} style={style} aria-hidden="true" />;
}

function Btn({ variant = "primary", size, icon, children, onClick, disabled, style }) {
  const cls = ["afx-btn", `afx-btn--${variant}`, size === "sm" ? "afx-btn--sm" : "", ].join(" ");
  return (
    <button className={cls} onClick={onClick} disabled={disabled} style={style}>
      {icon && <Icon name={icon} />}
      {children}
    </button>
  );
}

function Badge({ tone = "neutral", dot, children }) {
  return (
    <span className={`afx-badge afx-badge--${tone} ${dot ? "afx-badge--dot" : ""}`}>{children}</span>
  );
}

// status: running | idle | slow | down
const STATUS = {
  running: { tone: "success", label: "Running" },
  idle:    { tone: "neutral", label: "Idle" },
  slow:    { tone: "warning", label: "Slow" },
  down:    { tone: "error",   label: "Down" },
};
function StatusBadge({ status }) {
  const s = STATUS[status] || STATUS.idle;
  return <Badge tone={s.tone} dot>{s.label}</Badge>;
}

function MetricCard({ title, sub, rows }) {
  return (
    <div className="afx-card kit-metric">
      <div className="kit-metric__head">
        <span className="kit-metric__ttl">{title}</span>
        {sub && <span className="kit-metric__sub">{sub}</span>}
      </div>
      <div className="kit-metric__rows">
        {rows.map((r, i) => (
          <div className="kit-metric__row" key={i}>
            <span className="kit-metric__bar" style={{ background: r.color }} />
            <span className="kit-metric__val">{r.value}</span>
            <span className="kit-metric__lab">{r.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Avatar({ initials = "XF" }) {
  return <span className="kit-avatar">{initials}</span>;
}

Object.assign(window, { Icon, Btn, Badge, StatusBadge, MetricCard, Avatar });
