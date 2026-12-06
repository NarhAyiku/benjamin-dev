/** Positions are shares of the canvas, from 0 to 1. */
export interface Mote {
  x: number;
  y: number;
  /** 0 is far away: small, dim and slow. 1 is close. */
  depth: number;
  /** Share of the height it rises each second. */
  speed: number;
  sway: number;
  phase: number;
}

export interface Pointer {
  x: number;
  y: number;
  /** 0 when the cursor is away, 1 when it is over the portrait. */
  strength: number;
}

const PUSH_REACH = 0.16;
const PUSH = 0.07;

export function createDust(count: number): readonly Mote[] {
  // Low-discrepancy steps spread the motes evenly, with no clumps or gaps.
  return Array.from({ length: count }, (_, i) => {
    const depth = (i * 0.618034) % 1;
    return {
      x: (i * 0.754878 + 0.3) % 1,
      y: (i * 0.569841 + 0.7) % 1,
      depth,
      speed: 0.008 + depth * 0.022,
      sway: 0.004 + depth * 0.012,
      phase: i * 2.4,
    };
  });
}

/**
 * Where a mote is at a given time. Its brightness depends only on depth and on
 * being near the edge, never on time: the owner didn't like a pulsing light.
 */
export function placeMote(mote: Mote, seconds: number, pointer: Pointer) {
  const x = mote.x + Math.sin(seconds * 0.35 + mote.phase) * mote.sway;
  const risen = mote.y - seconds * mote.speed;
  const y = risen - Math.floor(risen);

  const fromCentre = Math.hypot((x - 0.5) * 2, (y - 0.5) * 2);
  const inside = Math.min(1, Math.max(0, (0.96 - fromCentre) / 0.5));

  const dx = x - pointer.x;
  const dy = y - pointer.y;
  const distance = Math.hypot(dx, dy) || 1e-6;
  const push =
    Math.max(0, 1 - distance / PUSH_REACH) ** 2 * PUSH * pointer.strength;
  return {
    x: x + (dx / distance) * push,
    y: y + (dy / distance) * push,
    alpha: inside * (0.16 + mote.depth * 0.34),
  };
}
