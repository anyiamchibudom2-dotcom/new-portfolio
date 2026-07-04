import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useReducedMotion } from "../hooks/useReducedMotion";

type FlashBangFn = (action: () => void) => void;

const FlashBangContext = createContext<FlashBangFn>(() => {});

export function useFlashBang(): FlashBangFn {
  return useContext(FlashBangContext);
}

/**
 * Wraps the app once. `trigger(action)` runs a 0.2s white/black flicker
 * with an RGB channel split, then fires `action` — a route change, an
 * external Behance link, or opening the lightbox — at the peak of the
 * flash so the transition masks the content swap.
 */
export function FlashBangProvider({ children }: { children: ReactNode }) {
  const [flashing, setFlashing] = useState(false);
  const reduced = useReducedMotion();

  const trigger = useCallback<FlashBangFn>(
    (action) => {
      if (reduced) {
        action();
        return;
      }
      setFlashing(true);
      window.setTimeout(() => {
        action();
      }, 100);
      window.setTimeout(() => {
        setFlashing(false);
      }, 220);
    },
    [reduced]
  );

  return (
    <FlashBangContext.Provider value={trigger}>
      {children}
      <AnimatePresence>
        {flashing && (
          <motion.div
            className="fixed inset-0 z-[9999] pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, times: [0, 0.3, 0.6, 1] }}
          >
            <div className="absolute inset-0 bg-paper mix-blend-difference" />
            <div className="absolute inset-0 bg-red-500 mix-blend-screen opacity-60 translate-x-1" />
            <div className="absolute inset-0 bg-blue-500 mix-blend-screen opacity-60 -translate-x-1" />
          </motion.div>
        )}
      </AnimatePresence>
    </FlashBangContext.Provider>
  );
}

/**
 * Convenience hook: returns a click handler that flash-bangs then
 * either does an in-app route change or opens an external link in a
 * new tab, depending on which prop is supplied.
 */
export function useFlashBangNavigate() {
  const trigger = useFlashBang();
  const navigate = useNavigate();

  return useCallback(
    (opts: { to?: string; external?: string; onGo?: () => void }) => {
      trigger(() => {
        if (opts.external) {
          window.open(opts.external, "_blank", "noopener,noreferrer");
        } else if (opts.to) {
          navigate(opts.to);
        } else if (opts.onGo) {
          opts.onGo();
        }
      });
    },
    [trigger, navigate]
  );
}
