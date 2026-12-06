status: open

# Launch fixes and a folder-based workflow

**Merging this deploys the live site**, because Vercel is connected to this repo.

## What visitors will notice
- The GitHub buttons that led to 404 pages are gone. inkwave and Loadpro are private repos, so they now show only their live sites.
- rinamas.com and drillcorpresources now have live links and previews.
- Coursework and the profile repo no longer appear in the project list.
- The About page counts real projects instead of showing "15+ shipped to production" and similar numbers.
- The browser tab, search results and shared links show Benjamin's name, a description and an image.
- Phones no longer scroll sideways, and images inside project READMEs load.

## Under the hood
- HTML went from 359 KB to 2 KB, and first-load script from 411 KB to 143 KB gzipped.
- Production package advisories went from 92 (1 critical, 23 high) to 3 (1 moderate, 2 low).
- `AGENTS.md` and `workspace/` describe how changes get made: brief, build, ship, with a check after each. The four outdated design and architecture docs moved to `workspace/_archive/`.

## Test plan
- [x] Types, 48 tests and the production build pass
- [x] `pnpm check:site` passes, including every project link
- [x] Browser run at 320, 768, 1024 and 1440 px, with no console errors
- [x] The serverless bundle returns the project list
- [ ] Open the Vercel preview on a phone
- [ ] Confirm the 7 projects shown are the right ones

## Known limit
If GitHub is down, live links that come from a repo's homepage field disappear until it is back, because the database cache doesn't store that field.
