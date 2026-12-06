import { describe, expect, it } from "vitest";
import { frameFacing, FRAMES } from "./botGaze";

const CENTRE = (FRAMES - 1) / 2;

describe("frameFacing", () => {
  it("looks straight ahead when the cursor is in front", () => {
    expect(frameFacing(500, 500)).toBe(CENTRE);
  });

  it("turns left and right towards the cursor", () => {
    expect(frameFacing(200, 500)).toBeLessThan(CENTRE);
    expect(frameFacing(800, 500)).toBeGreaterThan(CENTRE);
  });

  it("turns further for a cursor further away, but never past the last frame", () => {
    expect(frameFacing(300, 500)).toBeLessThan(frameFacing(420, 500));
    expect(frameFacing(-5000, 500)).toBe(0);
    expect(frameFacing(9000, 500)).toBe(FRAMES - 1);
  });
});
