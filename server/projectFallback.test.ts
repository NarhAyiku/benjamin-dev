import { beforeEach, describe, expect, it, vi } from "vitest";
import type { TrpcContext } from "./_core/context";
import * as db from "./db";
import * as github from "./github";
import { appRouter } from "./routers";

vi.mock("./db");
vi.mock("./github");

const listProjects = async () => {
  const caller = appRouter.createCaller({} as TrpcContext);
  return (await caller.github.repos()).map(project => project.name);
};

describe("github.repos when GitHub is unavailable", () => {
  beforeEach(() => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    vi.mocked(github.fetchGitHubRepos).mockRejectedValue(new Error("403"));
  });

  it("uses the saved project list when the database is empty", async () => {
    vi.mocked(db.getGitHubProjects).mockResolvedValue([]);

    expect(await listProjects()).toEqual(
      expect.arrayContaining(["inkwave", "rinamas", "drillcorpresources"])
    );
  });

  it("prefers the database cache when it has projects", async () => {
    const cached = { name: "cached-repo", updatedAt: new Date() };
    vi.mocked(db.getGitHubProjects).mockResolvedValue([
      cached as Awaited<ReturnType<typeof db.getGitHubProjects>>[number],
    ]);

    const names = await listProjects();
    expect(names).toContain("cached-repo");
    expect(names).not.toContain("rinamas");
  });
});
