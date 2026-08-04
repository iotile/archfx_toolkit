// Settings.jsx — fake Settings module for the ArchFX shell.
// Built only from the kit's existing vocabulary (afx-card, buttons, badges)
// plus a small set of settings-specific form atoms styled to match.
const { useState: useSettingsState } = React;

// ---- form atoms ----------------------------------------------------------
function Field({ label, hint, children }) {
  return (
    <label className="kit-field">
      <span className="kit-field__label">{label}</span>
      {children}
      {hint && <span className="kit-field__hint">{hint}</span>}
    </label>
  );
}

function TextInput({ value, onChange, placeholder, type = "text" }) {
  return (
    <input className="kit-input" type={type} value={value} placeholder={placeholder}
      onChange={(e) => onChange && onChange(e.target.value)} />
  );
}

function Select({ value, onChange, options }) {
  return (
    <div className="kit-selectwrap">
      <select className="kit-input kit-input--select" value={value}
        onChange={(e) => onChange && onChange(e.target.value)}>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      <Icon name="chevron-down" className="kit-selectwrap__chev" />
    </div>
  );
}

function Toggle({ on, onChange }) {
  return (
    <button type="button" className={`kit-toggle ${on ? "is-on" : ""}`}
      role="switch" aria-checked={on} onClick={() => onChange && onChange(!on)}>
      <span className="kit-toggle__knob" />
    </button>
  );
}

function ToggleRow({ title, desc, on, onChange, last }) {
  return (
    <div className={`kit-togglerow ${last ? "is-last" : ""}`}>
      <div className="kit-togglerow__text">
        <span className="kit-togglerow__t">{title}</span>
        <span className="kit-togglerow__d">{desc}</span>
      </div>
      <Toggle on={on} onChange={onChange} />
    </div>
  );
}

function SettingsCard({ title, desc, children, foot }) {
  return (
    <div className="afx-card kit-setcard">
      <div className="kit-setcard__head">
        <h2 className="afx-h6">{title}</h2>
        {desc && <p className="kit-setcard__desc">{desc}</p>}
      </div>
      <div className="kit-setcard__body">{children}</div>
      {foot && <div className="kit-setcard__foot">{foot}</div>}
    </div>
  );
}

// ---- panels --------------------------------------------------------------
const TZ = ["(GMT-08:00) Pacific Time", "(GMT-06:00) Central Time", "(GMT-05:00) Eastern Time", "(GMT+00:00) UTC", "(GMT+01:00) Central European"];
const LANGS = ["English (US)", "English (UK)", "Deutsch", "日本語", "Español"];
const LANDING = ["Home", "KPI Sets", "Process Insights", "React"];

function ProfilePanel() {
  const [name, setName] = useSettingsState("Xian Fang");
  const [email, setEmail] = useSettingsState("xfang@archsys.io");
  const [title, setTitle] = useSettingsState("Process Engineer");
  const [phone, setPhone] = useSettingsState("+1 (555) 248-9920");
  const [tz, setTz] = useSettingsState(TZ[2]);
  const [lang, setLang] = useSettingsState(LANGS[0]);
  const [land, setLand] = useSettingsState(LANDING[1]);
  return (
    <>
      <SettingsCard title="Profile" desc="This information is visible to other members of your organization.">
        <div className="kit-avatarrow">
          <span className="kit-avatar kit-avatar--lg">XF</span>
          <div className="kit-avatarrow__actions">
            <Btn variant="outline" size="sm" icon="arrow-up-from-bracket">Upload photo</Btn>
            <button className="kit-textlink">Remove</button>
          </div>
        </div>
        <div className="kit-formgrid">
          <Field label="Full name"><TextInput value={name} onChange={setName} /></Field>
          <Field label="Job title"><TextInput value={title} onChange={setTitle} /></Field>
          <Field label="Email" hint="Used for sign-in and alert delivery."><TextInput value={email} onChange={setEmail} type="email" /></Field>
          <Field label="Phone"><TextInput value={phone} onChange={setPhone} /></Field>
        </div>
      </SettingsCard>

      <SettingsCard title="Preferences" desc="Personalize how ArchFX behaves for your account.">
        <div className="kit-formgrid">
          <Field label="Time zone"><Select value={tz} onChange={setTz} options={TZ} /></Field>
          <Field label="Language"><Select value={lang} onChange={setLang} options={LANGS} /></Field>
          <Field label="Default landing page"><Select value={land} onChange={setLand} options={LANDING} /></Field>
        </div>
      </SettingsCard>
    </>
  );
}

