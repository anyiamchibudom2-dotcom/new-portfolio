import type { Project } from "../types";
import { placeholder } from "./placeholder";

/**
 * Every gallery, card, and grid on the site reads from this array.
 * Add a new project by pushing a new object here — never by writing
 * a new component. Swap `coverImage` / `images` for real assets when
 * they're ready; the placeholder convention (spec §1b) keeps every
 * slot legible in the meantime.
 */
export const projects: Project[] = [
  // ---------- CASE STUDIES (externalLink → Behance) ----------
  {
    id: "cs-01",
    title: "Northwind Banking — Redesigning Trust",
    category: "case-study",
    coverImage: placeholder(1600, 1000, "Case+Study+Cover+01"),
    externalLink: "https://behance.net/TODO-northwind-case-study",
    tags: ["Fintech", "Mobile"],
    aspect: "landscape",
    featured: true,
  },
  {
    id: "cs-02",
    title: "Ferra — A Delivery App for Rural Routes",
    category: "case-study",
    coverImage: placeholder(1600, 1000, "Case+Study+Cover+02"),
    externalLink: "https://behance.net/TODO-ferra-case-study",
    tags: ["Logistics", "Product Design"],
    aspect: "landscape",
    featured: true,
  },
  {
    id: "cs-03",
    title: "Glasswing Health — Onboarding at Scale",
    category: "case-study",
    coverImage: placeholder(1600, 1000, "Case+Study+Cover+03"),
    externalLink: "https://behance.net/TODO-glasswing-case-study",
    tags: ["Healthcare", "Web App"],
    aspect: "landscape",
    featured: true,
  },
  {
    id: "cs-04",
    title: "Kindred — Rebuilding a Marketplace Checkout",
    category: "case-study",
    coverImage: placeholder(1600, 1000, "Case+Study+Cover+04"),
    externalLink: "https://behance.net/TODO-kindred-case-study",
    tags: ["E-commerce", "Conversion"],
    aspect: "landscape",
    featured: true,
  },
  {
    id: "cs-05",
    title: "Solstice Energy — Dashboard for Grid Operators",
    category: "case-study",
    coverImage: placeholder(1600, 1000, "Case+Study+Cover+05"),
    externalLink: "https://behance.net/TODO-solstice-case-study",
    tags: ["Data Viz", "B2B"],
    aspect: "landscape",
  },
  {
    id: "cs-06",
    title: "Loom & Ledger — Freelancer Invoicing",
    category: "case-study",
    coverImage: placeholder(1600, 1000, "Case+Study+Cover+06"),
    externalLink: "https://behance.net/TODO-loomledger-case-study",
    tags: ["SaaS", "Payments"],
    aspect: "landscape",
  },

  // ---------- UI GALLERY ----------
  {
    id: "ui-01",
    title: "Fintech App — Onboarding Flow",
    category: "ui",
    coverImage: placeholder(900, 1600, "UI+Shot+01"),
    images: [
      placeholder(900, 1600, "UI+Shot+01"),
      placeholder(900, 1600, "UI+Shot+01b"),
      placeholder(900, 1600, "UI+Shot+01c"),
    ],
    tags: ["Mobile", "Fintech"],
    aspect: "portrait",
    featured: true,
  },
  {
    id: "ui-02",
    title: "Analytics Dashboard — Dark Mode",
    category: "ui",
    coverImage: placeholder(1400, 900, "UI+Shot+02"),
    images: [placeholder(1400, 900, "UI+Shot+02"), placeholder(1400, 900, "UI+Shot+02b")],
    tags: ["Web App", "Data Viz"],
    aspect: "landscape",
  },
  {
    id: "ui-03",
    title: "Music Player — Concept",
    category: "ui",
    coverImage: placeholder(1200, 1200, "UI+Shot+03"),
    images: [placeholder(1200, 1200, "UI+Shot+03")],
    tags: ["Mobile", "Concept"],
    aspect: "square",
  },
  {
    id: "ui-04",
    title: "Booking Flow — Travel App",
    category: "ui",
    coverImage: placeholder(900, 1600, "UI+Shot+04"),
    images: [
      placeholder(900, 1600, "UI+Shot+04"),
      placeholder(900, 1600, "UI+Shot+04b"),
      placeholder(900, 1600, "UI+Shot+04c"),
      placeholder(900, 1600, "UI+Shot+04d"),
    ],
    tags: ["Mobile", "Travel"],
    aspect: "portrait",
    featured: true,
  },
  {
    id: "ui-05",
    title: "Design System — Component Library",
    category: "ui",
    coverImage: placeholder(1400, 900, "UI+Shot+05"),
    images: [placeholder(1400, 900, "UI+Shot+05"), placeholder(1400, 900, "UI+Shot+05b")],
    tags: ["Design System"],
    aspect: "landscape",
  },
  {
    id: "ui-06",
    title: "Health Tracker — Widget Set",
    category: "ui",
    coverImage: placeholder(1200, 1200, "UI+Shot+06"),
    images: [placeholder(1200, 1200, "UI+Shot+06")],
    tags: ["Mobile", "Health"],
    aspect: "square",
  },
  {
    id: "ui-07",
    title: "Marketplace — Product Detail",
    category: "ui",
    coverImage: placeholder(900, 1600, "UI+Shot+07"),
    images: [placeholder(900, 1600, "UI+Shot+07"), placeholder(900, 1600, "UI+Shot+07b")],
    tags: ["E-commerce"],
    aspect: "portrait",
  },

  // ---------- BRANDING ----------
  {
    id: "brand-01",
    title: "Ferra — Identity System",
    category: "branding",
    coverImage: placeholder(1400, 900, "Brand+Moodboard+01"),
    images: [
      placeholder(1400, 900, "Brand+Moodboard+01"),
      placeholder(1200, 1200, "Logo+Lockups+01"),
      placeholder(1400, 900, "Social+Tiles+01"),
    ],
    tags: ["Logo", "Identity"],
    aspect: "landscape",
    featured: true,
  },
  {
    id: "brand-02",
    title: "Solstice — Visual Language",
    category: "branding",
    coverImage: placeholder(1200, 1200, "Brand+Moodboard+02"),
    images: [placeholder(1200, 1200, "Brand+Moodboard+02"), placeholder(1200, 1200, "Logo+Lockups+02")],
    tags: ["Energy", "Identity"],
    aspect: "square",
  },
  {
    id: "brand-03",
    title: "Kindred — Packaging & Type",
    category: "branding",
    coverImage: placeholder(900, 1600, "Brand+Moodboard+03"),
    images: [placeholder(900, 1600, "Brand+Moodboard+03")],
    tags: ["Packaging", "Type"],
    aspect: "portrait",
  },
  {
    id: "brand-04",
    title: "Loom & Ledger — Wordmark Study",
    category: "branding",
    coverImage: placeholder(1400, 900, "Brand+Moodboard+04"),
    images: [placeholder(1400, 900, "Brand+Moodboard+04"), placeholder(1200, 1200, "Logo+Lockups+04")],
    tags: ["Wordmark"],
    aspect: "landscape",
  },
  {
    id: "brand-05",
    title: "Glasswing — Social Toolkit",
    category: "branding",
    coverImage: placeholder(1200, 1200, "Social+Tiles+05"),
    images: [placeholder(1200, 1200, "Social+Tiles+05"), placeholder(1200, 1200, "Social+Tiles+05b")],
    tags: ["Social", "Healthcare"],
    aspect: "square",
    featured: true,
  },
  {
    id: "brand-06",
    title: "Northwind — Rebrand Concept",
    category: "branding",
    coverImage: placeholder(900, 1600, "Brand+Moodboard+06"),
    images: [placeholder(900, 1600, "Brand+Moodboard+06")],
    tags: ["Fintech", "Rebrand"],
    aspect: "portrait",
  },

  // ---------- MOTION GRAPHICS ----------
  {
    id: "motion-01",
    title: "Northwind — App Launch Teaser",
    category: "motion",
    coverImage: placeholder(1400, 900, "Motion+Clip+01"),
    tags: ["Launch", "Teaser"],
    aspect: "landscape",
    featured: true,
  },
  {
    id: "motion-02",
    title: "Ferra — Icon Motion Study",
    category: "motion",
    coverImage: placeholder(1200, 1200, "Motion+Clip+02"),
    tags: ["Icon Animation"],
    aspect: "square",
  },
  {
    id: "motion-03",
    title: "Solstice — Data Viz Loop",
    category: "motion",
    coverImage: placeholder(1400, 900, "Motion+Clip+03"),
    tags: ["Data Viz", "Loop"],
    aspect: "landscape",
  },
  {
    id: "motion-04",
    title: "Kindred — Checkout Micro-interactions",
    category: "motion",
    coverImage: placeholder(900, 1600, "Motion+Clip+04"),
    tags: ["Micro-interaction"],
    aspect: "portrait",
  },
  {
    id: "motion-05",
    title: "Glasswing — Onboarding Explainer",
    category: "motion",
    coverImage: placeholder(1400, 900, "Motion+Clip+05"),
    tags: ["Explainer"],
    aspect: "landscape",
  },
  {
    id: "motion-06",
    title: "Loom & Ledger — Logo Reveal",
    category: "motion",
    coverImage: placeholder(1200, 1200, "Motion+Clip+06"),
    tags: ["Logo Reveal"],
    aspect: "square",
  },
];

export const getByCategory = (category: Project["category"]) =>
  projects.filter((p) => p.category === category);

export const getFeaturedCaseStudies = () =>
  projects.filter((p) => p.category === "case-study" && p.featured).slice(0, 4);
