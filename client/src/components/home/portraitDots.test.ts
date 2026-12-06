import { describe, expect, it } from "vitest";
import { createDots, moveDots, type Cursor } from "./portraitDots";

const COLUMNS = 60;
const ROWS = 60;
const AWAY: Cursor = { x: 0, y: 0, dx: 0, dy: 0, isOver: false };

/** One solid dot at each given place; everything else is transparent. */
const dotsAt = (...places: [number, number][]) => {
  const pixels = new Uint8ClampedArray(COLUMNS * ROWS * 4);
  for (const [column, row] of places) {
    pixels.set([130, 130, 130, 255], (row * COLUMNS + column) * 4);
  }
  return createDots(pixels, COLUMNS);
};

describe("portrait dots", () => {
  it("makes one dot per solid pixel", () => {
    const dots = dotsAt([10, 20], [30, 5]);

    expect(dots.count).toBe(2);
    expect([dots.homeX[1], dots.homeY[1], dots.grey[1]]).toEqual([10, 20, 130]);
  });

  it("pushes dots away from the cursor", () => {
    const dots = dotsAt([32, 30]);

    moveDots(dots, { ...AWAY, x: 30, y: 30, isOver: true });

    expect(dots.offsetX[0]).toBeGreaterThan(0);
  });

  it("drags dots along with a moving cursor", () => {
    const still = dotsAt([30, 33]);
    const dragged = dotsAt([30, 33]);

    moveDots(still, { ...AWAY, x: 30, y: 30, isOver: true });
    moveDots(dragged, { ...AWAY, x: 30, y: 30, dx: 6, isOver: true });

    expect(dragged.offsetX[0]).toBeGreaterThan(still.offsetX[0]);
  });

  it("leaves dots far from the cursor alone", () => {
    const dots = dotsAt([55, 55]);

    expect(moveDots(dots, { ...AWAY, x: 2, y: 2, isOver: true })).toBe(false);
    expect(dots.offsetX[0]).toBe(0);
  });

  it("brings every dot home once the cursor leaves", () => {
    const dots = dotsAt([32, 30], [28, 27]);
    for (let i = 0; i < 20; i++) {
      moveDots(dots, { x: 30, y: 30, dx: 4, dy: 2, isOver: true });
    }

    let steps = 0;
    while (moveDots(dots, AWAY) && steps < 600) steps++;

    expect(steps).toBeLessThan(300);
    expect([...dots.offsetX, ...dots.offsetY]).toEqual([0, 0, 0, 0]);
  });
});
