import "./Background.css";

/**
 * The recurring visual signature across every MaJit screen: a magenta glow
 * anchored to one corner, two thin orbiting rings, and a scatter of soft
 * sparkles. `variant` tunes intensity — "hero" for the landing page,
 * "ambient" (default) for everything else so content stays legible.
 */
export default function Background({ variant = "ambient" }) {
  return (
    <div className={`bg-scene bg-scene--${variant}`} aria-hidden="true">
      <div className="bg-glow" />
      <div className="bg-orbit bg-orbit--outer" />
      <div className="bg-orbit bg-orbit--inner" />
      <div className="bg-sparkles">
        {Array.from({ length: 10 }).map((_, i) => (
          <span key={i} className={`bg-sparkle bg-sparkle-${i}`} />
        ))}
      </div>
    </div>
  );
}
