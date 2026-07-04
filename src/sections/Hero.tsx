import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { useTextScramble } from "../hooks/useTextScramble";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { placeholder } from "../data/placeholder";

const FLOATERS = [
  { src: placeholder(500, 650, "Hero+Float+1"), lag: 0.05, className: "top-[8%] left-[6%] w-[26vw] md:w-[18vw]" },
  { src: placeholder(500, 650, "Hero+Float+2"), lag: 0.1, className: "top-[38%] right-[8%] w-[24vw] md:w-[16vw]" },
  { src: placeholder(500, 650, "Hero+Float+3"), lag: 0.15, className: "bottom-[6%] left-[22%] w-[22vw] md:w-[14vw]" },
];

function Floater({ src, lag, className, mouseX, mouseY }: (typeof FLOATERS)[number] & {
  mouseX: ReturnType<typeof useMotionValue<number>>;
  mouseY: ReturnType<typeof useMotionValue<number>>;
}) {
  const x = useSpring(useTransform(mouseX, (v) => v * lag), { stiffness: 60, damping: 15 });
  const y = useSpring(useTransform(mouseY, (v) => v * lag), { stiffness: 60, damping: 15 });

  return (
    <motion.img
      src={src}
      alt=""
      aria-hidden
      style={{ x, y }}
      className={`hidden md:block absolute rounded-sm grayscale hover:grayscale-0 transition-[filter] duration-300 ${className}`}
    />
  );
}

export function Hero() {
  const scrambled = useTextScramble("IZUNNA", 1500);
  const reduced = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch(!window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  useEffect(() => {
    if (reduced || isTouch) return;
    const handler = (e: MouseEvent) => {
      mouseX.set((e.clientX - window.innerWidth / 2) * 0.1);
      mouseY.set((e.clientY - window.innerHeight / 2) * 0.1);
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, [mouseX, mouseY, reduced, isTouch]);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6">
      {!isTouch &&
        FLOATERS.map((f) => <Floater key={f.src} {...f} mouseX={mouseX} mouseY={mouseY} />)}

      {isTouch && (
        <div className="flex gap-3 mb-10 md:hidden">
          {FLOATERS.map((f) => (
            <img key={f.src} src={f.src} alt="" className="w-20 h-28 object-cover grayscale" />
          ))}
        </div>
      )}

      <h1
        className="relative z-10 font-display font-extrabold uppercase text-center text-paper leading-none"
        style={{ fontSize: "clamp(3.5rem, 16vw, 13rem)" }}
      >
        {scrambled}
      </h1>
      <p className="relative z-10 mt-6 font-mono text-neon text-sm md:text-base tracking-[0.3em] uppercase">
        Product Design × Visual Systems
      </p>
    </section>
  );
}
