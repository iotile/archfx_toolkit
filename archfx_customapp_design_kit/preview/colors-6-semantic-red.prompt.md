# Red — usage notes

**Reserved for error or destructive action.** Use only where the element genuinely means error or destructive action: faults, failed runs, breached limits, delete and remove actions.

- Tokens: `var(--red-<step>)`. Full ramp 50–950.
- **Badge** recipe: bg 50 · border 200 · text 700.
- **Alert** recipe: bg 50 · border 200 · text 700 · icon **600**. Badge and alert steps differ — never assume they match.
- **Never** for category badges, tags, chart series, emphasis, accents, decoration, or non-destructive buttons. A red element must mean error or destructive action.
- For non-status colour use the 17 non-semantic families instead.
- Do not invent steps or adjust hex values; they come from the primitive palette spec.
