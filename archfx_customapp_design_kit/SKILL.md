---
name: archfx-design
description: Use this skill to generate on-brand custom apps, prototypes and mockups for ArchFX (Arch Systems' manufacturing-intelligence platform). Contains the design guidelines, colors, type, fonts, assets, templates and UI-kit components. Simplified for AI use — not the production ArchFX system.
user-invocable: true
---

**Start here:** read `DESIGN.md`, then **copy a folder out of `templates/` as your starting point** — never begin from a blank page. Copy the assets you reference; link `styles.css`.

If the user invokes this skill without other guidance, ask what they want to build, ask a few questions, and act as an expert designer who outputs static HTML the user can open.

> **Scope — custom apps only.** A deliberately simplified version of ArchFX Elements (flat CSS, no build step) so AI tools can reason about it reliably. Use it for custom apps, prototypes and mockups. **Never for production code in the real ArchFX webapp** — these components are not a match for production.

## Quick map

- `README.md` — product context, content voice, visual foundations, iconography, file manifest, caveats.
- `DESIGN.md` — the developer/AI-facing guidelines doc: principles, every token, component APIs, voice, do/don't. Versioned.
- `styles.css` — **single entry stylesheet**; `@import`s fonts + tokens + components in the right order.
- `colors_and_type.css` — the full primitive palette (23 families, 50–950), semantic aliases, type scale, spacing, radius, elevation + `.afx-*` type classes.
- `components.css` — buttons, inputs, badges, alerts, tabs, toggle, checkbox/radio, card.
- `fonts.css` — `@font-face` set for self-hosted Lato + DM Mono from Google Fonts.
- `fonts/` — Lato `.ttf` files (7 weights + italics) and `OFL.txt` (its license).
- `assets/` — `arch-logo.svg` (the "A" Mark), `arch-wordmark.png`, `arch-systems-lockup.png`, `arch-sparkle.png` (official lockups), `icons/` (Arch tool glyphs).
- `components/` — exported component sources (`NN-<Name>/` with `.jsx` + `.d.ts`) and the Components specimen cards.
- `preview/` — specimen cards for Brand, Type, Colors and Spacing.
- `index.html` — every card rendered on one browsable page (open in a browser).
- `templates/` — starting points to copy: `custom-app/` (Custom App shell on the light Arch host bar) and `webapp-archfx-only/` (interactive ArchFX app recreation: sidebar, top bar, KPI dashboard, table, insights, settings).
- `*.prompt.md` — per-card usage notes sitting beside a card. **Read the one next to any card or component you are about to work on.**

## Setup

Link `styles.css` alone, or `fonts.css` → `colors_and_type.css` → `components.css` in that order. Add Font Awesome 6 Solid from CDN for icons. Reference tokens (`var(--brand-500)`, `var(--space-md)`) and classes (`.afx-h2`, `.afx-btn--primary`) — never hardcode a value a token already covers.

## Non-negotiable rules

- **Aesthetic.** Clean industrial SaaS: white surfaces, 1px hairline borders over shadows, one hero color (brand blue `#026FB5`), roomy structured spacing. No gradients in UI chrome, no glassmorphism, no photography, no emoji.
- **Type.** Lato for UI, DM Mono for metrics and tabular figures. Those are the only two typefaces.
- **Semantic color.** Green, Gold and Red are **reserved for status** — success, warning, error. Never decorative, never for category badges, tags, chart series or accents. Use the 17 non-semantic families for categories, Brand/Brand Vivid for emphasis, Slate for neutral UI.
- **Badges.** Text is **always UPPERCASE** via `text-transform` on `.afx-badge` — author labels in sentence case. Use a semantic tone only for a real state; use the non-semantic families for categories, tags and filters.
- **Buttons.** `.afx-btn` + one variant (`afx-v-brand|neutral|error`) + one appearance (`afx-btn--accent|filled|outlined|plain`), plus `--sm` for 28px. Accent + brand is the single primary action per view; outlined is secondary; plain is tertiary; error is destructive only.
- **Alerts.** `Error` = the user is blocked or must act · `Warning` = it worked, with a caveat · `Success` = an action just finished · `Info` = context, no action needed · `Neutral` = a quiet system note. One alert at a time, at the top of the region it concerns; the most severe wins.
- **Status badges.** Static by default. Animate only while something is happening: **spin** an icon for work with an end (a fetch, a job), **pulse** a dot for a connection holding open. Drop the motion the moment it settles.
- **Layout.** Content max-width 1080px. Host bar 48px. Sidebar 240px expanded / 64px collapsed. Content ratios: full width, `1fr 3fr` (sidebar left) or `3fr 1fr` (rail right) — the narrow column holds **controls and secondary detail, never content**.
- **Logos.** Never recreate the mark or wordmark; use the supplied assets. Ratio is fixed — resize by setting one dimension and letting the other follow. Sidebar: **Mark** when collapsed, **ARCH Systems lockup** when expanded.
- **Casing.** Sentence case for body, labels and buttons ("Yes, delete"). Product names are title case ("Action Manager", "Process Insights"). ALL CAPS only for badges and `.afx-mini` nav headings / metric titles.
- **Dates.** ISO is the standard: `YYYY-MM-DD` in tables and exports, `DD Mon YYYY` in tight UI, `DD Month YYYY` in prose. 24-hour time. Relative labels for the last 3 days.
- **Copy.** Direct, calm, factual; no hype, no exclamation marks. Warnings suggest ("Consider", "Set"); errors command ("Enter", "Upload") and never blame the user.

`DESIGN.md` carries the detail behind all of the above — read it before writing anything user-facing.
