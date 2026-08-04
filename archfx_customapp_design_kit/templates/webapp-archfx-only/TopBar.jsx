// TopBar.jsx — global utility bar (search, alerts, avatar) + a separate
// in-content PageHeader (breadcrumb + page title). These are deliberately two
// distinct containers, matching the ArchFX shell.

function TopBar() {
  return (
    <header className="kit-topbar">
      <div className="kit-search">
        <Icon name="magnifying-glass" />
        <input placeholder="Search lines, machines, alarms…" />
      </div>
      <div className="kit-topbar__right">
        <button className="kit-iconbtn" title="Alerts"><Icon name="bell" /><span className="kit-iconbtn__dot" /></button>
        <button className="kit-iconbtn" title="Help"><Icon name="circle-question" /></button>
        <Avatar initials="XF" />
      </div>
    </header>
  );
}

function PageHeader({ title, breadcrumb }) {
  return (
    <div className="kit-pagehead">
      <div className="kit-crumbs">
        {breadcrumb.map((c, i) => (
          <React.Fragment key={i}>
            {i > 0 && <Icon name="chevron-right" className="kit-crumbs__sep" />}
            <span className={i === breadcrumb.length - 1 ? "kit-crumbs__cur" : "kit-crumbs__item"}>{c}</span>
          </React.Fragment>
        ))}
      </div>
      <h1 className="kit-pagetitle">{title}</h1>
    </div>
  );
}

window.TopBar = TopBar;
window.PageHeader = PageHeader;
