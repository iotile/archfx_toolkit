// Builds _standalone-index.html — the offline catalog of every @dsCard in this
// design system, flattened into one page (iframes cannot be inlined by the
// bundler, so each card's body is scoped under a per-card class instead).
// Run through run_script; then bundle with super_inline_html.
