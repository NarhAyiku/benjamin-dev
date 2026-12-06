status: open

# Visitor pages for every project

**Merging this updates the live site.**

## What visitors will see
- "Read more" on all ten projects now works like the RINAMAS one: a picture, what it does for people, how it works.
- No setup steps, settings, admin pages or task lists.
- A cleaner window on phones.
- "inkwave" is now "Bookwave", the name on the product itself. The food app is "VS Bites", as on its logo.

## Under the hood
- Pages live in `content/projects/` and are shown before any GitHub README.
- Refresh the pictures with `python3 scripts/capture-projects.py`.

## Test plan
- [x] Types, 80 tests and the production build pass
- [x] `pnpm check:site` passes, including every project link
- [x] All ten windows opened on phone and desktop sizes
- [ ] Confirm the names "Bookwave" and "VS Bites"
