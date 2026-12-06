import { useEffect, useRef } from "react";
import { frameFacing } from "./botGaze";
import { watchCursor } from "./cursor";
import "./bots.css";

/** The picture is a file in client/public/bots. */
const BOTS = [
  { place: "shoulder", picture: "boxy" },
  { place: "ear", picture: "round" },
] as const;

/** Two robots behind Benjamin. They turn their heads to watch the mouse or finger. */
export default function Bots() {
  const group = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    return watchCursor(point => {
      if (!point || still.matches || !group.current) return;
      group.current.querySelectorAll<HTMLElement>(".bot").forEach(bot => {
        const box = bot.getBoundingClientRect();
        const centre = box.left + box.width / 2;
        const frame = frameFacing(point.clientX, centre, window.innerWidth);
        bot.style.setProperty("--frame", String(frame));
      });
    });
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
