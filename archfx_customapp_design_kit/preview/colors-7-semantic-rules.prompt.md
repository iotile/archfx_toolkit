# Semantic colour rules — usage notes

Green, Gold and Red **carry meaning** — they report *state*. Using one decoratively makes the interface lie: a green tag on a category reads as "healthy"; a red accent reads as "fault".

## Permitted, with badge recipes
- **Green** — success: passing checks, healthy assets, resolved actions, positive deltas. Badge: bg 50 · border 200 · text 700.
- **Gold** — warning: drifting metrics, approaching thresholds, needs review. Badge: bg 100 · border 300 · text 900. The only yellow with meaning.
- **Red** — error and destructive: faults, failures, breached limits, delete/remove. Badge: bg 50 · border 200 · text 700.

Alert steps differ from badge steps in every family. Check `components.css` rather than assuming.

## Never use them for
Category badges · tags and labels · chart series · non-destructive buttons · emphasis, highlights or accents · brand expression.

## Use instead
17 non-semantic families for categories/tags/data-viz · Brand or Brand Vivid for emphasis · Slate for neutral UI.

## Warning vs error (copy)
- **Warning** = does NOT block work. Format: "[What's incomplete]. [What this means]. [Suggested action]." Suggestive verbs (Consider, Assign, Set, Select, Review). Avoid Must / Required / Immediately / Please. Icon `triangle-exclamation`. Two to three sentences max.
- **Error** = blocks work. Format: "[Problem]. [Action to resolve]." Imperative verbs (Enter, Select, Upload, Stop, Correct, Remove). No jargon. Never blame the user. Icon `exclamation-circle`.
- Place either as close to the relevant element as possible; add a page-level summary when there are several.
