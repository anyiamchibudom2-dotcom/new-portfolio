import type { SiteConfig } from "../types";

/**
 * Single source of truth for all contact links and homepage stats.
 * Every button, footer icon, and counter on the site reads from here.
 *
 * TODO (real content pending): swap the placeholder values below for
 * the real email, handles, profile URLs, and years-of-experience number.
 * Nothing else in the codebase needs to change when you do.
 */
export const siteConfig: SiteConfig = {
  contact: {
    email: "hello@TODO-insert-real-email.com",
    instagram: "https://instagram.com/TODO-insert-handle",
    behance: "https://behance.net/TODO-insert-profile",
    linkedin: "https://linkedin.com/in/TODO-insert-profile",
    twitter: "https://twitter.com/TODO-insert-handle",
  },
  stats: {
    yearsExperience: 0, // TODO: insert real number
    // projectsDelivered intentionally omitted — derived from projects.length
  },
};
