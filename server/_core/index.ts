import "dotenv/config";
import express, { type Express } from "express";
import { createServer, type Server as HttpServer } from "http";
import net from "net";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth";
import { appRouter } from "../routers";
import { createContext } from "./context";
// NOTE: ./vite imports the `vite` npm package (+ its rollup native binding)
// at module init. That is fine for local dev/prod Node, but on Vercel's
// serverless runtime rollup's native binding is not present, so loading
// this module at cold start crashes the function with MODULE_NOT_FOUND.
// Import it lazily only when we actually need it.

/**
 * Build the Express app used by BOTH:
 *   - the local dev/prod Node server (see startServer below)
 *   - the Vercel serverless entrypoint at api/index.ts
 *
 * This factory intentionally does NOT call `.listen()` so the same app can
 * be handed to `http.createServer()` or passed to a serverless runtime that
 * treats it as a request handler.
 *
 * Pass a pre-created `http.Server` when you need WebSocket upgrades or HMR
 * (the dev path does that); in serverless we never need it, so the
 * serverless entry omits the argument.
 */
export async function createApp(httpServer?: HttpServer): Promise<Express> {
  const app = express();

  // Body parsers — generous limit to match the existing upload flow.
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));

  // OAuth callback under /api/oauth/callback
  registerOAuthRoutes(app);

  // tRPC API
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
    })
  );

  // In dev we attach Vite middleware (needs the underlying http.Server for HMR).
  // In local Node prod we serve the static build.
  // In serverless (Vercel) we do neither — Vercel's edge serves the static
  // Vite build directly from dist/public.
  //
  // IMPORTANT: the env checks below are written so that esbuild's
  // constant-folder can eliminate the whole branches when we bundle with
  // `--define:process.env.NODE_ENV="production"` and
  // `--define:process.env.VERCEL="1"` (the Vercel build). Don't extract
  // `process.env.NODE_ENV` into a local — esbuild won't const-propagate
  // across the assignment, which would leave the branches (and the lazy
  // `./vite` imports they contain) alive in the bundle. Keeping them
  // inline lets esbuild fold `"production" === "development"` → `false`
  // and drop the ./vite imports, which is what prevents the serverless
  // cold start from pulling in vite + rollup's native binding.
  if (process.env.NODE_ENV === "development" && httpServer) {
    const { setupVite } = await import("./vite");
    await setupVite(app, httpServer);
  } else if (process.env.NODE_ENV === "production" && !process.env.VERCEL) {
    const { serveStatic } = await import("./vite");
    serveStatic(app);
  }

  return app;
}

function isPortAvailable(port: number): Promise<boolean> {
  return new Promise(resolve => {
    const server = net.createServer();
    server.listen(port, () => {
      server.close(() => resolve(true));
    });
    server.on("error", () => resolve(false));
  });
}

async function findAvailablePort(startPort: number = 3000): Promise<number> {
  for (let port = startPort; port < startPort + 20; port++) {
    if (await isPortAvailable(port)) {
      return port;
    }
  }
  throw new Error(`No available port found starting from ${startPort}`);
}

async function startServer() {
  const httpServer = createServer();
  const app = await createApp(httpServer);
  httpServer.on("request", app);

  const preferredPort = parseInt(process.env.PORT || "3000");
  const port = await findAvailablePort(preferredPort);

  if (port !== preferredPort) {
    console.log(`Port ${preferredPort} is busy, using port ${port} instead`);
  }

  httpServer.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

// Only start the long-running server when NOT running under Vercel.
// In Vercel, api/index.ts imports `createApp` and hands the Express
// instance to the serverless runtime instead — nobody calls startServer.
if (!process.env.VERCEL) {
  startServer().catch(console.error);
}
