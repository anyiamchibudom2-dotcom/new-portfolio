export function NoiseOverlay() {
  return (
    <div className="fixed inset-0 z-[9998] pointer-events-none opacity-[0.15] mix-blend-overlay">
      <svg className="w-full h-full">
        <filter id="noise-filter">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise-filter)" />
      </svg>
    </div>
  );
}
