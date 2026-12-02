# Button

`.afx-btn` + one variant (`.afx-v-brand|neutral|error`) × one appearance (`.afx-btn--accent|filled|outlined|plain`), plus `--sm` for the 28px size.

The consumer provides a `<button>` with those classes, a sentence-case label and, optionally, a Font Awesome icon. Legacy modifiers `--primary` `--secondary` `--outline` `--ghost` `--error` still resolve but are not the system.

## Class recipe

`.afx-btn` + one `afx-v-*` (brand / neutral / error) + one `afx-btn--*` (accent / filled / outlined / plain), plus `--sm` for the 28px size. Medium (36px) is the default; Small (28px) is for dense tables and toolbars.

## Hierarchy

**Accent + Brand is the primary action** — one per view, the thing you want the user to do. **Outlined is for secondary actions** sitting beside it. Plain for tertiary or in-row actions; Error only for destructive ones.

## Icons

Optional and always paired with a label. Leading icon for the action itself (add, save, filter); trailing only for direction (next, external). Icon-only buttons are for dense toolbars and must carry an `aria-label`.

## Ramp

Hover and active step down the brand ramp — 500 → 600 → 700 for accent; outlined and plain pick up a 50 → 100 tint. Disabled is 50% opacity with `not-allowed`.
