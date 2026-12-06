<div align="center">

<img src="client/public/projects/benjamin-dev/badge.webp" alt="Benjamin Narh logo" width="96">

# Benjamin Narh

**AI and software engineer in Accra, Ghana.**

<br>

<img src="client/public/projects/benjamin-dev/home.webp" alt="The home page of this site, with a portrait made of dots" width="100%">

</div>

## A portrait made of dots

This is the site you're on. My photo is redrawn as thousands of small dots. Move your cursor over it and they scatter like sand, then spring back.

## Easy to read on a phone

<img src="client/public/projects/benjamin-dev/phones.webp" alt="The home page, projects and contact details on a phone" width="100%">

Everything is black and white except the projects.

**Built with** React, TypeScript and Tailwind CSS.

<br>

<details>
<summary><b>Under the hood</b> (for developers)</summary>

<br>

## Overview

A single-page portfolio built as a fullstack TypeScript app. The frontend is a Vite + React SPA in black and white, with a dithered portrait. The backend is an Express + tRPC server that:

- Pulls all public repos from GitHub (`NarhAyiku`) on every visit
- Merges them with a hand-curated list of **featured projects** that live under different orgs
- Shows each project's write-up from [`content/projects/`](content/projects), or its public GitHub README if it has none

The same Express app runs three ways:

1. **Local dev**: `pnpm dev` → `tsx watch` with Vite middleware for HMR
2. **Local prod**: `pnpm start` → `node dist/index.js` against the static build
3. **Vercel serverless**: [`api/index.ts`](api/index.ts) re-exports the pre-bundled `createApp` as a default handler; the edge serves the static Vite build from `dist/public`

## Tech Stack

- **Frontend**: React 19, Vite, Tailwind, shadcn/ui, Lucide icons
- **Backend**: Express, tRPC, Zod, Drizzle ORM (MySQL)
- **Data**: GitHub REST API for repos + READMEs
- **Build**: esbuild (server bundle), Vite (client bundle)
- **Deploy**: Vercel serverless (function + edge static)
- **Language**: TypeScript end-to-end, shared types between server and client

## Key Features

- **Auto-synced projects** — every page visit fetches live GitHub data with a DB fallback; no manual redeploy needed when you ship a new repo
- **Featured projects registry** — curated projects from other orgs (e.g. Ikieguy-Softwaree) are prepended to the list with a "Featured" badge and their own live links
- **Project pages** — "Read more" opens a write-up made for visitors. Refresh its pictures with `python3 scripts/capture-projects.py`
- **Project screenshots** — stored in [`client/public/shots/`](client/public/shots) and matched to repos in `projectDetails.ts`
- **Dithered portrait** — four greys in fine dots that scatter under the cursor; rebuild it with `python3 scripts/generate-portrait.py PHOTO`
- **Robots** — two 3D robots behind the portrait that turn to watch the cursor; rebuild them with `python3 scripts/generate-bots.py`
- **Project carousel** — drag, swipe, arrows or autoplay; any project with a `shot` in `projectDetails.ts` becomes a slide
- **liveUrl overrides** — projects whose GitHub `homepage` field isn't set can still advertise a deployed site via [`server/featuredProjects.ts`](server/featuredProjects.ts)

## Quick Start

```bash
# install
pnpm install

# dev (Vite HMR + tRPC server on the same port)
pnpm dev

# typecheck
pnpm check

# after a build: metadata, page weight and every project link
pnpm check:site

# prod build (two bundles: dist/index.js for node, dist/vercel.js for serverless)
pnpm build

# local prod (node)
pnpm start
```

Optional env vars:

- `GITHUB_TOKEN` or `GH_TOKEN` — classic PAT with `public_repo` scope. Without this, the server is rate-limited to 60 GitHub API requests per hour per IP, which Vercel's shared pool exhausts quickly.
- `DATABASE_URL` — MySQL connection string for the README cache. The server degrades gracefully to the local `content/projects/*.md` fallbacks if unset.

## Repository Layout

```
api/                      Vercel serverless entrypoint (re-exports createApp)
client/                   Vite + React SPA
  src/components/sections About, Projects, Contact
  src/components          TerminalWindow, ProjectReadmeDialog, ui/*
  src/pages               Home
server/                   Express + tRPC backend
  _core/index.ts          createApp factory shared by dev/prod/serverless
  _core/vite.ts           Dev-only Vite middleware (lazy-imported)
  featuredProjects.ts     Curated projects + liveUrl overrides
  github.ts               GitHub API client
  routers.ts              tRPC app router
  db.ts                   Drizzle ORM + README cache
shared/                   Types and constants shared by client and server
content/projects/         Write-ups for visitors (one per repo name)
scripts/                  Portrait generator, saved project list
workspace/                How changes get made: stages, decisions, checks (start at AGENTS.md)
```

## Deploy Notes

The Vercel build produces **two** server bundles from the same `server/_core/index.ts` entry:

- `dist/index.js` — full bundle used by `pnpm start`
- `dist/vercel.js` — built with `--define:process.env.NODE_ENV="production" --define:process.env.VERCEL="1"` so esbuild's constant folder can eliminate the dev/static branches and their lazy `./vite` imports. This is critical: without it, the serverless cold start tries to `require('vite')` → `rollup` → `@rollup/rollup-linux-x64-gnu`, which isn't present in Vercel's sandbox and crashes the function.

Rewrites in [`vercel.json`](vercel.json) route `/api/trpc/*` and `/api/oauth/callback` to the serverless function; everything else is served statically.

## License

MIT

</details>
