status: open

# Robots behind the portrait, and no crash after updates

**Merging this updates the live site.**

## What visitors will see
- Two robots behind Benjamin, drawn in the same dots. They turn their heads to watch the cursor and bob gently.
- No more error on "Read more" in a tab that was open while the site was updated. The page refreshes itself instead.

## Under the hood
- The robots are simple 3D shapes rendered by `scripts/generate-bots.py`, about 30 KB in total.
- They stay still for visitors who turn off animations.
- The refresh happens at most once every 30 seconds, so a missing file can't cause a loop.

## Test plan
- [x] Types, tests and the production build pass
- [x] `pnpm check:site` passes, including every project link
- [x] Browser run at five widths with no errors, and all seven carousel "Read more" windows
- [x] Missing-file test: crashed before the fix, recovers after it
- [ ] Try it on a real phone
