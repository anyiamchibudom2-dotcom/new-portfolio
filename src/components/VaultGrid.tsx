import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play } from "lucide-react";
import type { Project } from "../types";
import { Lightbox } from "./Lightbox";
import { useFlashBang } from "./FlashBang";

interface VaultGridProps {
  items: Project[];
}

/**
 * Parameterized masonry grid used by every gallery tab and the
 * homepage preview. Never copy-pasted per category — pass a
 * pre-filtered `items` array instead.
 */
export function VaultGrid({ items }: VaultGridProps) {
  const [active, setActive] = useState<Project | null>(null);
  const flash = useFlashBang();

  return (
    <>
      <div className="columns-1 md:columns-2 lg:columns-3 gap-3 md:gap-5 [column-fill:_balance]">
        {items.map((project) => (
          <motion.button
            key={project.id}
            onClick={() => flash(() => setActive(project))}
            className="group relative mb-3 md:mb-5 block w-full overflow-hidden break-inside-avoid bg-ink text-left"
            data-cursor-hover
            whileTap={{ scale: 0.98 }}
          >
            <img
              src={project.coverImage}
              alt={project.title}
              loading="lazy"
              className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-500 ease-out group-hover:scale-105"
            />
            {project.category === "motion" && (
              <span className="absolute inset-0 flex items-center justify-center bg-black/20">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-neon/90 text-black">
                  <Play size={22} fill="black" />
                </span>
              </span>
            )}
            <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-ink/80 p-3">
              <p className="font-mono text-xs text-neon uppercase tracking-wider">{project.title}</p>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active && <Lightbox project={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </>
  );
}
