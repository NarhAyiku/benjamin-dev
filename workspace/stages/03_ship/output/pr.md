status: open

# Keep MDCS on the site, add EventSync and correct V's Bites

**Merging this updates the live site.**

## What visitors will see
- **MDCS:** back on the site. It disappeared when its repo went private. The code link shows only while the repo is public.
- **EventSync:** "Event pages, registration and QR tickets for Ghana", with a picture and a link to the live site. There is no code link, because its repo is private.
- **V's Bites:** the food app's own name instead of "V&S Bites", and the line "Food ordering app for campus deliveries".

## Also changed
- The V's Bites write-up now lists only what the app does today.
- Two write-ups for repos that visitors can't open are gone.

## Test plan
- [x] Types, 61 tests and the production build pass
- [x] `pnpm check:site` passes, including every project link
- [x] Browser run at six widths, with no console errors
- [ ] Confirm the name "V's Bites"
