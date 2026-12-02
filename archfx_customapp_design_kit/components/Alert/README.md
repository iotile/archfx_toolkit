# Alert

`.afx-alert` + severity; `.afx-alert__icon` / `__title` / `__body`.

The consumer provides the severity modifier (`--success`, `--warning`, `--error`, `--info`, `--neutral`), a Font Awesome icon, a title and a body.

```html
<div class="afx-alert afx-alert--warning">
  <i class="fa-solid fa-triangle-exclamation afx-alert__icon"></i>
  <div><div class="afx-alert__title">Warning alert</div><div class="afx-alert__body">Reflow zone 4 trending above recipe.</div></div>
</div>
```

## Choosing a level

**Error** means the user is blocked or must act. **Warning** means it worked, with a caveat worth knowing. **Success** confirms an action just finished. **Info** is context the user did not ask for and need not act on. **Neutral** is a quiet system note.

## Writing

Title states the condition; body states the impact and the next step. Warnings suggest ("Consider", "Set"); errors command ("Enter", "Upload") and never blame the user.

## Placement

At the top of the region the message concerns — not floating over the page. One alert at a time; the most severe wins.
