/** How far the cursor reaches, in dots. */
const REACH = 38;
const PUSH = 4.2;
const DRAG = 0.3;
const SPRING = 0.05;
const FRICTION = 0.84;
/** Slower and closer than this counts as home. */
const AT_REST = 0.02;

export interface Cursor {
  x: number;
  y: number;
  /** Movement since the last step, in dots. */
  dx: number;
  dy: number;
  isOver: boolean;
}

export interface Dots {
  count: number;
  homeX: Int16Array;
  homeY: Int16Array;
  grey: Uint8Array;
  /** How easily each dot moves, and how far it veers off to the side. */
  looseness: Float32Array;
  veer: Float32Array;
  offsetX: Float32Array;
  offsetY: Float32Array;
  speedX: Float32Array;
  speedY: Float32Array;
}

/** A steady pseudo-random number from 0 to 1 for each dot. */
function scatter(index: number, seed: number): number {
  const value = Math.sin(index * 12.9898 + seed * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

/**
 * One dot for every solid pixel in the portrait. Each reacts a little
 * differently, so they spray like sand. If they all moved alike, the cursor
 * would bend his face out of shape.
 */
export function createDots(pixels: Uint8ClampedArray, columns: number): Dots {
  const solid: number[] = [];
  for (let i = 0; i < pixels.length / 4; i++) {
    if (pixels[i * 4 + 3] > 127) solid.push(i);
  }
  const count = solid.length;
  return {
    count,
    homeX: Int16Array.from(solid, i => i % columns),
    homeY: Int16Array.from(solid, i => Math.floor(i / columns)),
    grey: Uint8Array.from(solid, i => pixels[i * 4]),
    looseness: Float32Array.from(solid, i => 0.15 + 2.1 * scatter(i, 1) ** 2),
    veer: Float32Array.from(solid, i => (scatter(i, 2) - 0.5) * 2.6),
    offsetX: new Float32Array(count),
    offsetY: new Float32Array(count),
    speedX: new Float32Array(count),
    speedY: new Float32Array(count),
  };
}

/**
 * Move every dot one step: away from the cursor, along with it, and back
 * towards home. Returns whether anything is still moving. Changes the arrays in
 * place, because it runs on about 45,000 dots 60 times a second.
 */
export function moveDots(dots: Dots, cursor: Cursor): boolean {
  const { homeX, homeY, offsetX, offsetY, speedX, speedY } = dots;
  const { looseness, veer } = dots;
  let isMoving = false;

  for (let i = 0; i < dots.count; i++) {
    if (cursor.isOver) {
      const x = homeX[i] + offsetX[i] - cursor.x;
      const y = homeY[i] + offsetY[i] - cursor.y;
      const distance = Math.hypot(x, y);
      if (distance < REACH) {
        const pull = (1 - distance / REACH) ** 2 * looseness[i];
        const away = (pull * PUSH) / (distance || 1);
        speedX[i] += (x - y * veer[i]) * away + cursor.dx * pull * DRAG;
        speedY[i] += (y + x * veer[i]) * away + cursor.dy * pull * DRAG;
      }
    }
    if (!speedX[i] && !speedY[i] && !offsetX[i] && !offsetY[i]) continue;

    speedX[i] = (speedX[i] - offsetX[i] * SPRING) * FRICTION;
    speedY[i] = (speedY[i] - offsetY[i] * SPRING) * FRICTION;
    offsetX[i] += speedX[i];
    offsetY[i] += speedY[i];

    const isHome =
      Math.abs(speedX[i]) + Math.abs(speedY[i]) < AT_REST &&
      Math.abs(offsetX[i]) + Math.abs(offsetY[i]) < AT_REST * 4;
    if (isHome) {
      offsetX[i] = offsetY[i] = speedX[i] = speedY[i] = 0;
    } else {
      isMoving = true;
    }
  }
  return isMoving;
}

/** Draw each dot as a square, `size` pixels wide. */
export function drawDots(dots: Dots, image: ImageData, size: number): void {
  const { width, height } = image;
  const pixels = new Uint32Array(image.data.buffer);
  pixels.fill(0);
  for (let i = 0; i < dots.count; i++) {
    const left = Math.round((dots.homeX[i] + dots.offsetX[i]) * size);
    const top = Math.round((dots.homeY[i] + dots.offsetY[i]) * size);
    if (left < 0 || top < 0 || left + size > width || top + size > height) {
      continue;
    }
    const color = 0xff000000 | (dots.grey[i] * 0x010101);
    for (let row = top; row < top + size; row++) {
      pixels.fill(color, row * width + left, row * width + left + size);
    }
  }
}
