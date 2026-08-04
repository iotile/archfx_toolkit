// App.jsx — ArchFX application shell wiring sidebar + topbar + screens.
const { useState: useAppState } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "centerContent": true,
  "contentWidth": 1320
}/*EDITMODE-END*/;

const SCREENS = {
  kpi:      { title: "KPI Sets",         crumb: ["Analytics", "KPI Sets"],         render: () => <KPISetsScreen /> },
  insights: { title: "Process Insights", crumb: ["Analytics", "Process Insights"], render: () => <ProcessInsightsScreen /> },
  react:    { title: "React",            crumb: ["Shop Floor", "React"],           render: () => <ReactScreen /> },
  settings: { title: "Settings",         crumb: ["Admin", "Settings"],             render: () => <SettingsScreen /> },
};
const TITLES = {
  actions: "Action Manager", factory: "Factory Map", users: "Users",
  help: "Help", feedback: "Feedback",
};

function App() {
  const [active, setActive] = useAppState("kpi");
  const [collapsed, setCollapsed] = useAppState(false);
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  const screen = SCREENS[active];
  const title = screen ? screen.title : (TITLES[active] || "ArchFX");
  const crumb = screen ? screen.crumb : ["ArchFX", title];

  return (
    <div className="kit-app" data-center={t.centerContent} style={{ "--content-max": t.contentWidth + "px" }}>
      <Sidebar active={active} onNavigate={setActive} collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      <div className="kit-main">
        <TopBar />
        <div className="kit-content">
          <PageHeader title={title} breadcrumb={crumb} />
          {screen ? screen.render() : <PlaceholderScreen label={title} />}
        </div>
      </div>

      <TweaksPanel>
        <TweakSection label="Layout" />
        <TweakToggle label="Center content" value={t.centerContent}
          onChange={(v) => setTweak("centerContent", v)} />
        <TweakSlider label="Content width" value={t.contentWidth} min={960} max={1600} step={20} unit="px"
          onChange={(v) => setTweak("contentWidth", v)} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
