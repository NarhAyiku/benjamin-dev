import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { buildProjectList } from "../../../../server/projectList";
import savedProjects from "../../../../server/savedProjects.json";

const ROOT = path.resolve(import.meta.dirname, "../../../..");
const PICTURE = /!\[[^\]]+\]\((\/[^)]+)\)/g;
// Setup steps, settings and work status are for developers, not visitors.
const DEVELOPER_TALK =
  /```|localhost|\.env\b|\/admin\b|npm |pnpm |API key|webhook|TODO|blocked|private repo|code is private/i;

describe.each(buildProjectList(savedProjects).map(project => project.name))(
  "write-up for %s",
  name => {
    const file = path.join(ROOT, "content/projects", `${name}.md`);
    const text = existsSync(file) ? readFileSync(file, "utf8") : "";

    it("shows pictures that exist", () => {
      const pictures = [...text.matchAll(PICTURE)].map(match => match[1]);
      const missing = pictures.filter(
        picture => !existsSync(path.join(ROOT, "client/public", picture))
      );

      expect(pictures).not.toEqual([]);
      expect(missing).toEqual([]);
    });

    it("leaves out developer talk", () => {
      expect(text).not.toBe("");
      expect(text).not.toMatch(DEVELOPER_TALK);
    });
  }
);
