/**
 * Vercel serverless entrypoint for the Express + tRPC backend.
 *
 * Vercel auto-detects every file under `api/` as a Serverless Function.
 * This module imports the Express app factory from `server/_core/index.ts`
 * (which was designed to NEVER call `.listen()` when `VERCEL` is set), then
 * exports the Express instance as the default export — Vercel's Node runtime
 * treats any function-like default export as the request handler.
 *
 * Routing contract (see vercel.json):
 *   /api/trpc/*           → this function (tRPC batch endpoints)
 *   /api/oauth/callback   → this function (OAuth flow)
 *   everything else       → Vercel edge serves the Vite static build
 */
import type { IncomingMessage, ServerResponse } from "http";
// Import the already-bundled server from dist/index.js (produced by
// `pnpm build` → esbuild of server/_core/index.ts). Vercel's @vercel/node
// builder compiles this file to ESM and traces imports with NFT, so it
// needs a fully-resolved, extension-qualified entry point. Importing the
// raw TS tree doesn't work because every relative import in server/ is
// extensionless — Node's strict ESM resolver rejects that at runtime with
// ERR_MODULE_NOT_FOUND. The esbuild bundle inlines the whole tree into
// a single file whose only remaining imports are external npm packages.
//
// The bundle's `createApp` factory is gated on `process.env.VERCEL` — in
// serverless it skips `httpServer.listen` and just returns the Express
// instance, exactly what we want here.
import { createApp } from "../dist/vercel.js";

// Promise is resolved once per cold start; subsequent invocations reuse it.
const appPromise = createApp();

export default async function handler(
  req: IncomingMessage,
  res: ServerResponse
) {
  const app = await appPromise;
  // Express apps are callable (req, res) — that's exactly what Vercel wants.
  return app(req, res);
}
