import axios from "axios";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { TrpcContext } from "./_core/context";
import { appRouter } from "./routers";

vi.mock("axios");

const readReadme = (name: string) =>
  appRouter.createCaller({} as TrpcContext).github.readme({ name });

describe("github.readme", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.stubEnv("GITHUB_TOKEN", "test-token");
    vi.spyOn(console, "warn").mockImplementation(() => undefined);
    vi.spyOn(console, "error").mockImplementation(() => undefined);
  });

  it("asks GitHub's public address and never sends the token", async () => {
    vi.mocked(axios.get).mockResolvedValue({ status: 200, data: "# Hello" });

    expect(await readReadme("new-project")).toEqual({
      content: "# Hello",
      source: "github",
    });
    expect(axios.get).toHaveBeenCalledTimes(1);
    const [url, config] = vi.mocked(axios.get).mock.calls[0];
    expect(url).toBe(
      "https://raw.githubusercontent.com/NarhAyiku/new-project/HEAD/README.md"
    );
    expect(JSON.stringify(config)).not.toContain("test-token");
  });

  it("returns nothing for a repo the public can't see", async () => {
    vi.mocked(axios.get).mockResolvedValue({ status: 404, data: "" });

    expect(await readReadme("some-other-repo")).toEqual({
      content: null,
      source: null,
    });
  });

  it("shows the write-up in this repo without asking GitHub", async () => {
    expect((await readReadme("inkwave")).source).toBe("local");
    expect(axios.get).not.toHaveBeenCalled();
  });

  it("returns nothing when GitHub can't be reached", async () => {
    vi.mocked(axios.get).mockRejectedValue(new Error("timeout"));

    expect((await readReadme("some-other-repo")).content).toBeNull();
  });

  it.each([".", ".."])("rejects %s as a name", async name => {
    await expect(readReadme(name)).rejects.toThrow();
    expect(axios.get).not.toHaveBeenCalled();
  });
});

describe("github.repo", () => {
  it("is gone", () => {
    expect(Object.keys(appRouter._def.procedures)).not.toContain("github.repo");
  });
});
