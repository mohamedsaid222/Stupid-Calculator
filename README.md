# Calculator (Archeology Edition)

Found this old calculator buried in my folders and decided to open it, mostly out of nostalgia. Five seconds later, it confidently told me `5 / 0 = Infinity`. Classic. Not quite math, more like accidental physics.

Figured I'd dust off the JS so it stops embarrassing itself without turning it into a whole framework rewrite.

## What was broken
- Dividing by zero spat out `Infinity` (and `0/0` gave `NaN`).
- Straight `eval()` on whatever ended up in the display.
- `substr()` because it was a different era.
- The `Empty!` timeout didn't care if you started typing again right away.

## Changes made
- Guarded results with `Number.isFinite()` and `Number.isNaN()` (`Cannot divide by 0` / `Undefined`).
- Normalized `÷`, `×`, and `−` and added a basic character check before evaluating.
- Swapped `eval()` for a strict `Function` call after sanitization (still a quick fix—a real parser is better if this ever grows).
- Switched `backspace` to `slice(0, -1)`.
- Tracked and cleared the `Empty!` timer on new input, and wiped error text when you start a fresh calculation.
