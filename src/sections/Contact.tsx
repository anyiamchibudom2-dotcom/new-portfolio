import { motion } from "framer-motion";
import { Instagram, Linkedin, Twitter, ExternalLink } from "lucide-react";
import { siteConfig } from "../data/site";
import { useReducedMotion } from "../hooks/useReducedMotion";

export function Contact() {
  const reduced = useReducedMotion();
  const { contact } = siteConfig;

  const socials = [
    { key: "instagram", href: contact.instagram, Icon: Instagram },
    { key: "linkedin", href: contact.linkedin, Icon: Linkedin },
    { key: "twitter", href: contact.twitter, Icon: Twitter },
    { key: "behance", href: contact.behance, Icon: ExternalLink },
  ].filter((s) => Boolean(s.href));

  return (
    <section id="contact" className="px-6 md:px-12 py-24 md:py-40 scroll-mt-24">
      <div className="flex flex-col items-center text-center gap-10">
        <h2 className="font-display font-extrabold uppercase text-2xl md:text-4xl text-paper/70">
          Got a project in mind?
        </h2>

        <motion.a
          href={`mailto:${contact.email}`}
          data-cursor-hover
          whileHover={
            reduced
              ? undefined
              : {
                  backgroundColor: "#39FF14",
                  color: "#000000",
                  x: [0, -0.5, 0.5, -0.5, 0.5, 0],
                }
          }
          transition={{ x: { repeat: Infinity, duration: 0.15 } }}
          className="w-full max-w-3xl border-2 border-paper bg-transparent text-paper font-display font-extrabold uppercase text-center py-8 md:py-12 tracking-wide"
          style={{ fontSize: "clamp(1.5rem, 6vw, 4rem)" }}
        >
          Get In Touch
        </motion.a>

        <div className="flex gap-6 mt-4">
          {socials.map(({ key, href, Icon }) => (
            <a
              key={key}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              className="text-paper/60 hover:text-neon transition-colors"
              aria-label={key}
            >
              <Icon size={22} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
