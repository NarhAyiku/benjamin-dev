# benjamin-dev
> My personal developer portfolio — a terminal-themed, auto-syncing site built on React + Vite + tRPC + Express, deployed serverless on Vercel.

**Live**: [benjamin-dev-pink.vercel.app](https://benjamin-dev-pink.vercel.app)
**Repo**: [NarhAyiku/benjamin-dev](https://github.com/NarhAyiku/benjamin-dev)

## Overview

This is the site you're reading right now. Every project card you see is pulled live from my GitHub on each visit, merged with a hand-curated featured list, and rendered inside a custom terminal-window shell. Click any card and the README loads in a modal — straight from GitHub, with a database cache and local markdown fallback so it never goes blank.

I built it as a fullstack TypeScript app instead of a static site so the project list, READMEs, and live screenshots stay fresh without a manual redeploy every time I ship a new repo.

## Tech Stack

- **Frontend**: React + Vite, Tailwind, shadcn/ui, Framer Motion
- **Backend**: Express + tRPC + Zod, shared types end-to-end
- **Data**: GitHub REST API for repos/READMEs, Microlink for live screenshots
- **DB**: Drizzle ORM + MySQL (README cache, graceful fallback to local markdown)
- **Build**: esbuild (server) + Vite (client), dual bundle for Node and serverless
- **Deploy**: Vercel serverless function + edge static

## Key Features

- **Auto-sync from GitHub** — no redeploy needed when I push a new project
- **Featured projects registry** — curated work from other orgs gets a "Featured" badge and its own live link
- **README modal** — click-to-read, rendered from the real GitHub README with cache + local fallback
- **Live screenshots** — Microlink generates per-project site previews so deployed projects get real preview images on the card
- **liveUrl overrides** — repos without a GitHub `homepage` field can still advertise a deployed site via a single config map
- **ASCII portrait** — rendered into the terminal header via a Python/ImageMagick pipeline
- **Three-way runtime** — the same Express app runs under `tsx watch` in dev, `node dist/index.js` in local prod, and as a Vercel serverless function in production

## Status

**Live in production** at [benjamin-dev-pink.vercel.app](https://benjamin-dev-pink.vercel.app). Actively maintained; iterating on design, content, and the project-sync pipeline.

## Architecture Notes

- The Vercel build produces a **second** esbuild bundle (`dist/vercel.js`) with `NODE_ENV` and `VERCEL` inlined as compile-time defines so the dev-only Vite middleware branches can be tree-shaken away. Without this the serverless cold start tries to load `rollup`'s native binding and crashes.
- tRPC runs at `/api/trpc/*` via an Express middleware adapter, keeping one router that serves both the Vite dev server (HMR) and the Vercel serverless handler.
- Every README fetch walks a three-layer fallback: live GitHub → DB cache → local `content/projects/{name}.md`. Add a file to that directory and it ships as the last-resort fallback for any repo.
