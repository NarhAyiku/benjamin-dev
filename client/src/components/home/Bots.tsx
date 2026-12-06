import { useEffect, useRef } from "react";
import { frameFacing } from "./botGaze";
import "./bots.css";

/** The picture is a file in client/public/bots. */
const BOTS = [
  { place: "shoulder", picture: "boxy" },
  { place: "ear", picture: "round" },
] as const;

/** Two robots behind Benjamin. They turn their heads to watch the cursor. */
export default function Bots() {
  const group = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const watch = (event: PointerEvent) => {
      if (still.matches || !group.current) return;
      const bots = group.current.querySelectorAll<HTMLElement>(".bot");
      bots.forEach(bot => {
        const box = bot.getBoundingClientRect();
        const frame = frameFacing(event.clientX, box.left + box.width / 2);
        bot.style.setProperty("--frame", String(frame));
      });
    };
    window.addEventListener("pointermove", watch);
    return () => window.removeEventListener("pointermove", watch);
  }, []);

  return (
    <div ref={group} className="bots" aria-hidden="true">
      {BOTS.map(({ place, picture }) => (
        <span key={place} className={`bot bot-${place}`}>
          <i style={{ backgroundImage: `url(/bots/${picture}.png)` }} />
        </span>
      ))}
    </div>
  );
}
