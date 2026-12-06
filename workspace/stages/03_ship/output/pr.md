status: open

# Black and white site with a dithered portrait

**Merging this updates the live site.** It includes the launch fixes from #2, so this is the only pull request to merge. It replaces #3 and #4.

## What visitors will see
- Benjamin's portrait in black and white dots, in the style of the Select26 speakers.
- A black and white site. Only the project screenshots have colour.
- Four projects in a clean grid with full-colour screenshots, then the rest as a list.
- One page, with `/work`, `/about` and `/contact` as real addresses.
- A large email address with a copy button.
- Everything from #2: working links, real page title and share image, a lighter page and patched packages.

## Under the hood
- If GitHub is down or rate-limited, the page uses a saved project list. Refresh it with `python3 scripts/save-projects.py`.
- `pic.jpeg` is removed because it showed other people. It is still in the repo's history.

## Test plan
- [x] Types, tests and the production build pass
- [x] `pnpm check:site` passes, including every project link
- [x] Browser run at five widths, with no console errors
- [ ] Open the preview on a real phone
