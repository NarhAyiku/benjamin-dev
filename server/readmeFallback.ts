import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the content directory once. The server source lives at
// `<repo>/server/readmeFallback.ts` in dev (tsx) and at `<repo>/dist/index.js`
// when built — in both cases `content/projects` sits at the repo root.
const moduleDir = path.dirname(fileURLToPath(import.meta.url));

// From `server/` → `../content/projects`; from `dist/` → `../content/projects`.
// Both resolve the same physical path at repo root.
const CONTENT_DIR = path.resolve(moduleDir, "..", "content", "projects");

/**
 * Load a curated markdown fallback for a project slug.
 *
 * Returns null if the file does not exist. Rejects slugs containing path
 * separators or `..` to prevent directory traversal.
 */
export async function loadLocalReadme(slug: string): Promise<string | null> {
  if (!slug || slug.includes("/") || slug.includes("\\") || slug.includes("..")) {
    return null;
  }

  const filePath = path.join(CONTENT_DIR, `${slug}.md`);

  // Defense in depth: ensure the resolved path is still inside CONTENT_DIR.
  const resolved = path.resolve(filePath);
  if (!resolved.startsWith(CONTENT_DIR + path.sep)) {
    return null;
  }

  try {
    const content = await readFile(resolved, "utf-8");
    return content.length > 0 ? content : null;
  } catch (error: unknown) {
    if (error && typeof error === "object" && "code" in error && (error as { code: string }).code === "ENOENT") {
      return null;
    }
    console.error(`[readmeFallback] Failed to read ${slug}:`, error);
    return null;
  }
}
