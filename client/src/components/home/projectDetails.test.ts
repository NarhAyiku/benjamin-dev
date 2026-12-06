import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { buildProjectList } from "../../../../server/projectList";
import { loadLocalReadme } from "../../../../server/readmeFallback";
import savedProjects from "../../../../server/savedProjects.json";
import { withDetails } from "./projectDetails";

const ROOT = path.resolve(import.meta.dirname, "../../../..");
const MDCS = "MDCS---Manuscript-Digitization-and-Comparison-System";

const projects = buildProjectList(savedProjects).map(withDetails);

describe("withDetails", () => {
  it("only points at pictures that exist", () => {
    const missing = projects
      .flatMap(project => project.shot ?? [])
      .filter(shot => !existsSync(path.join(ROOT, "client/public", shot)));

    expect(missing).toEqual([]);
  });

  it("shows MDCS with a readable title, a picture and its code link", () => {
    const mdcs = projects.find(project => project.name === MDCS);

    expect(mdcs).toMatchObject({
      title: "MDCS Manuscript Digitization",
      shot: "/shots/mdcs.webp",
      url: `https://github.com/NarhAyiku/${MDCS}`,
    });
  });

  it("has a write-up for MDCS when GitHub's README can't load", async () => {
    expect(await loadLocalReadme(MDCS)).toMatch(/^# MDCS Manuscript Digitization\n/);
  });
});
