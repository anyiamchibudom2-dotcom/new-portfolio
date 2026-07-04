import { motion } from "framer-motion";
import type { Project } from "../types";
import { useFlashBangNavigate } from "./FlashBang";

export function CaseStudyCard({ project }: { project: Project }) {
  const flashNavigate = useFlashBangNavigate();

  return (
    <motion.button
      onClick={() => flashNavigate({ external: project.externalLink })}
      className="group block w-full text-left"
      data-cursor-hover
      whileTap={{ scale: 0.99 }}
    >
      <div className="overflow-hidden">
        <img
          src={project.coverImage}
          alt={project.title}
          loading="lazy"
          className="w-full aspect-[16/10] object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
        />
      </div>
      <div className="mt-4 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <h3 className="font-display font-bold uppercase text-xl md:text-2xl text-paper group-hover:text-neon transition-colors">
            {project.title}
          </h3>
          {project.tags && (
            <p className="mt-1 font-mono text-xs text-paper/50 uppercase tracking-wider">
              {project.tags.join(" · ")}
            </p>
          )}
        </div>
        <span className="font-mono text-xs md:text-sm text-neon tracking-wider whitespace-nowrap">
          VIEW CASE STUDY →
        </span>
      </div>
    </motion.button>
  );
}
