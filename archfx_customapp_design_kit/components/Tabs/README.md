# Tabs

`.afx-tabs` > `.afx-tab` (+ `.afx-tab--active`) for the secondary underline row; the primary segmented row is shown in the card's own markup.

The consumer provides the tab labels, which one is active, and the click handling that switches the view.

## Primary vs secondary

**Primary** is a segmented container with hairline dividers — use it for the main view switch on a page. **Secondary** is an underline row — use it for sections within a view already framed by primary tabs. Never two primary rows on one page.

## Behavior

Tabs switch views; they never submit or navigate away. Labels are sentence case, one or two words, and the set stays stable — disable a tab rather than hiding it.
