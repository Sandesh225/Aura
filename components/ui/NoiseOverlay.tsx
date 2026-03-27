"use client";

/**
 * AURA Cinematic Noise Overlay
 *
 * Full-viewport SVG noise filter that applies an animated film grain
 * over the entire page. Prevents gradient banding on low-quality monitors
 * and adds a tactile, physical quality to the dark UI.
 *
 * Uses `<feTurbulence>` for procedural grain — no image assets.
 * Animated via CSS keyframes shifting the SVG seed attribute.
 */
export default function NoiseOverlay() {
  return (
    <div
      aria-hidden
      className="fixed inset-0 z-9998 pointer-events-none"
      style={{ mixBlendMode: "overlay" }}
    >
      {/* Hidden SVG filter definition */}
      <svg className="absolute w-0 h-0" aria-hidden>
        <filter id="aura-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </svg>

      {/* Grain surface */}
      <div
        className="absolute inset-0 animate-grain animate-pulse-slow"
        style={{
          filter: "url(#aura-grain)",
          width: "200%",
          height: "200%",
        }}
      />
    </div>
  );
}
