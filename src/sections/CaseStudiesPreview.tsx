import { getFeaturedCaseStudies } from "../data/projects";
import { CaseStudyCard } from "../components/CaseStudyCard";

export function CaseStudiesPreview() {
  const featured = getFeaturedCaseStudies();

  return (
    <section className="px-6 md:px-12 py-24 md:py-32">
      <div className="flex items-end justify-between mb-12">
        <h2 className="font-display font-extrabold uppercase text-3xl md:text-5xl text-paper">
          Selected Case Studies
        </h2>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-14">
        {featured.map((project) => (
          <CaseStudyCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
