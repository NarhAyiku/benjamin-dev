import { describe, expect, it } from "vitest";
import { buildProjectList, parseTopics, toLiveUrl } from "./projectList";

const repo = (overrides: Record<string, unknown> = {}) => ({
  id: 1,
  name: "rinamas",
  description: null,
  url: "https://github.com/NarhAyiku/rinamas",
  language: "TypeScript",
  stars: 0,
  updatedAt: "2026-11-05T00:00:00Z",
  topics: [] as string[] | string | null,
  ...overrides,
});

const synced = (repos: ReturnType<typeof repo>[]) =>
  buildProjectList(repos).filter(project => !project.featured);

describe("parseTopics", () => {
  it("returns an array unchanged", () => {
    expect(parseTopics(["react", "ai"])).toEqual(["react", "ai"]);
  });

  it("parses the JSON string stored in the database cache", () => {
    expect(parseTopics('["react","ai"]')).toEqual(["react", "ai"]);
  });

  it("drops values that are not strings", () => {
    expect(parseTopics('["react",1,null]')).toEqual(["react"]);
  });

  it.each([null, undefined, "", "not json", '{"a":1}'])(
    "returns an empty list for %s",
    value => {
      expect(parseTopics(value)).toEqual([]);
    }
  );
});

describe("toLiveUrl", () => {
  it("accepts http and https addresses", () => {
    expect(toLiveUrl("https://rinamas.com")).toBe("https://rinamas.com");
    expect(toLiveUrl("http://example.com/a")).toBe("http://example.com/a");
  });

  it.each([null, undefined, "", "rinamas.com", "javascript:alert(1)"])(
    "rejects %s",
    value => {
      expect(toLiveUrl(value)).toBeUndefined();
    }
  );
});

describe("buildProjectList", () => {
  it("puts featured projects first", () => {
    const list = buildProjectList([repo()]);

    expect(list[0].featured).toBe(true);
    expect(list.at(-1)?.name).toBe("rinamas");
  });

  it("gives featured projects with private repos no GitHub link", () => {
    const inkwave = buildProjectList([]).find(p => p.name === "inkwave");

    expect(inkwave?.url).toBeNull();
    expect(inkwave?.liveUrl).toBe("https://inkwave.ikieguy.online");
  });

  it("lists a featured project once when its repo is public too", () => {
    const list = buildProjectList([repo({ name: "genglobal-web" })]);

    expect(list.filter(p => p.name === "genglobal-web")).toHaveLength(1);
  });

  it("shows MDCS while its repo is private, with no dead links", () => {
    const mdcs = buildProjectList([]).find(p => p.name.startsWith("MDCS"));

    expect(mdcs).toMatchObject({ url: null, liveUrl: undefined });
  });

  it("links to a featured project's code once its repo is public", () => {
    const url = "https://github.com/NarhAyiku/genglobal-web";
    const list = buildProjectList([repo({ name: "genglobal-web", url })]);

    expect(list.find(p => p.name === "genglobal-web")?.url).toBe(url);
  });

  it("hides coursework and the profile repo, ignoring case", () => {
    const hidden = [
      "alx-zero_day",
      "alx-system_engineering-devops",
      "alx-low_level_programming",
      "cloud-computing",
      "NarhAyiku",
    ].map(name => repo({ name }));

    expect(synced([...hidden, repo()]).map(p => p.name)).toEqual(["rinamas"]);
  });

  it("uses the GitHub homepage as the live link", () => {
    const [project] = synced([repo({ homepage: "https://rinamas.com" })]);

    expect(project.liveUrl).toBe("https://rinamas.com");
  });

  it("prefers a manual override to the GitHub homepage", () => {
    const [project] = synced([
      repo({ name: "benjamin-dev", homepage: "https://old.example.com" }),
    ]);

    expect(project.liveUrl).toBe("https://benjamin-dev-pink.vercel.app");
  });

  it("normalizes cached topics and dates", () => {
    const [project] = synced([
      repo({
        topics: '["react"]',
        updatedAt: new Date("2026-01-02T00:00:00Z"),
      }),
    ]);

    expect(project.topics).toEqual(["react"]);
    expect(project.updatedAt).toBe("2026-01-02T00:00:00.000Z");
  });
});
