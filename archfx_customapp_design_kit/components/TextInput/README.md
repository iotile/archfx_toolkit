# TextInput

`.afx-field` > `.afx-label` + `.afx-input` (+ `.afx-input--error`) + `.afx-help` (+ `--error`).

The consumer provides the label, the input with its value or placeholder, and optional helper or error text. Focus = brand-500 border + 3px brand-50 halo.

## Anatomy

`.afx-field` wraps a `.afx-label`, the `.afx-input`, and optional `.afx-help`. Labels sit above the field in sentence case — never use the placeholder as the label.

## Placeholders and help

Placeholder shows an example of a valid value ("e.g. SMT Line 3"), not an instruction. Helper text explains the constraint before the user hits it.

## Errors

On error the border turns red and the helper text is replaced by what to do: "Enter a line name". State the fix, not the failure.
