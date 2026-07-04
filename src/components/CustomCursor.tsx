import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { SprayCan } from "lucide-react";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 250, damping: 20 });
  const springY = useSpring(y, { stiffness: 250, damping: 20 });

  useEffect(() => {
    // Gate on (hover: hover) and (pointer: fine) — never show a cursor
    // dot on a device that can't actually hover with a fine pointer.
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setEnabled(mq.matches);
    const handler = (e: MediaQueryListEvent) => setEnabled(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setHovering(!!target.closest("a, img, button, [data-cursor-hover]"));
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 z-[10000] pointer-events-none rounded-full bg-neon"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
        mixBlendMode: "difference",
      }}
      animate={{
        width: hovering ? 48 : 8,
        height: hovering ? 48 : 8,
      }}
      transition={{ type: "spring", stiffness: 250, damping: 20 }}
    >
      {hovering && (
        <span className="absolute inset-0 flex items-center justify-center text-black" aria-hidden>
          <SprayCan size={22} strokeWidth={2} />
        </span>
      )}
    </motion.div>
  );
}
