# Project Fallback Docs

Curated markdown documentation for projects listed on the terminal portfolio.

## How it works

When a visitor clicks a project card on the portfolio, the server tries to
fetch the README in this order:

1. **Live GitHub README** — `GET /repos/NarhAyiku/{name}/readme`
2. **Database cache** — last persisted README for that project
3. **Local curated fallback** — `content/projects/{name}.md` (this directory)

The file name must match the **exact GitHub repo name** (case-sensitive),
with the `.md` extension.

## Template

```markdown
# Project Name
> One-line tagline

## Overview
What the project is and why it exists.

## Tech Stack
- Language / framework
- Key libraries

## Key Features
- Bullet list of what it does

## Status
Active / Paused / Archived — short sentence on where it is.

## Links
- GitHub: https://github.com/NarhAyiku/project-name
```

## Adding a new fallback

1. Create `content/projects/{exact-repo-name}.md` using the template above.
2. Commit and redeploy. No code changes needed — the server picks it up at
   request time.
3. If the project gets a real README on GitHub later, the live fetch takes
   precedence automatically.
