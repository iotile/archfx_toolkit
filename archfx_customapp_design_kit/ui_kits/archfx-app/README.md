# ArchFX App — UI Kit

A cosmetic, interactive recreation of the **ArchFX** web application shell. It is *not*
production code — components are simplified to be modular, readable, and easy to
recombine for mockups. Visuals follow the *ArchFX Elements V2* Figma.

## Run

Open `index.html`. It loads React 18 + Babel (in-browser) and the design-system CSS
(`../../colors_and_type.css`, `../../components.css`, `../../fonts.css`) plus Font Awesome.

## What's interactive

- **Sidebar** — grouped navigation (Analytics / Shop Floor / Admin / Support); click
  links to switch screens; **collapse/expand** toggle (240 ↔ 64px).
- **KPI Sets** — tabbed dashboard, a working line **filter dropdown**, metric widgets,
  and a lines/cells **table** with OEE bars + status badges.
- **Process Insights** — yield bar chart + insights feed with severity tags.
- **React** — open-actions table (priority, owner, age, status).

## Files

| File | Component(s) |
|---|---|
| `index.html` | Shell markup + all kit-specific CSS (`.kit-*`), script tags. |
| `App.jsx` | App state: active module + collapsed sidebar; routes id → screen. |
| `Sidebar.jsx` | `Sidebar` — logo, grouped links, active state, collapse. |
| `TopBar.jsx` | `TopBar` — breadcrumb, page title, search, alerts, avatar. |
| `Primitives.jsx` | `Btn`, `Badge`, `StatusBadge`, `MetricCard`, `Icon`, `Avatar`. |
| `Screens.jsx` | `KPISetsScreen`, `ProcessInsightsScreen`, `ReactScreen`, `PlaceholderScreen`. |

Components export to `window` (each Babel script is its own scope) so later scripts can
use them.

## Notes / cut corners

- Module icons use the nearest Font Awesome solid glyph (see root README → Iconography).
- Charts are simple CSS bars, not a real charting lib.
- Admin / Factory Map / etc. render a labelled placeholder — the kit focuses on
  component coverage, not every module.
- Data is hard-coded sample manufacturing data (SMT lines, OEE, UPH, yield, downtime).
