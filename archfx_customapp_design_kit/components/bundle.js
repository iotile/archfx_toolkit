/* @ds-bundle: {"format":4,"namespace":"Test20260602_dc5014","components":[{"name":"Badge","sourcePath":"components/02-Badge/Badge.jsx"}],"sourceHashes":{"build-standalone.js":"440374bd1faf","components/02-Badge/Badge.jsx":"04afa567cc55"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.Test20260602_dc5014 = window.Test20260602_dc5014 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// build-standalone.js
try { (() => {
// Builds _standalone-index.html — the offline catalog of every @dsCard in this
// design system, flattened into one page (iframes cannot be inlined by the
// bundler, so each card's body is scoped under a per-card class instead).
// Run through run_script; then bundle with super_inline_html.
})(); } catch (e) { __ds_ns.__errors.push({ path: "build-standalone.js", error: String((e && e.message) || e) }); }

// components/02-Badge/Badge.jsx
try { (() => {
// Badge — ArchFX design-system status/label pill.
// Cosmetic wrapper over the `.afx-badge` component classes (see components.css).
// Text is always rendered UPPERCASE by `.afx-badge`; pass sentence-case children.
// Semantic tones (success / warning / error) are reserved for real status —
// use `neutral`, `brand` or `info` for non-status labels.
function Badge({
  tone = "neutral",
  dot = false,
  iconLeft,
  children
}) {
  const className = ["afx-badge", `afx-badge--${tone}`, dot ? "afx-badge--dot" : ""].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("span", {
    className: className
  }, iconLeft ? /*#__PURE__*/React.createElement("i", {
    className: `fa-solid fa-${iconLeft}`,
    "aria-hidden": "true"
  }) : null, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/02-Badge/Badge.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

})();