function NotificationsPanel() {
  const [s, setS] = useSettingsState({
    crit: true, anomaly: true, downtime: true, digest: false,
    mentions: true, assigned: true, weekly: false,
  });
  const set = (k) => (v) => setS({ ...s, [k]: v });
  return (
    <>
      <SettingsCard title="Alerts" desc="Choose which shop-floor events notify you in real time.">
        <ToggleRow title="Critical machine alarms" desc="PLC faults, line stops, and connection loss." on={s.crit} onChange={set("crit")} />
        <ToggleRow title="Process anomalies" desc="SPI/AOI drift and out-of-spec trends from Process Insights." on={s.anomaly} onChange={set("anomaly")} />
        <ToggleRow title="Downtime events" desc="Unplanned downtime exceeding 5 minutes." on={s.downtime} onChange={set("downtime")} />
        <ToggleRow title="Daily digest" desc="A 7:00 AM summary of the previous 24 hours." on={s.digest} onChange={set("digest")} last />
      </SettingsCard>

      <SettingsCard title="Activity" desc="Notifications about you and your assigned work in Action Manager.">
        <ToggleRow title="Mentions" desc="When someone @mentions you in a comment." on={s.mentions} onChange={set("mentions")} />
        <ToggleRow title="Assigned actions" desc="When an action is assigned to you or its status changes." on={s.assigned} onChange={set("assigned")} />
        <ToggleRow title="Weekly performance email" desc="Plant OEE and yield recap, sent Mondays." on={s.weekly} onChange={set("weekly")} last />
      </SettingsCard>
    </>
  );
}

function OrganizationPanel() {
  const [org, setOrg] = useSettingsState("Arch Systems");
  const [plant, setPlant] = useSettingsState("Site A");
  const [unit, setUnit] = useSettingsState("Metric (mm, °C)");
  const [shift, setShift] = useSettingsState("3 × 8h (A / B / C)");
  return (
    <SettingsCard title="Organization" desc="Plant-wide defaults. Changes apply to every member of this workspace.">
      <div className="kit-formgrid">
        <Field label="Organization name"><TextInput value={org} onChange={setOrg} /></Field>
        <Field label="Active plant"><Select value={plant} onChange={setPlant} options={["Site A", "Site B", "Site C"]} /></Field>
        <Field label="Units"><Select value={unit} onChange={setUnit} options={["Metric (mm, °C)", "Imperial (in, °F)"]} /></Field>
        <Field label="Shift pattern"><Select value={shift} onChange={setShift} options={["3 × 8h (A / B / C)", "2 × 12h (Day / Night)", "Continuous"]} /></Field>
      </div>
    </SettingsCard>
  );
}

function SecurityPanel() {
  const [tfa, setTfa] = useSettingsState(true);
  const sessions = [
    { dev: "MacBook Pro · Chrome", loc: "Site A", when: "Active now", cur: true },
    { dev: "iPhone 15 · ArchFX App", loc: "Site A", when: "2 hours ago", cur: false },
    { dev: "Windows · Edge", loc: "Site B", when: "Yesterday, 18:04", cur: false },
  ];
  return (
    <>
      <SettingsCard title="Password" desc="We recommend a strong, unique password updated periodically."
        foot={<Btn variant="outline" size="sm" icon="key">Change password</Btn>}>
        <div className="kit-keyval">
          <span className="kit-keyval__k">Last changed</span>
          <span className="kit-keyval__v">March 14, 2026</span>
        </div>
      </SettingsCard>

      <SettingsCard title="Two-factor authentication">
        <div className="kit-togglerow is-last">
          <div className="kit-togglerow__text">
            <span className="kit-togglerow__t">Authenticator app <Badge tone="success" dot>Enabled</Badge></span>
            <span className="kit-togglerow__d">Require a time-based code at sign-in.</span>
          </div>
          <Toggle on={tfa} onChange={setTfa} />
        </div>
      </SettingsCard>

      <SettingsCard title="Active sessions" desc="Devices currently signed in to your account.">
        <div className="kit-sessions">
          {sessions.map((x, i) => (
            <div className="kit-session" key={i}>
              <Icon name={x.dev.includes("iPhone") ? "mobile-screen" : "laptop"} className="kit-session__icon" />
              <div className="kit-session__main">
                <span className="kit-session__dev">{x.dev} {x.cur && <Badge tone="brand">This device</Badge>}</span>
                <span className="kit-session__meta">{x.loc} · {x.when}</span>
              </div>
              {!x.cur && <button className="kit-textlink kit-textlink--danger">Revoke</button>}
            </div>
          ))}
        </div>
      </SettingsCard>
    </>
  );
}

const SETTINGS_NAV = [
  { id: "profile", label: "Profile", icon: "user", render: () => <ProfilePanel /> },
  { id: "org", label: "Organization", icon: "building", render: () => <OrganizationPanel /> },
  { id: "notifications", label: "Notifications", icon: "bell", render: () => <NotificationsPanel /> },
  { id: "security", label: "Security", icon: "shield-halved", render: () => <SecurityPanel /> },
];

function SettingsScreen() {
  const [section, setSection] = useSettingsState("profile");
  const active = SETTINGS_NAV.find((s) => s.id === section) || SETTINGS_NAV[0];
  return (
    <div className="kit-screen kit-settings">
      <div className="kit-settings__grid">
        <aside className="kit-setnav">
          {SETTINGS_NAV.map((s) => (
            <button key={s.id} className={`kit-setnav__item ${s.id === section ? "is-active" : ""}`}
              onClick={() => setSection(s.id)}>
              <Icon name={s.icon} />
              <span>{s.label}</span>
            </button>
          ))}
        </aside>

        <div className="kit-settings__main">
          {active.render()}
          <div className="kit-settings__foot">
            <button className="kit-textlink">Discard</button>
            <Btn variant="primary" size="sm" icon="check">Save changes</Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

window.SettingsScreen = SettingsScreen;
