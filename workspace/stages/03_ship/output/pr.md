status: open

# Add MDCS and GENGLOBAL to the projects

**Merging this updates the live site.** It includes the black and white redesign from #5 and the README change from #7. #7 is already merged. After this one, you can close #5 and #2.

## What visitors will see
- **MDCS Manuscript Digitization:** "Turns photos of old Ghanaian books into text you can edit", with a picture and a code link. There is no live link, because Render has suspended its site.
- **GENGLOBAL Ghana Limited:** "One-stop partner for procurement, construction and general services", with a picture and a link to genglobalghana.com. There is no code link, because its repo is private.
- Six pictures in a clean grid, then the rest as a list.
- Short project names at the top of every "Read more" window.

## When the MDCS site is back
Set its address as the website on the MDCS GitHub repo. The "Open the site" link then appears by itself. Update the Status section in its `content/projects/` file too.

## Test plan
- [x] Types, 59 tests and the production build pass
- [x] `pnpm check:site` passes, including every project link
- [x] Browser run at six widths, with no console errors
- [ ] Look at the MDCS and GENGLOBAL pictures and lines on the preview
