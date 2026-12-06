/** Pictures in each strip from scripts/generate-bots.py, left to right. */
export const FRAMES = 13;
/** A cursor this many pixels to the side gives a full head turn. */
const FULL_TURN = 620;

/** Which picture makes a robot at `botX` look towards the cursor. */
export function frameFacing(cursorX: number, botX: number): number {
  const turn = Math.max(-1, Math.min(1, (cursorX - botX) / FULL_TURN));
  return Math.round(((turn + 1) / 2) * (FRAMES - 1));
}
