// Sidebar.jsx — ArchFX V3 left navigation (expanded 180 / collapsed 60).
// Real A-mark logo + real custom Arch-tool glyphs (svg) mixed with Font Awesome.

// icon: {type:'svg', src} for custom Arch-tool glyphs, {type:'fa', name} for Font Awesome
const NAV = [
  { items: [ { id: "home", label: "Home", icon: { type: "fa", name: "house" } } ] },
  { group: "Analytics", items: [
    { id: "kpi", label: "KPI Sets", icon: { type: "svg", src: "../../assets/icons/kpi-sets.png" } },
    { id: "insights", label: "Process Insights", icon: { type: "svg", src: "../../assets/icons/process-insights.png" } },
    { id: "oee", label: "Certified OEE", icon: { type: "svg", src: "../../assets/icons/oee.png" } },
    // No Arch glyph for Grafana — Font Awesome stand-in until the real icon is supplied.
    { id: "grafana", label: "Grafana", icon: { type: "fa", name: "chart-line" } },
  ]},
  { group: "ShopFloor", items: [
    { id: "react", label: "React", icon: { type: "svg", src: "../../assets/icons/react.png" } },
    { id: "actions", label: "Action Manager", icon: { type: "svg", src: "../../assets/icons/action-manager.png" } },
    { id: "productmap", label: "Product Map", icon: { type: "svg", src: "../../assets/icons/product-map.png" } },
    { id: "factorymap", label: "Factory Map", icon: { type: "svg", src: "../../assets/icons/factory-map.png" } },
    { id: "changereq", label: "Change Requests", icon: { type: "svg", src: "../../assets/icons/change-request.png" } },
  ]},
  { group: "Admin", items: [
    { id: "users", label: "Users", icon: { type: "fa", name: "users" } },
    // No Arch glyph for Reference Tables — Font Awesome stand-in until the real icon is supplied.
    { id: "reftables", label: "Reference Tables", icon: { type: "fa", name: "table" } },
    { id: "settings", label: "Settings", icon: { type: "fa", name: "gear" } },
  ]},
];

function NavIcon({ icon }) {
  if (icon.type === "svg") return <img className="kit-link__svg" src={icon.src} alt="" aria-hidden="true" />;
  return <i className={`fa-solid fa-${icon.name} kit-link__icon`} aria-hidden="true" />;
}

function Sidebar({ active, onNavigate, collapsed, onToggle }) {
  const renderLink = (it) => (
    <button
      key={it.id}
      className={`kit-link ${active === it.id ? "kit-link--active" : ""}`}
      onClick={() => onNavigate(it.id)}
      title={it.label}
    >
      <NavIcon icon={it.icon} />
      {!collapsed && <span className="kit-link__label">{it.label}</span>}
    </button>
  );

  return (
    <nav className={`kit-sidebar ${collapsed ? "kit-sidebar--collapsed" : ""}`}>
      {/* Sidebar logo rule: the "Mark" when collapsed, the ARCH Systems lockup when expanded. */}
      <div className="kit-sidebar__logo">
        {collapsed
          ? <img src="../../assets/arch-logo.svg" width="28" height="28" alt="Arch" />
          : <img className="kit-sidebar__lockup" src="../../assets/arch-systems-lockup.png" alt="ARCH Systems" />}
      </div>

      <div className="kit-sidebar__scroll">
        {NAV.map((sec, i) => (
          <div className="kit-navgroup" key={sec.group || `g${i}`}>
            {sec.group && !collapsed && <div className="kit-navgroup__title">{sec.group}</div>}
            {sec.group && collapsed && <div className="kit-navgroup__rule" />}
            <div className="kit-navgroup__links">{sec.items.map(renderLink)}</div>
          </div>
        ))}
      </div>

      <div className="kit-sidebar__bottom">
        <button className="kit-collapse" onClick={onToggle} title="Toggle sidebar">
          <i className={`fa-solid fa-${collapsed ? "angles-right" : "angles-left"} kit-link__icon`}></i>
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </nav>
  );
}

window.Sidebar = Sidebar;
