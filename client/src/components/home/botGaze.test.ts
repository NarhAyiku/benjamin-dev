import { describe, expect, it } from "vitest";
import { frameFacing, FRAMES } from "./botGaze";

const CENTRE = (FRAMES - 1) / 2;

describe("frameFacing", () => {
  it("looks straight ahead when the cursor is in front", () => {
    expect(frameFacing(500, 500, 1440)).toBe(CENTRE);
  });

  it("turns left and right towards the cursor", () => {
    expect(frameFacing(200, 500, 1440)).toBeLessThan(CENTRE);
    expect(frameFacing(800, 500, 1440)).toBeGreaterThan(CENTRE);
  });

  it("turns further for a cursor further away, but never past the last frame", () => {
    expect(frameFacing(300, 500, 1440)).toBeLessThan(
      frameFacing(420, 500, 1440)
    );
    expect(frameFacing(-5000, 500, 1440)).toBe(0);
    expect(frameFacing(9000, 500, 1440)).toBe(FRAMES - 1);
  });

  it("turns more for the same distance on a phone, where everything is closer", () => {
    expect(frameFacing(220, 100, 390)).toBeGreaterThan(
      frameFacing(220, 100, 1440)
    );
  });
});
