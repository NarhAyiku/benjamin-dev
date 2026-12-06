status: open

# Elevated black and lavender design

This is one of two redesigns. **Merge this or the green ASCII version, not both**, and merge the launch fixes (#2) first. Once it reaches main, it changes the live site.

## What visitors will see
- The same glowing card, grid, lavender and "Hey, I'm Benjamin", now with his portrait drawn in real text characters. His cap breaks out of the top of the card.
- Move the cursor over the portrait and it's written in his project names.
- "Excavators, audiobooks, phone calls and oil rigs", with real screenshots, instead of "Building Digital Experiences".
- One page, with `/work`, `/about` and `/contact` as real addresses.
- A large email address with a copy button, instead of a form that only opened the visitor's mail app.

## Under the hood
- If GitHub is down or rate-limited, the page uses a saved project list. Refresh it with `python3 scripts/save-projects.py`.
- The README pop-up's text styles now load.

## Test plan
- [x] Types, 53 tests and the production build pass
- [x] Browser run at five widths, with no console errors
- [ ] Open the preview on a real phone
- [ ] Benjamin is happy with his portrait being public
