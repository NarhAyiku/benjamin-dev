# benjamin-dev

Personal developer portfolio for **Ayiku Narh** (BlAcQW) — a terminal-themed, dark-mode site that auto-syncs projects from GitHub and renders each README on demand.

**Live**: [benjamin-dev-pink.vercel.app](https://benjamin-dev-pink.vercel.app)
**Repo**: [NarhAyiku/benjamin-dev](https://github.com/NarhAyiku/benjamin-dev)

## Overview

A single-page portfolio built as a fullstack TypeScript app. The frontend is a Vite + React SPA with a retro terminal window aesthetic (lavender accent on a dark charcoal base). The backend is an Express + tRPC server that:

- Pulls all public repos from GitHub (`NarhAyiku`) on every visit
- Merges them with a hand-curated list of **featured projects** that live under different orgs
- Lazy-fetches each project's README from the GitHub API, falls back to a DB cache, and finally to local markdown under [`content/projects/`](content/projects)
- Generates live screenshots for deployed projects via Microlink so every card has a real preview instead of a generic placeholder

The same Express app runs three ways:

1. **Local dev**: `pnpm dev` → `tsx watch` with Vite middleware for HMR
2. **Local prod**: `pnpm start` → `node dist/index.js` against the static build
3. **Vercel serverless**: [`api/index.ts`](api/index.ts) re-exports the pre-bundled `createApp` as a default handler; the edge serves the static Vite build from `dist/public`

## Tech Stack

- **Frontend**: React 19, Vite, Tailwind, shadcn/ui, Lucide icons
- **Backend**: Express, tRPC, Zod, Drizzle ORM (MySQL)
- **Data**: GitHub REST API for repos + READMEs, Microlink API for live screenshots
- **Build**: esbuild (server bundle), Vite (client bundle)
- **Deploy**: Vercel serverless (function + edge static)
- **Language**: TypeScript end-to-end, shared types between server and client

## Key Features

- **Auto-synced projects** — every page visit fetches live GitHub data with a DB fallback; no manual redeploy needed when you ship a new repo
- **Featured projects registry** — curated projects from other orgs (e.g. Ikieguy-Softwaree) are prepended to the list with a "Featured" badge and their own live links
- **README modal** — click any card to read the project's full README in-place, rendered from GitHub with a cached fallback
- **Live screenshots** — Microlink generates per-project site previews on the card, so deployed projects get a real screenshot and non-deployed ones get a stable generative placeholder
- **ASCII self-portrait** — rendered into the terminal window header via a Python/ImageMagick pipeline under [`scripts/`](scripts)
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
content/projects/         Local README fallbacks (one per repo name)
scripts/                  ASCII portrait generation tooling
workspace/                How changes get made: stages, decisions, checks (start at AGENTS.md)
```

## Deploy Notes

The Vercel build produces **two** server bundles from the same `server/_core/index.ts` entry:

- `dist/index.js` — full bundle used by `pnpm start`
- `dist/vercel.js` — built with `--define:process.env.NODE_ENV="production" --define:process.env.VERCEL="1"` so esbuild's constant folder can eliminate the dev/static branches and their lazy `./vite` imports. This is critical: without it, the serverless cold start tries to `require('vite')` → `rollup` → `@rollup/rollup-linux-x64-gnu`, which isn't present in Vercel's sandbox and crashes the function.

Rewrites in [`vercel.json`](vercel.json) route `/api/trpc/*` and `/api/oauth/callback` to the serverless function; everything else is served statically.

## License

MIT
