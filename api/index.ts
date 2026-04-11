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
import { createApp } from "../server/_core";

// Promise is resolved once per cold start; subsequent invocations reuse it.
const appPromise = createApp();

export default async function handler(
  req: IncomingMessage,
  res: ServerResponse,
) {
  const app = await appPromise;
  // Express apps are callable (req, res) — that's exactly what Vercel wants.
  return app(req, res);
}
