import { createDots, drawDots, moveDots, type Cursor } from "./portraitDots";

const STEP_MS = 1000 / 60;
/** After a pause, such as a hidden tab, skip ahead instead of catching up. */
const MOST_STEPS = 3;
/** How far he leans towards the cursor, in pixels. */
const LEAN = 10;
const AWAY: Cursor = { x: 0, y: 0, dx: 0, dy: 0, isOver: false };

function readPixels(picture: HTMLImageElement): ImageData | null {
  const { naturalWidth: width, naturalHeight: height } = picture;
  const copy = document.createElement("canvas");
  copy.width = width;
  copy.height = height;
  const context = copy.getContext("2d", { willReadFrequently: true });
  context?.drawImage(picture, 0, 0);
  return context?.getImageData(0, 0, width, height) ?? null;
}

/**
 * Let the cursor push the portrait's dots around. The canvas covers the picture
 * only while dots are moving. Returns a function that stops it.
 */
export function animatePortrait(
  canvas: HTMLCanvasElement,
  picture: HTMLImageElement
): () => void {
  const source = readPixels(picture);
  const context = canvas.getContext("2d");
  if (!source || !context) return () => undefined;

  const columns = source.width;
  const dots = createDots(source.data, columns);
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  let cursor = AWAY;
  let image: ImageData | null = null;
  let size = 0;
  let frame = 0;
  let lastStep = 0;

  const tick = (now: number) => {
    const due = Math.floor((now - lastStep) / STEP_MS);
    let isMoving = true;
    for (let i = 0; i < Math.min(due, MOST_STEPS); i++) {
      isMoving = moveDots(dots, cursor);
      cursor = { ...cursor, dx: 0, dy: 0 };
    }
    if (due > 0) {
      lastStep = due > MOST_STEPS ? now : lastStep + due * STEP_MS;
      if (image) {
        drawDots(dots, image, size);
        context.putImageData(image, 0, 0);
      }
    }
    picture.style.opacity = isMoving ? "0" : "";
    canvas.style.visibility = isMoving ? "visible" : "hidden";
    frame = isMoving ? requestAnimationFrame(tick) : 0;
  };

  const start = () => {
    if (frame || still.matches) return;
    // Match the dots' size on screen, so the swap from picture to canvas is
    // invisible.
    const fit = Math.round(picture.clientWidth / columns);
    if (fit !== size) {
      size = Math.max(1, fit);
      canvas.width = columns * size;
      canvas.height = source.height * size;
      image = context.createImageData(canvas.width, canvas.height);
    }
    lastStep = performance.now() - STEP_MS;
    frame = requestAnimationFrame(tick);
  };

  const lean = (x: number, y: number) => {
    const frameStyle = picture.parentElement?.style;
    frameStyle?.setProperty("--lean-x", `${(x * LEAN).toFixed(1)}px`);
    frameStyle?.setProperty("--lean-y", `${(y * LEAN).toFixed(1)}px`);
  };
  const follow = (event: PointerEvent) => {
    const box = picture.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * columns;
    const y = ((event.clientY - box.top) / box.height) * source.height;
    const isOver = x > 0 && y > 0 && x < columns && y < source.height;
    const wasOver = cursor.isOver;
    cursor = isOver
      ? {
          x,
          y,
          dx: wasOver ? cursor.dx + x - cursor.x : 0,
          dy: wasOver ? cursor.dy + y - cursor.y : 0,
          isOver,
        }
      : AWAY;
    if (!isOver || still.matches) {
      lean(0, 0);
      return;
    }
    lean((x / columns) * 2 - 1, (y / source.height) * 2 - 1);
    start();
  };
  const leave = () => {
    cursor = AWAY;
    lean(0, 0);
  };
  const liftFinger = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") leave();
  };

  window.addEventListener("pointermove", follow);
  window.addEventListener("pointerup", liftFinger);
  window.addEventListener("pointercancel", leave);
  document.documentElement.addEventListener("pointerleave", leave);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("pointermove", follow);
    window.removeEventListener("pointerup", liftFinger);
    window.removeEventListener("pointercancel", leave);
    document.documentElement.removeEventListener("pointerleave", leave);
  };
}
