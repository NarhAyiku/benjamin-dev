import { useEffect, useRef, useState } from "react";
import { animateDust } from "./animateDust";
import { animatePortrait } from "./animatePortrait";
import Bots from "./Bots";
import "./portrait.css";

/** Benjamin in dots, with robots and drifting dust behind him. */
export default function Portrait() {
  const dust = useRef<HTMLCanvasElement>(null);
  const picture = useRef<HTMLImageElement>(null);
  const cover = useRef<HTMLCanvasElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => (dust.current ? animateDust(dust.current) : undefined), []);
  useEffect(() => {
    // A cached picture can finish loading before React starts listening.
    if (picture.current?.complete) setIsLoaded(true);
  }, []);
  useEffect(() => {
    if (!isLoaded || !cover.current || !picture.current) return;
    return animatePortrait(cover.current, picture.current);
  }, [isLoaded]);

  return (
    <div className="portrait">
      <canvas ref={dust} className="portrait-dust" aria-hidden="true" />
      <Bots />
      <img
        ref={picture}
        src="/portrait.png"
        alt="Portrait of Benjamin Narh, in black and white dots"
        width={300}
        height={288}
        onLoad={() => setIsLoaded(true)}
      />
      <canvas ref={cover} className="portrait-cover" aria-hidden="true" />
    </div>
  );
}
