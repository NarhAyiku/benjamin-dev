import { describe, expect, it } from "vitest";
import { shouldReload } from "./staleBuild";

describe("shouldReload", () => {
  it("reloads the first time a code file is missing", () => {
    expect(shouldReload(null, 50_000)).toBe(true);
  });

  it("does not reload again straight away, so it can't loop", () => {
    expect(shouldReload("50000", 52_000)).toBe(false);
  });

  it("reloads again for a later update", () => {
    expect(shouldReload("50000", 50_000 + 60_000)).toBe(true);
  });

  it("ignores a broken saved value", () => {
    expect(shouldReload("not a time", 50_000)).toBe(true);
  });
});
