import type { Category } from "../types";
import { getByCategory } from "../data/projects";
import { VaultGrid } from "../components/VaultGrid";

const TITLES: Record<Category, string> = {
  "case-study": "Case Studies",
  ui: "UI Gallery",
  branding: "Branding",
  motion: "Motion Graphics",
};

export function VaultPage({ category }: { category: Category }) {
  const items = getByCategory(category);

  return (
    <section className="px-6 md:px-12 pt-32 pb-24 md:pb-32 min-h-screen">
      <h1 className="font-display font-extrabold uppercase text-4xl md:text-6xl text-paper mb-16">
        {TITLES[category]}
      </h1>
      <VaultGrid items={items} />
    </section>
  );
}
