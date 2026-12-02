import type * as React from "react";

/**
 * Badge — status/label pill.
 *
 * Badge text is ALWAYS uppercase: `.afx-badge` applies `text-transform`,
 * so pass normal sentence-case children and let the CSS transform them.
 *
 * Only use a semantic tone when the badge represents that status —
 * `success`, `warning` and `error` are reserved for real state. For
 * non-status labels use `neutral` (or `brand`/`info` for informational tags).
 */
export interface BadgeProps {
  /** Color tone. Maps to `.afx-badge--<tone>`. Semantic tones are for real status only. */
  tone?: "neutral" | "success" | "warning" | "error" | "brand" | "info";
  /** Show the leading status dot (`.afx-badge--dot`). */
  dot?: boolean;
  /** Font Awesome solid icon name (without the `fa-` prefix) before the label. */
  iconLeft?: string;
  /** Label text. Rendered uppercase by `.afx-badge`. */
  children?: React.ReactNode;
}

export declare function Badge(props: BadgeProps): JSX.Element;
