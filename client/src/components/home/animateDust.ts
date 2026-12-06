import { watchCursor, type Point } from "./cursor";
import { createDust, placeMote, type Pointer } from "./dust";

const MOTES = 240;
const SHARPEST = 2;
/** How much of the gap to the cursor closes each frame. */
const FOLLOW = 0.14;

/**
 * Drift dust behind the portrait while it's on screen. Returns a function that
 * stops it.
 */
export function animateDust(canvas: HTMLCanvasElement): () => void {
  const context = canvas.getContext("2d");
  if (!context) return () => undefined;

  const dust = createDust(MOTES);
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  let pointer: Pointer = { x: 0.5, y: 0.5, strength: 0 };
  let target = pointer;
  let frame = 0;
  let isVisible = false;

  const draw = (seconds: number) => {
    const { width, height } = canvas;
    const scale = width / 720;
    context.clearRect(0, 0, width, height);
    context.fillStyle = "#fff";
    for (const mote of dust) {
      const { x, y, alpha } = placeMote(mote, seconds, pointer);
      const size = (2 + mote.depth * 2) * scale;
      context.globalAlpha = alpha;
      context.fillRect(x * width, y * height, size, size);
    }
  };
  const tick = (now: number) => {
    pointer = {
      x: pointer.x + (target.x - pointer.x) * FOLLOW,
      y: pointer.y + (target.y - pointer.y) * FOLLOW,
      strength: pointer.strength + (target.strength - pointer.strength) * 0.08,
    };
    draw(now / 1000);
    frame = requestAnimationFrame(tick);
  };
  const update = () => {
    cancelAnimationFrame(frame);
    const sharpness = Math.min(window.devicePixelRatio, SHARPEST);
    canvas.width = Math.round(canvas.clientWidth * sharpness);
    canvas.height = Math.round(canvas.clientHeight * sharpness);
    if (still.matches) draw(0);
    else if (isVisible) frame = requestAnimationFrame(tick);
  };
  const follow = (point: Point | null) => {
    if (!point) {
      target = { ...target, strength: 0 };
      return;
    }
    const box = canvas.getBoundingClientRect();
    const x = (point.clientX - box.left) / box.width;
    const y = (point.clientY - box.top) / box.height;
    const isOver = x > 0 && y > 0 && x < 1 && y < 1;
    target = isOver ? { x, y, strength: 1 } : { ...target, strength: 0 };
  };

  const visibility = new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
    update();
  });
  const resize = new ResizeObserver(update);
  visibility.observe(canvas);
  resize.observe(canvas);
  still.addEventListener("change", update);
  const stopWatching = watchCursor(follow);
  return () => {
    cancelAnimationFrame(frame);
    visibility.disconnect();
    resize.disconnect();
    still.removeEventListener("change", update);
    stopWatching();
  };
}
