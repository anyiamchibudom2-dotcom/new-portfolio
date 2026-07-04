import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

const MESSAGE = "IZUNNA — DIGITAL BRUTALISM — AVAILABLE FOR WORK — ";

export function TickerTape() {
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(1000);

  useEffect(() => {
    if (containerRef.current) {
      // Half the scrollWidth, since content is duplicated for a seamless loop.
      setDistance(containerRef.current.scrollWidth / 2);
    }
  }, []);

  const PX_PER_SECOND = 120;
  const duration = distance / PX_PER_SECOND;

  return (
    <div className="w-full overflow-hidden border-t border-paper/20 py-4 bg-ink">
      <motion.div
        ref={containerRef}
        className="flex whitespace-nowrap font-mono text-sm md:text-base tracking-wider text-paper"
        animate={reduced ? undefined : { x: [0, -distance] }}
        transition={reduced ? undefined : { repeat: Infinity, ease: "linear", duration: duration || 20 }}
      >
        <span className="pr-4">{MESSAGE.repeat(6)}</span>
        <span className="pr-4" aria-hidden>
          {MESSAGE.repeat(6)}
        </span>
      </motion.div>
    </div>
  );
}
