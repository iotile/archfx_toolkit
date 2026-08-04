// Badge — ArchFX design-system status/label pill.
// Cosmetic wrapper over the `.afx-badge` component classes (see components.css).
// Text is always rendered UPPERCASE by `.afx-badge`; pass sentence-case children.
// Semantic tones (success / warning / error) are reserved for real status —
// use `neutral`, `brand` or `info` for non-status labels.
export function Badge({ tone = "neutral", dot = false, iconLeft, children }) {
  const className = [
    "afx-badge",
    `afx-badge--${tone}`,
    dot ? "afx-badge--dot" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={className}>
      {iconLeft ? <i className={`fa-solid fa-${iconLeft}`} aria-hidden="true" /> : null}
      {children}
    </span>
  );
}
