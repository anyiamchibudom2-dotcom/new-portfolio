import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import { useFlashBang } from "./FlashBang";

const LINKS: { label: string; to: string; hash?: string }[] = [
  { label: "HOME", to: "/" },
  { label: "CASE STUDIES", to: "/case-studies" },
  { label: "UI GALLERY", to: "/ui-gallery" },
  { label: "BRANDING", to: "/branding" },
  { label: "MOTION GRAPHICS", to: "/motion-graphics" },
  { label: "ABOUT", to: "/", hash: "about" },
  { label: "CONTACT", to: "/", hash: "contact" },
];

export function Menu() {
  const [open, setOpen] = useState(false);
  const trigger = useFlashBang();
  const navigate = useNavigate();
  const location = useLocation();

  const go = (link: (typeof LINKS)[number]) => {
    trigger(() => {
      const scrollToHash = () => {
        if (link.hash) {
          window.setTimeout(() => {
            document.getElementById(link.hash!)?.scrollIntoView({ behavior: "smooth" });
          }, 80);
        } else {
          window.scrollTo(0, 0);
        }
      };

      if (location.pathname !== link.to) {
        navigate(link.to);
        scrollToHash();
      } else if (link.hash) {
        scrollToHash();
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
    setOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        className="fixed top-6 right-6 md:top-8 md:right-8 z-[9997] font-mono text-xs md:text-sm tracking-[0.2em] text-paper mix-blend-difference"
        data-cursor-hover
        aria-expanded={open}
        aria-label="Toggle menu"
      >
        {open ? "CLOSE" : "MENU"}
      </button>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="fixed inset-0 z-[9996] bg-ink flex items-center justify-center"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="flex flex-col gap-3 md:gap-5 text-center">
              {LINKS.map((link, i) => (
                <li key={link.label} className="overflow-hidden">
                  <motion.button
                    onClick={() => go(link)}
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ duration: 0.4, delay: 0.05 * i, ease: [0.76, 0, 0.24, 1] }}
                    className="block font-display font-extrabold uppercase text-paper text-[8vw] md:text-[4vw] leading-none hover:text-neon transition-colors"
                    data-cursor-hover
                  >
                    {link.label}
                  </motion.button>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
