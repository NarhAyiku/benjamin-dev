import { describe, expect, it } from "vitest";
import { fillShape } from "./fillShape";

describe("fillShape", () => {
  it("writes the words into the filled cells and keeps the gaps", () => {
    expect(fillShape(" ##\n#  #\n##", ["ab", "c"])).toBe(" ab\n·  c\n·a");
  });

  it("keeps the shape exactly, so it lines up with the portrait", () => {
    const shape = "  @@ \n@@@@@\n";

    expect(fillShape(shape, ["rinamas"]).replace(/[^\s]/g, "@")).toBe(shape);
  });

  it("returns the shape unchanged when there are no words", () => {
    expect(fillShape("##", [])).toBe("##");
  });
});
