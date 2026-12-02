# ArchFX Custom App Design Kit (EXTERNAL)

A reusable design system for **ArchFX Custom Apps** by **Arch Systems** ([archsys.io](https://archsys.io)). It captures the brand's colors, typography, spacing, components, and an interactive UI kit so design agents can produce on-brand interfaces and assets.

## Use for Custom Apps only — not for production code

This is a deliberately simplified version of the ArchFX design system, built so that **customers and internal teams can generate Custom Apps, and prototypes and mockups of them, using AI tools** (Claude, Copilot, and similar). It is flat, plain CSS with no build step, so an AI tool can read and reason about it reliably.

| ✅ Use it for | 🚫 Never use it for |
| --- | --- |
| Custom Apps, including prototypes and mockups of them | Production code in the real ArchFX webapp |

The HTML/CSS/JS components here are NOT a match for the ones used in ArchFX production. Do not copy from this system into the production webapp, and do not treat it as a reference for how production is built.

---

## How to use

**This system is built to be handed to an AI coding tool.** You point the tool at this repository, tell it what you want, and it produces on-brand HTML using the tokens, classes and templates here.

### Want to preview the components first?

You can see a preview of the components if you open the `ArchFX Design System.html` on your computer.

It's a single self-contained snapshot of every color, type, spacing and component card in this system, so you can get a feel for what's available before asking an AI tool to build anything.

*(Clicking the file here, from GitHub's file browser, will not work -- it just shows the raw source — you must download it first.)*

### With Claude Code and most AI code tools

First, clone or download the repo to your local computer. In Terminal, this is how you clone a directory, navigate to it, and start Claude. (You may need to change the "cd" line to refer to your computer paths.

```bash
git clone https://github.com/<org>/archfx_customapp_design_kit.git
cd archfx_customapp_design_kit
claude
```

If you do not want to use Git Clone, you can download a Zip file instead. On this GitHub page, click the green **Code** button near the top, then **Download ZIP**. After that, open the file in your code editor.

Then...
1. Tell your AI tool (Claude or other) to read `README.md` (this file), then `SKILL.md`
2. Confirm that Claude understands what to do and stop if anything it says seems incorrect.

Then ask for what you need, in plain language. For example:

> Task: Use this design system to build a custom app that me a list of usernames and their email addresses. Start from the Custom App Template.

### With Cursor, ChatGPT, Copilot or another tool

Follow the same steps from the section above. You may need to help guide some tools in finding the `README.md` and `SKILL.md` files. Always confirm with your AI tool that they have found the right file.

For example, Copilot auto-loads `.github/copilot-instructions.md` — so you may need to copy `DESIGN.md` there to have it applied to every completion. Always tell Copilot to look at `README.md` and `DESIGN.md` first.

### What to tell the AI, every time

- **Start from a template** in `templates/` rather than a blank page. This will help you build a custom app.
- **Link `styles.css`** — it imports fonts, tokens and components in the right order.
- **Only tokens** — `var(--brand-500)`, `var(--space-md)`, `.afx-h2`, `.afx-btn`. No raw hex, no other fonts.
- **Icons** come from Font Awesome 6 Solid; the logo mark is `assets/arch-logo.svg`.
- **Semantic colors are for status only** — green, gold and red never decorate.

### By hand

If you are writing the markup yourself: link `styles.css`, build with the tokens and `.afx-*` classes, and copy a folder out of `templates/` as your starting point. Open `_standalone-index.html` to browse every card in one page.

## Index / manifest

Root files:

| File | What |
| --- | --- |
| `_standalone-index.html` | Browsable HTML index — every card rendered on one page. Open it in a browser. |
| `ArchFX Design System.html` | Self-contained offline snapshot of every card — open directly in a browser, no repo setup needed. Handy for a quick look before you start working. |
| `README.md` | This document. |
| `tokens.css` | All design tokens — color ramps, semantic colors, type scale, spacing, radius, elevation — as CSS variables, plus `.afx-*` type classes. |
| `components/bundle.css` | Reusable component styles: buttons, inputs, badges, alerts, tabs, toggle, checkbox/radio, card. |
| `styles.css` | Single entry stylesheet — `@import`s fonts, tokens and components in the correct order. |
| `fonts.css` | Self-hosted Lato `@font-face` set + DM Mono from Google Fonts. |
| `fonts/` | Lato `.ttf` files (7 weights + italics) and `OFL.txt`, the SIL Open Font License they ship under. |
| `DESIGN.md` | The full design specification — every token, rule, component and do/don't. The document an AI tool reads to get the design right. |
| `SKILL.md` | Agent-Skills entry point (works in Claude Code). |
| `assets/` | Brand assets — `arch-logo.svg` (the “A” mark, direct SVG), `arch-wordmark.png` / `arch-systems-lockup.png` / `arch-sparkle.png` (official lockups), `icons/` (real glyph SVGs). |
| `preview/` | Design System cards for Colors, Type, Spacing and Brand. |
| `components/` | Component sources (`NN-<Name>/` with `.jsx` + `.d.ts`) and the Components-group cards, numbered so the tab lists them in a sensible order. |
| `templates/` | Starting points a consuming project can copy: `custom-app/` (a Custom App shell on the light Arch host bar) and `webapp-archfx-only/` (the interactive ArchFX app recreation). |
| `.gitignore` | Excludes the compiler-generated artifacts (`_ds_bundle.js`, `_ds_manifest.json`, `_adherence.oxlintrc.json`) plus `uploads/`. |

Templates:

- **Custom App Template** (`templates/custom-app/`) — the shell for a customer-built custom app: the white Arch host bar, content-area variants, empty and loading states, alerts and status badges. Structure only, no scripting.
- **Web App Template** (`templates/webapp-archfx-only/`) — the ArchFX web application itself: sidebar nav (expand/collapse), top bar, KPI Sets dashboard (filters, metric widgets, lines table), Process Insights, React actions, Settings. Do not use this for Custom Apps. It is here only for reference.

---

## Caveats

- **Arch-tool icons** are recreations/substitutions — the originals live in the separate *Arch Identity and Logo 2025* Figma. Swap in official assets for production. (The brand **logo / wordmark / sparkle** lockups are now the official PNGs in `assets/`.)
- **Non-semantic color ramps** — the full primitive palette (23 families, 50–950) is tokenized in `tokens.json` from the source spec; every family runs the complete 50–950 range.
- **Exact per-token corner-radius px** (`rounded-xs…xxlg`) are approximated; observed values in use (buttons 6, cards 8) are correct.
- **Fonts** — **Lato** (the primary UI typeface) is **self-hosted** from `/fonts` across all 7 weights (Thin → Black, incl. Medium & SemiBold) with italics, under the SIL Open Font License (`fonts/OFL.txt`). **DM Mono** loads from the Google Fonts CDN (mono numerals only); download its `.ttf` if you need a fully offline build.

> **Scope note:** This system was reconstructed from the *"ArchFX Elements V2"* Figma library (the company's living design system, last updated Jan 2026 by Annette Arabasz). Where the source was variable-driven or externally referenced, that's flagged in the caveats above.

### Sources (store for reference — reader may not have access)

- **Figma (primary source of truth):** *ArchFX Elements V2* — cover node `2847:29`, Colors `1644:3365`, Typography `2419:3471`, Tokens `3376:16184`, Spacing/Radius `2356:2086` / `2356:2368`, Buttons `1708:16418`, Navigation `2403:1901`, Metric Widgets `1981:29843`.
- **Brand logo & identity** lives in a separate Figma file: *"Arch Identity and Logo 2025"*.
- **Fonts:** Lato (self-hosted) + DM Mono (Google Fonts). **Icons:** Font Awesome 6. **Components beyond Figma:** Web Awesome. **CSS:** Tailwind. (Per project brief.)

---

## Content fundamentals — voice & copy

ArchFX copy is written in a **clear, calm, and practical** voice. We explain what happened, why it matters, and what the user can do next using concise, specific, and non-blaming language. Text is written for engineers and operators who want helpful answers.

- **Tone** — direct, calm, factual. States a condition and (often) its impact. No hype, no exclamation marks.
  - *"Reflow zone 4 trending high — peak temperature 6°C above recipe on Line 5. Predicted yield impact: −0.4%."*
- **Person** — the product speaks about **the system / the assets**, not "you".
  - Labels are nouns: "Downtime", "First-pass yield", "Lines & cells"
  - Actions are imperative verbs: "Refresh", "New action", "Assign"
- **Casing** — sentence case is the default.
  - **Sentence case** for body, descriptions and most labels: "Lines & cells", "Site name"
  - **Title case** for product and service names: "Action Manager", "Process Insights", "Product Map"
  - **Sentence case** for buttons: "Request a demo", "Click here", "Yes, delete"
  - **ALL CAPS** is a named exception — badges (`.afx-badge`) and `.afx-mini` nav headings / metric titles: "ANALYTICS", "PLANT OEE". Never body copy, buttons or headings.
- **Numbers are first-class** — values lead, units trail and are de-emphasized.
  - `92%` large, `OEE` small and muted
  - Deltas carry sign + direction: `+1.8% WoW`
  - Monospace (DM Mono) for tabular figures
- **Dates & times** — ISO is the standard.
  - `YYYY-MM-DD` (2025-01-26) in tables, exports and structured data
  - `DD Mon YYYY` (26 Jan 2025) in space-constrained UI
  - **`DD Month YYYY` (26 January 2025) in prose** — full month names preferred for clarity and translation
  - Ranges use a spaced en dash: 26 January 2025 – 1 February 2025
  - Time is 24-hour `HH:MM`; `HH:MM:SS` only when precision is needed
  - Combined always uses the ISO date: `2025-01-26 14:30`
  - Relative labels for the last 3 days (Today, Yesterday, 2 days ago), full date beyond that — capitalized only at the start of a sentence
- **Status language** — short and consistent.
  - *Running* · *In progress* · *Completed*
- **No emoji.**
  - Iconography (Font Awesome) does the lightweight signaling instead

---

## Visual foundations

The aesthetic is **clean industrial SaaS**: white surfaces, hairline borders, a single confident brand blue, and generous structured spacing. Restraint over decoration.

- **Color** — one hero color, everything else neutral.
  - **Brand blue `#026FB5`** (ramp 50–950, 500 = default)
  - **Neutral / slate** gray scale for surfaces, text and borders
  - Status only: green success `#007D00` · amber warning `#C54600` · red error `#CC0F35` · brand blue info
  - **Non-semantic categorical ramps** (Brick, Amber, Teal, Violet, Steelblue, Smoke, …) for data-viz
  - Backgrounds flat white / `#F7F8F9` — *no gradients in UI chrome*; the only gradient is inside the logo mark (light-blue → navy)
- **Typography** — Lato for UI, DM Mono for numbers. 1 rem = 16 px.
  - **Lato**, 7 weights
  - Headings = Lato **Medium** (H1 48 → H4 28); H5/H6 = **SemiBold**
  - Body = **Regular 16/1.5**; buttons = **Bold 16**
  - Nav mini-headings = Bold 11 uppercase
  - **DM Mono** for metrics and tabular numbers
- **Spacing** — roomy, grid-aligned, left-weighted.
  - Named scale `$spacing-xxsm (4)` → `xxhg (80)`
  - Workhorses: 8 / 12 / 16 / 20 / 24 / 32
- **Corner radius** — small and consistent.
  - Buttons & inputs **4px** (`rounded-sm`)
  - Cards & containers **8px** (`rounded-lg`)
  - Scale runs `xs 2 → xxlg 16`; nothing is fully pill-shaped except toggles/dots
- **Borders over shadows** — separate surfaces with hairlines, not elevation.
  - **1px hairline borders** `#CCD1D4`, divider `#DEE2E6`
  - Elevation when used is soft and low-contrast: `0 2px 4px rgba(0,0,0,.06)`
  - The collapsed sidebar uses a faint *directional* right-edge shadow
- **Cards** — white, 1px border, 8px radius, no/low shadow.
  - Internal padding 16–18px
  - Headers separated by a divider line
- **Hover / press** — step down the ramp; no motion tricks.
  - Primary: `500 → 600` (hover) → `700` (active)
  - Neutral buttons: `#5B6167 → #454B50 → #303539`
  - Subtle/ghost and table rows hover to **brand-50 `#EBF3F9`** (also the active-nav background)
  - Focus rings = brand-500 border + 3px brand-50 halo
  - No scale or bounce on press
- **Animation** — minimal and functional.
  - Short (\~120–160ms) ease transitions on background/width: sidebar collapse, button states
  - No decorative or looping motion
- **Imagery** — this is a data product; essentially **no photography**.
  - Visual interest comes from charts, metric widgets, status color and the logo mark
- **Transparency / blur** — rare.
  - Overlays (menus, modals) sit on solid white with a soft shadow
  - No heavy glassmorphism

---

## Iconography

- **Font Awesome 6 — Solid** is the primary icon set across the app (40+ instances in the source: `plus`, `chevron-down`, `check-circle`, `exclamation-circle`, etc.). Use it from CDN: `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css`. Icons render at 14–16px in buttons/links, 18–24px standalone, in neutral-600/700 or the relevant status color.
- **Custom "Arch tool" glyphs** mark the product modules. These two-tone (navy + blue) glyphs are the `icon-name` values of the **Icons** component: KPI Sets, Process Insights, React, Action Manager, Product Map, Factory Map, OEE, Change Request, Help, Contact Support, Support Center, Feedback — extracted directly from the Arch icon sheet and stored as PNGs in `assets/icons/`. (Re-attach the source Figma for vectors.)
- **No emoji** and no Unicode-symbol icons.
- **Logo.** The Arch mark is the **“A” peak** symbol with a blue→navy vertical gradient. `assets/arch-logo.svg` is the **direct SVG** (exact geometry extracted from the nav Figma), used at the top of the sidebar and as the collapsed-nav logo. The official brand lockups (from *Arch Identity and Logo 2025*) are now included as PNGs: `assets/arch-wordmark.png` (horizontal **ARCH** wordmark), `assets/arch-systems-lockup.png` (**ARCH Systems** lockup), and `assets/arch-sparkle.png` (the sparkle accent mark). **Use these official lockups; do not recreate the wordmark.**

---

## Components

Exported React component (available on `window.Test20260602_dc5014` via `components/bundle.js`):

- **Badge** — `components/Badge/`. Wraps `.afx-badge`; props `tone` (neutral/success/warning/error/info), `dot`, `iconLeft`. Text always renders UPPERCASE.

Everything else — buttons, inputs, alerts, tabs, toggle, checkbox/radio, cards, nav — ships as CSS-only classes in `components/bundle.css`; apply the `.afx-*` classes directly. Buttons are the token-driven system: `.afx-btn` + one `afx-v-*` variant + one `afx-btn--*` appearance. The Web App Template is a full app-shell prototype composed from all of these.

---

## Consuming this system (generated — do not edit)

- **Slides deck:** copy `project/fonts/Lato-Thin.ttf`, `project/fonts/Lato-ThinItalic.ttf`, `project/fonts/Lato-Light.ttf`, `project/fonts/Lato-LightItalic.ttf`, `project/fonts/Lato-Regular.ttf`, `project/fonts/Lato-Italic.ttf`, `project/fonts/Lato-Medium.ttf`, `project/fonts/Lato-MediumItalic.ttf`, `project/fonts/Lato-SemiBold.ttf`, `project/fonts/Lato-SemiBoldItalic.ttf`, `project/fonts/Lato-Bold.ttf`, `project/fonts/Lato-BoldItalic.ttf`, `project/fonts/Lato-Black.ttf` and `project/fonts/Lato-BlackItalic.ttf` to the same path under the deck’s `project/ds/<folder>/`, and name each in the deck’s faces; a deck loads no stylesheet or script of the system. Read colors and type from `project/tokens.json`.
- **Design canvas:** copy `project/tokens.css`, `project/components/bundle.css` and `project/components/bundle.js` in full, each to the same path under the canvas’s `project/ds/<folder>/` (`project/tokens.css` lands on `project/ds/<folder>/tokens.css`). Load the stylesheets in this order, before the script. `project/tokens.css` names these fonts by relative path: `project/fonts/Lato-Thin.ttf`, `project/fonts/Lato-ThinItalic.ttf`, `project/fonts/Lato-Light.ttf`, `project/fonts/Lato-LightItalic.ttf`, `project/fonts/Lato-Regular.ttf`, `project/fonts/Lato-Italic.ttf`, `project/fonts/Lato-Medium.ttf`, `project/fonts/Lato-MediumItalic.ttf`, `project/fonts/Lato-SemiBold.ttf`, `project/fonts/Lato-SemiBoldItalic.ttf`, `project/fonts/Lato-Bold.ttf`, `project/fonts/Lato-BoldItalic.ttf`, `project/fonts/Lato-Black.ttf` and `project/fonts/Lato-BlackItalic.ttf`. Copy each to the same path under the canvas’s `project/ds/<folder>/` too. The token values themselves are in `project/tokens.json`. `project/components/bundle.js` defines `window.Test20260602_dc5014`: mount a component with `<x-import component-from-global-scope="Test20260602_dc5014.<Comp>" …>`. To use one of this system’s components, copy, in full, every file of the system its preview page loads and every file its scripts fetch, each to the same path under the canvas’s `project/ds/<folder>/`. This row names the files every page loads; a row below names the rest for a component whose page names files beyond those: load a stylesheet or script among them as the page does, after this row’s files.
- **Alert** (`project/components/Alert/preview.html`) also loads `project/preview/card.css`.
- **Badge** (`project/components/Badge/preview.html`) also loads `project/preview/card.css`.
- **Button** (`project/components/Button/preview.html`) also loads `project/preview/card.css`.
- **Iconography** (`project/components/Iconography/preview.html`) also loads `project/preview/card.css` and the twelve glyph PNGs in `project/assets/icons/`.
- **Logo** (`project/components/Logo/preview.html`) also loads `project/preview/card.css`, `project/assets/arch-logo.svg`, `project/assets/arch-logo-flat.svg`, `project/assets/arch-logo-white.svg`, `project/assets/arch-sparkle.png`, `project/assets/arch-wordmark.png` and `project/assets/arch-systems-lockup.png`.
- **MetricWidget** (`project/components/MetricWidget/preview.html`) also loads `project/preview/card.css`.
- **SelectionControls** (`project/components/SelectionControls/preview.html`) also loads `project/preview/card.css`.
- **SidebarNav** (`project/components/SidebarNav/preview.html`) also loads `project/preview/card.css`.
- **Tabs** (`project/components/Tabs/preview.html`) also loads `project/preview/card.css`.
- **TextInput** (`project/components/TextInput/preview.html`) also loads `project/preview/card.css`.
