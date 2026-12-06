/** Pictures in each strip from scripts/generate-bots.py, left to right. */
export const FRAMES = 13;
/** A cursor this far to the side gives a full head turn. */
const FULL_TURN_PIXELS = 620;
const FULL_TURN_OF_SCREEN = 0.43;

/** Which picture makes a robot at `botX` look towards the cursor. */
export function frameFacing(
  cursorX: number,
  botX: number,
  screenWidth: number
): number {
  const fullTurn = Math.min(
    FULL_TURN_PIXELS,
    screenWidth * FULL_TURN_OF_SCREEN
  );
  const turn = Math.max(-1, Math.min(1, (cursorX - botX) / fullTurn));
  return Math.round(((turn + 1) / 2) * (FRAMES - 1));
}
