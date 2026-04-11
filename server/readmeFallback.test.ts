import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadLocalReadme } from "./readmeFallback";

// Mirror the resolution logic in readmeFallback.ts so we can write test
// fixtures to the real lookup path.
const moduleDir = path.dirname(fileURLToPath(import.meta.url));
const CONTENT_DIR = path.resolve(moduleDir, "..", "content", "projects");

const FIXTURE_SLUG = "__readmeFallback_test_fixture__";
const FIXTURE_CONTENT = "# Fixture\n\nHello from the test fixture.";

describe("loadLocalReadme", () => {
  beforeAll(async () => {
    await mkdir(CONTENT_DIR, { recursive: true });
    await writeFile(path.join(CONTENT_DIR, `${FIXTURE_SLUG}.md`), FIXTURE_CONTENT, "utf-8");
  });

  afterAll(async () => {
    await rm(path.join(CONTENT_DIR, `${FIXTURE_SLUG}.md`), { force: true });
  });

  it("returns markdown content for an existing slug", async () => {
    const content = await loadLocalReadme(FIXTURE_SLUG);
    expect(content).toBe(FIXTURE_CONTENT);
  });

  it("returns null for a missing slug", async () => {
    const content = await loadLocalReadme("definitely-not-a-real-project-slug-xyz");
    expect(content).toBeNull();
  });

  it("rejects path traversal attempts", async () => {
    expect(await loadLocalReadme("../secret")).toBeNull();
    expect(await loadLocalReadme("..")).toBeNull();
    expect(await loadLocalReadme("foo/bar")).toBeNull();
    expect(await loadLocalReadme("foo\\bar")).toBeNull();
  });

  it("returns null for an empty slug", async () => {
    expect(await loadLocalReadme("")).toBeNull();
  });
});
