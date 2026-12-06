status: open

# ASCII portrait redesign

This is one of two redesigns. **Merge this or the lavender version, not both**, and merge the launch fixes (#2) first. Once it reaches main, it changes the live site.

## What visitors will see
- Benjamin's portrait, drawn in real text characters. It prints line by line, then the photo's colours come in. Move the cursor over it and it's written in his project names.
- A command line that works: try `show rinamas`, `email` or `help`. Every command also has a button or link.
- One page instead of four tabs, with `/work`, `/about` and `/contact` as real addresses.
- Real project screenshots, stored with the site.
- An email address with a copy button, instead of a form that only opened the visitor's mail app.

## Under the hood
- If GitHub is down or rate-limited, the page uses a saved project list. Refresh it with `python3 scripts/save-projects.py`.
- The portrait comes from `scripts/generate-portrait.py`. It includes only Benjamin, not the other people in the photo.
- The old ASCII files moved to `workspace/_archive/ascii-v1/`.

## Test plan
- [x] Types, 68 tests and the production build pass
- [x] `pnpm check:site` passes
- [x] Browser run at six widths, plus a layout check in Firefox and WebKit
- [ ] Open the preview on a real phone
- [ ] Benjamin is happy with his portrait being public
