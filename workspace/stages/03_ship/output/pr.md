status: open

# Add MDCS to the projects

**Merging this updates the live site.** It includes the black and white redesign from #5, so you can merge #5 first or merge only this one.

## What visitors will see
- MDCS with a picture, a short title and "Turns photos of old Ghanaian books into text you can edit".
- Links to the code and "Read more". There is no live link, because Render has suspended the MDCS site.
- The plain project list beside the fifth picture, so the grid has no gap.
- Short project names at the top of every "Read more" window.

## When the MDCS site is back
Set its address as the website on the MDCS GitHub repo. The "Open the site" link then appears by itself. Update the Status section in its `content/projects/` file too.

## Test plan
- [x] Types, 53 tests and the production build pass
- [x] `pnpm check:site` passes, including every project link
- [x] Browser run at six widths, with no console errors
- [ ] Look at the MDCS picture and line on the preview
