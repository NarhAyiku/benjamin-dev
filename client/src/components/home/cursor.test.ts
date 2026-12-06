import { describe, expect, it } from "vitest";
import { sweepPoint } from "./cursor";

describe("sweepPoint", () => {
  it("crosses the portrait from one side to the other", () => {
    expect(sweepPoint(0, 1).x).toBeLessThan(0.2);
    expect(sweepPoint(1, 1).x).toBeGreaterThan(0.8);
  });

  it("goes back the other way on the next pass", () => {
    expect(sweepPoint(0, -1).x).toBeGreaterThan(0.8);
    expect(sweepPoint(1, -1).x).toBeLessThan(0.2);
  });

  it("stays on the portrait the whole way", () => {
    for (let progress = 0; progress <= 1; progress += 0.05) {
      const { x, y } = sweepPoint(progress, 1);
      expect(Math.min(x, y)).toBeGreaterThan(0);
      expect(Math.max(x, y)).toBeLessThan(1);
    }
  });
});
