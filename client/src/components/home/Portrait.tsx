import "./portrait.css";

/** Dithered in the Select26 style by scripts/generate-portrait.py. */
export default function Portrait() {
  return (
    <img
      className="portrait"
      src="/portrait.png"
      alt="Portrait of Benjamin Narh, drawn in lavender dots"
      width={150}
      height={144}
    />
  );
}
