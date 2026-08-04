# Brand logo — usage notes

**Never recreate the mark or wordmark.** Use the supplied asset files:

- `assets/arch-logo.svg` — the "A" peak **Mark** (blue→navy gradient, exact geometry from Figma).
- `assets/arch-wordmark.png` — horizontal **ARCH** wordmark.
- `assets/arch-systems-lockup.png` — the **ARCH Systems** lockup (175×33, ratio ≈5.3:1).
- `assets/arch-sparkle.png` — the sparkle accent mark.

"Recreate" = redraw as SVG paths, build from CSS shapes, set as live text in Lato, substitute an icon glyph, or trace from a screenshot. All forbidden, even if the result looks close.

## Scaling — ratio is absolute

- Resizing is fine. **Aspect ratio must never change.**
- Set ONE dimension, let the other follow: `height: 26px; width: auto`.
- Never set width and height independently. Never `transform: scale(x,y)` with x≠y, `skew`, `rotate`, or `object-fit: fill`.
- Stretching, squashing and skewing a logo are all defects, not style choices.

## Sidebar rule (two states)

- Sidebar **collapsed** → **Mark** only (`arch-logo.svg`).
- Sidebar **expanded** → **ARCH Systems lockup** (`arch-systems-lockup.png`).

Implemented in `ui_kits/archfx-app/Sidebar.jsx`. Keep both branches.

## Other constraints

- The logo's blue→navy gradient is the **only** gradient permitted in the system. Never add gradients to UI chrome.
- Never recolour, invert, outline, or add shadows/effects to any lockup.
- These assets are **not reversed versions**. If a dark background is needed, ask for an official reversed asset — do not invert these.

## Not captured — ask, don't guess

- **Minimum clear space** is not specified in this design system. Do not invent a value; ask for the official spec.
