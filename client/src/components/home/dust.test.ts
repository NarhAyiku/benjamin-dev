import { describe, expect, it } from "vitest";
import { createDust, placeMote, type Pointer } from "./dust";

const AWAY: Pointer = { x: 0.5, y: 0.5, strength: 0 };
const dust = createDust(200);

describe("dust", () => {
  it("drifts over time", () => {
    const before = placeMote(dust[0], 0, AWAY);
    const after = placeMote(dust[0], 2, AWAY);

    expect(after.y).not.toBe(before.y);
  });

  it("stays the same brightness in the middle, so nothing seems to pulse", () => {
    const middle = { ...dust[0], x: 0.5, y: 0.5, speed: 0, sway: 0 };

    const alphas = [0, 1, 2.5, 7].map(s => placeMote(middle, s, AWAY).alpha);

    expect(new Set(alphas).size).toBe(1);
    expect(alphas[0]).toBeGreaterThan(0);
  });

  it("fades out before the edges, so no mote pops in or out", () => {
    for (const mote of dust) {
      for (let seconds = 0; seconds < 120; seconds += 7) {
        const { x, y, alpha } = placeMote(mote, seconds, AWAY);
        const isNearEdge = Math.min(x, y, 1 - x, 1 - y) < 0.01;
        if (isNearEdge) expect(alpha).toBeLessThan(0.02);
      }
    }
  });

  it("moves out of the cursor's way", () => {
    const mote = { ...dust[0], x: 0.55, y: 0.5, speed: 0, sway: 0 };

    const pushed = placeMote(mote, 0, { x: 0.5, y: 0.5, strength: 1 });

    expect(pushed.x).toBeGreaterThan(placeMote(mote, 0, AWAY).x);
  });
});
