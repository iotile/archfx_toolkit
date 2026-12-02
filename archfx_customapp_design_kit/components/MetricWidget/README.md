# MetricWidget

OEE, UPH and yield with a status bar.

The consumer provides the title and one row per measure: a status color, the value and the unit or measure name. It is composed from tokens in the card's own markup; there is no `.afx-*` class for it.

## Anatomy

Title in `.afx-mini` caps, then one row per measure: a status bar, the value in DM Mono, and the unit or measure name small and muted. Value leads, unit trails.

## Status bar

Reads as performance against target — green on target, gold at risk, red off target. Brand blue is the neutral choice for a measure with no target. Use tokens, never hex.
