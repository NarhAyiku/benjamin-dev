# Project write-ups

What visitors see when they open "Read more". One file per project, named after
its GitHub repo. A project without a file shows its public GitHub README.

## Write for visitors

- Open like the others: logo, full name, tagline, links, then a big picture.
- Say what the project does for people.
- Keep it short: what it is, how it works, what it's built with.
- Leave out setup steps, settings, admin pages, task lists and work status.
- Only claim what the project does today.

`writeUps.test.ts` checks that every project has a write-up with working pictures
and no developer talk.

## Pictures

They live in `client/public/projects/`. Refresh them with
`python3 scripts/capture-projects.py`, which only opens pages anyone can see.
