import { getByCategory } from "../data/projects";
import { CaseStudyCard } from "../components/CaseStudyCard";

export function CaseStudies() {
  const items = getByCategory("case-study");

  return (
    <section className="px-6 md:px-12 pt-32 pb-24 md:pb-32 min-h-screen">
      <h1 className="font-display font-extrabold uppercase text-4xl md:text-6xl text-paper mb-16">
        Case Studies
      </h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-14">
        {items.map((project) => (
          <CaseStudyCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
