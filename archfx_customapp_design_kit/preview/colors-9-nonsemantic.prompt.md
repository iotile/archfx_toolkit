# Non-semantic colours — usage notes

17 families for **categories, tags, chart series and data-viz** — anything needing to be distinguishable without implying a state.

- Badge recipe: bg = step **100**, text = step **700**, border = **1px in the same colour as the bg** (present but invisible — do not write `border: none`).
- Labels on this card are **sentence case on purpose**: these are specimen swatches, not badges. The always-uppercase rule belongs to `.afx-badge`, not here.
- **Read colours from tokens** (`var(--aqua-100)`, `var(--aqua-700)`). Never hardcode hex on this card — it once shipped a transposed Aqua value (`#CEF0F1` for `#CEEFF1`) because the swatches were literals.
- Never substitute a semantic family (Green, Gold, Red) for a categorical one.
- **Smoke** is missing its 950 step. Every other family runs 50–950.
