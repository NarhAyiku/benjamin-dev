pass

# Launch fixes and the folder workflow

done-or-ask: `done` (reserved: no, scripts: yes, evidence: yes)

1. **Workspace:** `links.py` found 0 broken links. A fresh agent found its way from `AGENTS.md`; the gaps it reported are fixed.
2. **Private repo links:** every project link in [site-report.md](site-report.md) returns 200.
3. **Metadata:** title, description, share image and icon pass in the site report.
4. **Page weight:** HTML went from 359 KB to 2 KB, and first-load script from 411 KB to 143 KB gzipped.
5. **Project feed:** 48 tests pass, with 100% coverage on `projectList.ts` and `readmeLinks.ts`.
6. **Stats:** About shows 5 live sites, 7 projects and 3 languages, matching the Projects page.
7. **Packages:** `pnpm audit --prod` went from 92 advisories (1 critical, 23 high) to 3 (1 moderate, 2 low).
8. **Phones and READMEs:** no sideways scrolling or console errors at 320, 768, 1024 and 1440 px. All 7 READMEs open, and their images load.

Known limit: the database cache doesn't store homepages, so if GitHub is down, the live links that come from GitHub disappear until it is back.
