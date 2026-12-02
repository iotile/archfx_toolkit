# SidebarNav

Grouped links with an active state — the ArchFX webapp shell (240px expanded, 64px collapsed), not custom apps.

The consumer provides the groups, each with a short heading and its links (icon + label), and which link is active. It is composed from tokens in the card's own markup; there is no `.afx-*` class for it.

## Structure

Group links under a short `.afx-mini` heading in caps. Groups are product areas, not page types. Keep each group to roughly three to seven links.

## Active state

Exactly one link is active: brand-50 background, brand-700 icon and label, semibold. Hover is neutral-50. Collapsed, the sidebar shows icons only — every link needs one.
