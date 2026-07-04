import { useEffect, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

const SCRAMBLE_CHARS = "@#X0&";

/**
 * Scrambles `text` in over `durationMs`, settling one character at a
 * time from left to right. Resolves instantly if the user prefers
 * reduced motion.
 */
export function useTextScramble(text: string, durationMs = 1500): string {
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(reduced ? text : "");

  useEffect(() => {
    if (reduced) {
      setDisplay(text);
      return;
    }

    let frame: number;
    const start = performance.now();
    const totalChars = text.length;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / durationMs, 1);
      const settledCount = Math.floor(progress * totalChars);

      let out = "";
      for (let i = 0; i < totalChars; i++) {
        if (text[i] === " ") {
          out += " ";
        } else if (i < settledCount) {
          out += text[i];
        } else {
          out += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        }
      }
      setDisplay(out);

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setDisplay(text);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [text, durationMs, reduced]);

  return display;
}
