# Badge — usage notes

## Casing
Text is **always UPPERCASE**, applied by `text-transform` on `.afx-badge`. **Author children in sentence case** and let CSS transform them — never type labels in caps in the markup. Sanctioned exception to the system's sentence-case rule (along with `.afx-mini`).

## Tone
Use a semantic tone **only when the badge reports a real state**:

- `success` — genuinely good (passing, healthy, resolved).
- `warning` — drifting, near a threshold, needs review.
- `error` — fault, failure, breached limit.

Everything else — categories, types, informational labels — uses `neutral`, `brand`, or `info`. Never green/gold/red decoratively.

## Recipes — badge only
These are the **badge** values from the Figma spec. Alerts use the same families but **different steps** — do not copy these into an alert.

| Tone | bg | border | text |
|---|---|---|---|
| neutral | slate-100 | slate-200 | slate-700 |
| success | green-50 | green-200 | green-700 |
| warning | gold-100 | gold-300 | gold-900 |
| error | red-50 | red-200 | red-700 |
| brand / info | brand-50 | brand-200 | brand-700 |

**Categorical badges** (the 17 non-semantic families): bg = step **100**, text = step **700**, border = **1px in the same colour as the bg** — the border still exists, it is just invisible. Do not write `border: none`; box dimensions must match the bordered tones.

Border contrast is what separates the two kinds: the five tones above (including `neutral`) have a **contrasting** border; the 17 categorical families do not.

## Form
Pill radius, 24px tall, 11px Lato, 1px border, optional Font Awesome icon left. One or two words. Prefer `iconLeft` over the legacy `dot` modifier.
