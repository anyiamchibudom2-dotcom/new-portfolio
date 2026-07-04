import { useEffect, useRef, useState, type TouchEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "../types";

interface LightboxProps {
  project: Project;
  onClose: () => void;
}

/**
 * One component handles both cases:
 *  - `project.images` with more than one entry -> next/prev carousel
 *    with a `01 / 04` counter (arrow keys on desktop, swipe on touch).
 *  - a single `coverImage` -> full-bleed static view.
 * Motion-category projects render a video-style player shell in place
 * of the still image (swap the placeholder for a real <video> once
 * clips exist).
 */
export function Lightbox({ project, onClose }: LightboxProps) {
  const images = project.images && project.images.length > 0 ? project.images : [project.coverImage];
  const [i, setI] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const next = () => setI((v) => Math.min(v + 1, images.length - 1));
  const prev = () => setI((v) => Math.max(v - 1, 0));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [images.length, onClose]);

  const handleTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta > 60) prev();
    if (delta < -60) next();
    touchStartX.current = null;
  };

  return (
    <motion.div
      className="fixed inset-0 z-[9995] bg-ink/95 flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Close — thumb-reachable top corner on all breakpoints */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 md:top-8 md:right-8 z-10 text-paper"
        aria-label="Close"
        data-cursor-hover
      >
        <X size={28} />
      </button>

      {/* Counter — thumb-reachable top corner */}
      {images.length > 1 && (
        <div className="absolute top-4 left-4 md:top-8 md:left-8 z-10 font-mono text-neon text-sm">
          {String(i + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
        </div>
      )}

      <div className="flex-1 flex items-center justify-center px-4 md:px-20">
        {images.length > 1 && (
          <button
            onClick={prev}
            disabled={i === 0}
            className="hidden md:flex absolute left-4 items-center justify-center text-paper disabled:opacity-20"
            aria-label="Previous image"
            data-cursor-hover
          >
            <ChevronLeft size={36} />
          </button>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="max-h-[80vh] max-w-full flex flex-col items-center gap-4"
          >
            {project.category === "motion" ? (
              <div className="relative">
                <img src={images[i]} alt={project.title} className="max-h-[70vh] w-auto object-contain" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="rounded-full bg-neon/90 p-6 text-black text-2xl leading-none">▶</span>
                </div>
                {/* TODO: replace above with <video controls autoPlay muted loop src={project.videoSrc} /> once real clips exist */}
              </div>
            ) : (
              <img src={images[i]} alt={project.title} className="max-h-[70vh] w-auto object-contain" />
            )}
            <p className="font-mono text-xs text-paper/70 uppercase tracking-wider text-center">
              {project.title}
            </p>
          </motion.div>
        </AnimatePresence>

        {images.length > 1 && (
          <button
            onClick={next}
            disabled={i === images.length - 1}
            className="hidden md:flex absolute right-4 items-center justify-center text-paper disabled:opacity-20"
            aria-label="Next image"
            data-cursor-hover
          >
            <ChevronRight size={36} />
          </button>
        )}
      </div>
    </motion.div>
  );
}
