import { useMemo, useRef, type PointerEvent } from "react";
import { fillShape } from "./fillShape";
import portrait from "./portrait.txt?raw";
import "./portrait.css";

interface PortraitProps {
  /** Shown inside the portrait, around the cursor. */
  words: readonly string[];
}

/**
 * Real text. portrait.css colours it by clipping a tiny image, one pixel per
 * character, to the letters. Both files come from scripts/generate-portrait.py.
 */
export default function Portrait({ words }: PortraitProps) {
  const frame = useRef<HTMLDivElement>(null);
  const wordKey = words.join("\n");
  const wordPortrait = useMemo(
    () => fillShape(portrait, wordKey ? wordKey.split("\n") : []),
    [wordKey]
  );

  const followPointer = (event: PointerEvent<HTMLDivElement>) => {
    const element = frame.current;
    if (!element || event.pointerType === "touch") return;
    const box = element.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * 100;
    const y = ((event.clientY - box.top) / box.height) * 100;
    element.style.setProperty("--x", `${x}%`);
    element.style.setProperty("--y", `${y}%`);
  };

  return (
    <div
      ref={frame}
      className="portrait"
      role="img"
      aria-label="Portrait of Benjamin Narh, smiling in a cap and glasses, made of text characters"
      onPointerMove={followPointer}
    >
      <pre className="portrait-face">{portrait}</pre>
      {wordKey && <pre className="portrait-words">{wordPortrait}</pre>}
    </div>
  );
}
