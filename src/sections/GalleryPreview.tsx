import { useMemo } from "react";
import { projects } from "../data/projects";
import { VaultGrid } from "../components/VaultGrid";
import { useFlashBangNavigate } from "../components/FlashBang";

function shuffleSample<T>(arr: T[], count: number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

const CATEGORY_ROUTES: Record<string, string> = {
  ui: "/ui-gallery",
  branding: "/branding",
  motion: "/motion-graphics",
};

export function GalleryPreview() {
  const flashNavigate = useFlashBangNavigate();

  // useMemo with empty deps -> sampled once per mount (once per visit),
  // never re-shuffled on re-render.
  const pool = useMemo(
    () => projects.filter((p) => p.category === "ui" || p.category === "branding" || p.category === "motion"),
    []
  );
  const sample = useMemo(() => shuffleSample(pool, 11), [pool]);

  return (
    <section className="px-6 md:px-12 py-24 md:py-32">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
        <h2 className="font-display font-extrabold uppercase text-3xl md:text-5xl text-paper">
          A Fraction of the Archive
        </h2>
        <div className="flex gap-6 font-mono text-xs md:text-sm text-neon tracking-wider">
          {Object.entries(CATEGORY_ROUTES).map(([cat, to]) => (
            <button key={cat} onClick={() => flashNavigate({ to })} data-cursor-hover>
              {cat.toUpperCase()} VIEW ALL →
            </button>
          ))}
        </div>
      </div>
      <VaultGrid items={sample} />
    </section>
  );
}
