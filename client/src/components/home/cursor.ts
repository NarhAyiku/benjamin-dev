/** Where the mouse or finger is, in page-view pixels. */
export interface Point {
  clientX: number;
  clientY: number;
}

type Listener = (point: Point | null) => void;

const TOUCH_EVENTS = [
  "touchstart",
  "touchmove",
  "touchend",
  "touchcancel",
] as const;
const FIRST_SWEEP_MS = 2800;
const SWEEP_EVERY_MS = 6500;
const SWEEP_MS = 1900;

const listeners = new Set<Listener>();
let isTouching = false;

const tell = (point: Point | null) => {
  listeners.forEach(listener => listener(point));
};
const followMouse = (event: PointerEvent) => {
  if (event.pointerType !== "touch") tell(event);
};
const mouseLeft = () => tell(null);
// Touch events keep coming while the page scrolls. Pointer events stop.
const followFinger = (event: TouchEvent) => {
  isTouching = event.touches.length > 0;
  tell(event.touches[0] ?? null);
};

function listen(): void {
  window.addEventListener("pointermove", followMouse);
  document.documentElement.addEventListener("pointerleave", mouseLeft);
  for (const type of TOUCH_EVENTS) {
    window.addEventListener(type, followFinger, { passive: true });
  }
}

function stopListening(): void {
  window.removeEventListener("pointermove", followMouse);
  document.documentElement.removeEventListener("pointerleave", mouseLeft);
  for (const type of TOUCH_EVENTS) {
    window.removeEventListener(type, followFinger);
  }
}

/**
 * Follow the mouse or finger. The listener gets null when it goes away.
 * Returns a function that stops it.
 */
export function watchCursor(listener: Listener): () => void {
  if (listeners.size === 0) listen();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) stopListening();
  };
}

/** A gentle curve across the portrait, as shares of its width and height. */
export function sweepPoint(progress: number, direction: 1 | -1) {
  const across = direction === 1 ? progress : 1 - progress;
  return {
    x: 0.14 + across * 0.72,
    y: 0.42 + Math.sin(progress * Math.PI * 2) * 0.13,
  };
}

/**
 * Phones have no mouse to pass over the portrait, so play a pass every few
 * seconds while it's on screen. A real finger takes over. Returns a function
 * that stops it.
 */
export function sweepOnPhones(portrait: HTMLElement): () => void {
  const isPhone = window.matchMedia(
    "(hover: none) and (prefers-reduced-motion: no-preference)"
  );
  let direction: 1 | -1 = 1;
  let timer = 0;
  let frame = 0;

  const wait = (delay: number) => {
    timer = window.setTimeout(begin, delay);
  };
  const begin = () => {
    wait(SWEEP_EVERY_MS);
    if (isTouching || !isPhone.matches) return;
    const started = performance.now();
    const step = (now: number) => {
      const progress = Math.min(1, Math.max(0, now - started) / SWEEP_MS);
      if (isTouching) return;
      if (progress === 1) {
        direction = direction === 1 ? -1 : 1;
        tell(null);
        return;
      }
      const box = portrait.getBoundingClientRect();
      const { x, y } = sweepPoint(progress, direction);
      tell({
        clientX: box.left + x * box.width,
        clientY: box.top + y * box.height,
      });
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  };
  const stop = () => {
    window.clearTimeout(timer);
    cancelAnimationFrame(frame);
  };
  const observer = new IntersectionObserver(
    ([entry]) => {
      stop();
      if (entry.isIntersecting) wait(FIRST_SWEEP_MS);
    },
    { threshold: 0.4 }
  );
  observer.observe(portrait);
  return () => {
    stop();
    observer.disconnect();
  };
}
