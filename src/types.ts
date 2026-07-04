export type Category = "case-study" | "ui" | "branding" | "motion";
export type Aspect = "portrait" | "landscape" | "square";

export interface Project {
  id: string;
  title: string;
  category: Category;
  coverImage: string; // placeholder for now — see data/site.ts PLACEHOLDER convention
  images?: string[]; // full set, for multi-image projects (ui/branding/motion)
  externalLink?: string; // Behance URL — case-study only
  tags?: string[]; // e.g. ["Mobile", "Fintech"]
  aspect?: Aspect; // drives masonry sizing
  featured?: boolean; // surfaces on homepage
}

export interface SiteConfig {
  contact: {
    email: string; // TODO: insert real email
    instagram?: string; // TODO: insert real handle/URL
    behance?: string; // TODO: insert real profile URL
    linkedin?: string; // TODO: insert real profile URL
    twitter?: string; // TODO: insert real handle/URL
  };
  stats: {
    yearsExperience: number; // TODO: insert real number
    projectsDelivered?: number; // defaults to projects.length if not overridden
  };
}
