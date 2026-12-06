status: open

# Moving portrait and project carousel

**Merging this updates the live site.**

## What visitors will see
- A finer, cleaner portrait of Benjamin, cut out on black.
- Move the mouse over him: his dots scatter like sand and spring back, and he leans towards the cursor. Tiny specks drift behind him, with no glow.
- Projects in a carousel. It moves every 5 seconds and can be dragged, swiped, clicked or paused. Hovering holds it.

## Under the hood
- Visitors who turn off animations get a still portrait and a carousel that only moves when asked.
- The animations stop when they're off screen or finished.
- Any project with a `shot` in `projectDetails.ts` becomes a slide.

## Test plan
- [x] Types, tests and the production build pass
- [x] `pnpm check:site` passes, including every project link
- [x] Browser run at five widths, with no errors and about 60 frames per second
- [ ] Try it on a real phone
