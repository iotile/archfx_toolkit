# ArchFX — Design Guidelines for Custom Apps

**Version 1.3.0** · Last updated 2026-07-28 · Source: *ArchFX Elements V2* (Figma)

> **Custom Apps only — NOT for production code.**
> A deliberately simplified version of the ArchFX design system, built so customers and
> internal teams can generate **Custom Apps, and prototypes and mockups of them,** with AI tools.
> The components here are **not** a match for the production ArchFX webapp: do not copy
> from this system into production, and do not treat it as a reference for how production
> is built.

> **Proprietary & confidential.** © 2026 **Arch Systems, Inc.**
> ([archsys.io](https://archsys.io)). Provided to Arch customers for building custom applications within the Arch/ArchFX environment. Not for use outside that context, resale, or redistribution without written permission from Arch Systems.

Guidelines for building on-brand **ArchFX** custom apps. Written to be read by an AI
coding tool. Every value below is a real token from this system — prefer these names over
inventing new ones. Start from a folder in `templates/`, and read the `.prompt.md` note
next to any card you are working from.

## Contents

1. [Principles](#1-principles-apply-these-to-every-screen) · 2. [Setup](#2-setup) ·
3. [Color tokens](#3-color-tokens) · 4. [Typography](#4-typography) ·
5. [Spacing, radius, elevation](#5-spacing-radius-elevation) ·
6. [Layout & page structure](#6-layout--page-structure) · 7. [Components](#7-components) ·
8. [States](#8-states) · 9. [Interaction & motion](#9-interaction--motion) ·
10. [Voice & copy](#10-voice--copy) · 11. [Iconography & logo](#11-iconography--logo) ·
12. [Responsive behavior](#12-responsive-behavior) · 13. [Do / don't](#13-quick-do--dont) ·
14. [Changelog](#14-changelog)

---

## 1. Principles (apply these to every screen)

- **Clean industrial SaaS.** White surfaces, hairline borders, one confident brand blue,
  generous structured spacing. Restraint over decoration.
- **Borders over shadows.** Separate surfaces with 1px hairline borders far more than
  with shadow. Elevation, when used, is soft and low-contrast.
- **One hero color.** Brand blue `#026FB5`. Everything else is neutral/slate gray.
  Reserve green/amber/red strictly for status.
- **No gradients in UI chrome** (the only gradient is inside the logo mark). No
  glassmorphism. No photography — this is a data product; visual interest comes from
  charts, metrics, status color.
- **Numbers are first-class.** Values lead, units trail and are de-emphasized. Use
  DM Mono for tabular figures. Deltas carry sign + direction (`+1.8% WoW`).
- **No emoji.** Font Awesome 6 Solid does lightweight signaling.

---

## 2. Setup

Link the single entry stylesheet — it `@import`s fonts, tokens and components in the
right order — plus Font Awesome for icons:

```html
<link rel="stylesheet" href="styles.css">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">
```

Or link the three parts yourself, in this order (tokens first, then components):
`fonts.css` → `colors_and_type.css` → `components.css`.

Then build with tokens (`var(--brand-500)`, `var(--space-md)`), type classes (`.afx-h2`),
and component classes (`.afx-btn`, `.afx-badge`). **Always reference tokens; never hardcode
hex or px that a token already covers.**

---

## 3. Color tokens

**Brand ramp** (500 = default). Primary actions step 500 → 600 (hover) → 700 (active).

| Token | Hex | Token | Hex |
|---|---|---|---|
| `--brand-50` | `#ebf3f9` | `--brand-500` | `#026fb5` |
| `--brand-100` | `#cce2f0` | `--brand-600` | `#005a9b` |
| `--brand-200` | `#9ac5e1` | `--brand-700` | `#00457d` |
| `--brand-300` | `#6fa9d2` | `--brand-800` | `#00325d` |
| `--brand-400` | `#428cc4` | `--brand-900` | `#00203e` |

**Neutral / slate** — surfaces, text, borders, secondary buttons.

| Token | Hex | Use |
|---|---|---|
| `--neutral-0` | `#ffffff` | app background, cards |
| `--neutral-50` | `#f7f8f9` | subtle background |
| `--neutral-200` | `#ccd1d4` | default border / hairline |
| `--neutral-400` | `#8f959b` | muted labels, mini-headings |
| `--neutral-500` | `#5b6167` | secondary button base |
| `--neutral-800` | `#1d2124` | primary body / heading text |
| `--divider` | `#dee2e6` | separator lines |

**Semantic (status only).** Every status token is an alias onto a palette step — there
are no off-palette status hexes.

| Token | Resolves to | Meaning |
|---|---|---|
| `--success` / `--success-bg` | `--green-600` / `--green-50` | success / running |
| `--warning` / `--warning-bg` | `--gold-700` / `--gold-100` | warning / at risk |
| `--error-500` | `--red-500` `#cc0f35` | error / destructive (hover `-600`, active `-700`) |
| `--info` / `--info-bg` | `--brand-500` / `--brand-50` | info |

Surface recipes differ per family and per component — a badge and an alert do **not** use
the same steps. Read the `.prompt.md` beside the green / gold / red cards before styling
either.

**Semantic aliases** (prefer these in app code): `--bg-app`, `--bg-subtle`,
`--surface-card`, `--border-default`, `--border-strong`, `--fg-default` (`#1d2124`),
`--fg-muted` (`#5b6167`), `--fg-subtle` (`#8f959b`), `--fg-on-brand`, `--fg-link`.

**Non-semantic families (categories, tags, filters, data-viz).** 17 fully tokenized
families — Brick, Orange, Amber, Yellow, Moss, Teal, Aqua, Powderblue, Violet, Seaweed,
Lavender, Magenta, Blush, Sand, Steelblue, Blue, Smoke — each running 50–950. Badge
recipe: bg = step 100, text = step 700, border = bg. Assign a family per category and
keep it stable across the app. Use these, never Green / Gold / Red, whenever the color
only distinguishes one value from another.

---

## 4. Typography

- **Lato** — primary UI typeface (self-hosted, 7 weights). `var(--font-sans)`.
- **DM Mono** — metrics / tabular numbers. `var(--font-mono)`.
- Weights: `--fw-regular 400`, `--fw-medium 500`, `--fw-semibold 600`, `--fw-bold 700`.
- 1rem = 16px.

Apply type via classes, not raw font-size:

| Class | Size / line-height | Weight |
|---|---|---|
| `.afx-h1` | 48 / 1.5 | Medium |
| `.afx-h2` | 40 / 1.5 | Medium |
| `.afx-h3` | 34 / 1.5 | Medium |
| `.afx-h4` | 28 / 1.4 | Medium |
| `.afx-h5` | 24 / 1.35 | SemiBold |
| `.afx-h6` | 20 / 1.3 | SemiBold |
| `.afx-body` | 16 / 1.5 | Regular |
| `.afx-body-strong` | 16 / 1.5 | Bold |
| `.afx-sm` | 14 / 1.45 | — |
| `.afx-xs` | 12 / 1.4 | — |
| `.afx-mini` | 11 / 1 | Bold, UPPERCASE (nav mini-headings, metric titles) |
| `.afx-mono` | — | DM Mono (tabular figures) |

---

## 5. Spacing, radius, elevation

**Spacing** `--space-*`: `xxsm 4 · xsm 8 · sm 12 · md 16 · lg 20 · xlg 24 · xxlg 28 · hg 32 · xhg 40 · xxhg 80`. Workhorses: 8 / 12 / 16 / 20 / 24 / 32.

**Radius** `--radius-*`: `xs 2 · sm 4 · md 6 · lg 8 · xlg 12 · xxlg 16 · pill 999`.
Buttons & inputs = `sm` (4px); cards & containers = `lg` (8px). Only toggles/dots are pill.

**Elevation** `--shadow-*`: `xs · sm · md · lg`. Favor hairline borders; shadows stay soft.

---

## 6. Layout & page structure

**Page shell.** A custom app is a host bar plus a content column. The host bar is **48px**
tall, white, with a 1px hairline bottom border: brand mark, `Arch Systems`, a breadcrumb
to the app's parent, and the customer name pushed right. Content sits in a **1080px**
max-width column with 28px side padding.

**In-app sidebar** (the ArchFX webapp shell, not custom apps): **240px** expanded,
**64px** collapsed. Links are grouped under `.afx-mini` caps headings, three to seven per
group, exactly one active (brand-50 background, brand-700 icon and label). Collapsed shows
icons only — every link needs one.

**Content ratios.** Pick one per view and keep it:

| Ratio | Grid | Use |
|---|---|---|
| Full width | one column | a single table, chart or form |
| Sidebar left | `1fr 3fr` | controls drive what appears — choices precede output |
| Rail right | `3fr 1fr` | main content leads; the rail carries summaries and metadata |

**The narrow column holds controls and secondary detail — never content.** If a reader
would want to read it, it belongs in the main area. Space with `gap` on the grid, 16px
between panels, and give every panel a hairline border with `--radius-lg`.

---

## 7. Components

Everything ships as `.afx-*` CSS classes — apply them directly, no build step and no
component library to import. Key families:

- **Button** — `.afx-btn` + one variant (`.afx-v-brand|neutral|error`) × one appearance (`.afx-btn--accent|filled|outlined|plain`), plus `--sm` for the 28px size. Accent + brand is the one primary action per view; outlined is secondary; plain is tertiary; error is destructive only. Legacy modifiers `--primary` `--secondary` `--outline` `--ghost` `--error` still resolve but are not the system.
- **Input** — `.afx-field` > `.afx-label` + `.afx-input` (+ `.afx-input--error`) + `.afx-help` (+ `--error`). Focus = brand-500 border + 3px brand-50 halo.
- **Badge** — `.afx-badge` + `--neutral|success|warning|error|info`. Pill, 11px.
  - **Text is always UPPERCASE.**
  - **Never use a semantic color unless the badge represents that status:** gold/`--warning` for warnings, red/`--error` for errors, green/`--success` for success.
  - For categories, tags and filter values use a **non-semantic family**: bg = step 100, text = step 700, border = bg. Use `--neutral` when a label needs no color coding at all.
- **Alert** — `.afx-alert` + severity; `.afx-alert__icon` / `__title` / `__body`.
- **Tabs** — `.afx-tabs` > `.afx-tab` (+ `.afx-tab--active`).
- **Toggle** — `.afx-toggle` (+ `--on`). **Checkbox/radio** — `.afx-check` / `.afx-radio` (+ `--on`).
- **Card** — `.afx-card`: white, 1px border, 8px radius, low/no shadow, 16–18px padding.

---

## 8. States

Every view that loads data needs all four. Design them at the same time as the happy path.

- **Loading.** A spinning Font Awesome icon in a `warning` status badge, or a quiet inline
  line. No skeleton shimmer, no progress bar unless real progress is known.
- **Empty.** A dashed hairline container, a muted 22px icon, and one sentence saying what
  the reader should do next — never a bare "No data".
- **Error.** An `error` alert stating the problem and the action that resolves it. Error is
  the only level that means the user is blocked.
- **Partial / stale.** A `warning` alert or badge: the view worked, with a caveat worth
  knowing (a lagging feed, a filtered-out line).

**Status badges.** Static by default — a settled fact about the record. Animate only while
something is genuinely happening: **spin** an icon for work with an end (a fetch, an
export, a running job); **pulse** a dot for a connection holding open. Drop the motion the
instant the state settles; motion left running reads as a hung page. One badge per thing,
at the top right of what it describes, reporting the state of **data or a job** — never the
state of the user.

---

## 9. Interaction & motion

- **Hover/press.** Primary steps down the brand ramp (`500→600→700`). Neutral buttons
  `#5b6167→#454b50→#303539`. Ghost/subtle and table rows hover to brand-50 `#ebf3f9`
  (also the active-nav background).
- **Focus.** brand-500 border + 3px brand-50 halo. Never remove focus styling.
- **Motion.** Minimal, functional. ~120–160ms ease on background/width. No scale/bounce
  on press, no decorative or looping motion.

---

## 10. Voice & copy

- **Tone:** direct, calm, factual. State a condition and its impact. No hype, no `!`.
- **Person:** speak about the system / the assets, not "you". Labels are nouns
  ("Downtime", "First-pass yield"); actions are imperative verbs ("Refresh", "Assign").
- **Casing:** sentence case for body and most labels. **Product and service names are
  title case** ("Action Manager", "Process Insights"). **Buttons are sentence case**
  ("Request a demo", "Click here", "Yes, delete"). **ALL CAPS is a named exception** —
  badges (`.afx-badge`), nav mini-headings and metric titles (`.afx-mini`: "ANALYTICS",
  "PLANT OEE"); never body copy, buttons or headings.
- **Numbers:** value big, unit small/muted (`92%` big, `OEE` small). Deltas signed
  (`+1.8% WoW`). Mono for tabular figures.
- **Dates & times:** ISO is the standard. `YYYY-MM-DD` in tables, exports and structured
  data · `DD Mon YYYY` (26 Jan 2025) in space-constrained UI · `DD Month YYYY`
  (26 January 2025) in prose. Ranges use a spaced en dash. Time is 24-hour `HH:MM`
  (`HH:MM:SS` only when precision is needed); combined always uses the ISO date
  (`2025-01-26 14:30`). Relative labels for the last 3 days (Today, Yesterday,
  2 days ago), full date beyond that.
- **Status language:** Running · In progress · Completed.
- **Alert levels — pick by what the reader must do:** **Error** = blocked or must act ·
  **Warning** = it worked, with a caveat · **Success** = an action just finished ·
  **Info** = context, no action needed · **Neutral** = a quiet system note. Title states
  the condition; body states the impact and the next step. Warnings suggest ("Consider",
  "Set"); errors command ("Enter", "Upload") and never blame the user. One alert at a
  time, at the top of the region it concerns — the most severe wins.
- **No emoji.**

---

## 11. Iconography & logo

- **Font Awesome 6 Solid** is the icon set (14–16px in buttons/links, 18–24px
  standalone; neutral-600/700 or the relevant status color).
- **Logo.** Use `assets/arch-logo.svg` (the "A" peak mark) and the official lockups
  `assets/arch-wordmark.png` / `arch-systems-lockup.png` / `arch-sparkle.png`.
  **Do not recreate the wordmark.**
- **Sidenav logo (two states).** When the sidenav is **collapsed/closed**, show only the
  simpler **Mark** (`assets/arch-logo.svg`). When the sidenav is **expanded**, show the
  **Arch Systems Lockup** (`assets/arch-systems-lockup.png`).

---

## 12. Responsive behavior

Custom apps are **desktop-only** by intent — they are read on a plant-floor workstation or
a laptop. Tablet and mobile are not design targets, but the breakpoints still exist so a
narrow window degrades cleanly instead of breaking.

| Name | Width | Behavior |
|---|---|---|
| **Mobile** | < 768px | Everything one column, in source order — main content first, controls above it. Host bar keeps mark + customer name and drops the breadcrumb. Nav collapses to a hamburger. Metric widgets one per row. |
| **Tablet** | 768–1024px | Two-up where a grid was three or more. Content ratios collapse to one column. Sidebar sits at its 64px icon rail. Top nav stays horizontal but tightens. |
| **Desktop** | 1024–1440px | Full layout: all nav items, three-up card grids, content ratios as authored (`1fr 3fr` / `3fr 1fr`), sidebar 240px expanded. |
| **Wide** | > 1440px | As desktop with more outer breathing room; the content column caps and centers — 1080px in an app, 1200px on a marketing surface. |

**Rules**

- **Never reflow a table into cards.** A row is a record: keep it a row and let the
  container scroll horizontally.
- **Collapse, don't hide.** A control that leaves the layout at a breakpoint has to land
  somewhere — move it into the stacked column, never drop it.
- **Charts** get a 200px min-height and shrink on width only.
- Prefer `gap` and `minmax()` so panels reflow without media queries; reach for a
  breakpoint only when the *arrangement* must change.
- Buttons stay at the 36px desk-and-mouse default — there is no touch-target variant,
  because there is no touch target.

---

## 13. Quick do / don't

**Do:** use tokens for every color/space/radius · borders to separate surfaces · Lato for
UI + DM Mono for numbers · sentence case · Font Awesome Solid · status colors only for
status.

**Don't:** hardcode hex/px that a token covers · add gradients to UI chrome · use
glassmorphism, photography, or emoji · use green/amber/red
decoratively · remove focus rings · add decorative/looping motion.

---

## 14. Changelog

- **1.3.0** (2026-07-28) — Scope corrected to custom apps only. Status tokens now alias
  Green / Gold / Red palette steps (no off-palette hexes). Non-semantic families
  documented as fully tokenized. Added Layout & page structure, States, Responsive
  behavior; alert-level definitions added to Voice. Dropped the React component section
  (CSS classes only) and the removed `--brand` badge modifier.
- **1.2.1** (2026-07-27) — Badge casing, semantic-color and date rules expanded.

---

*ArchFX Design Guidelines v1.3.0 — © 2026 Arch Systems, Inc. All rights reserved.
Proprietary; simplified custom-app version — not the production ArchFX system.*
