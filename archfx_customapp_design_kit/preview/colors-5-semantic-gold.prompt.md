# Gold — usage notes

**Reserved for warning.** Use only where the element genuinely means warning: drifting metrics, approaching thresholds, items needing review.

- Tokens: `var(--gold-<step>)`. Full ramp 50–950.
- **Badge** recipe: bg 100 · border 300 · text 900.
- **Alert** recipe: bg 100 · border 300 · text 900 · icon 900. Badge and alert differ only in text step here; never assume they match in other families.
- **Never** for category badges, tags, chart series, emphasis, accents, decoration, or non-destructive buttons. A gold element must mean warning.
- For non-status colour use the 17 non-semantic families instead.
- Do not invent steps or adjust hex values; they come from the primitive palette spec.
