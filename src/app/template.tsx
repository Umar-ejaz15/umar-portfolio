"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { pageFlip } from "@/lib/flip";
import { boot } from "@/lib/boot";

gsap.registerPlugin(ScrollTrigger);

/**
 * 3D Page-Flip route entrance that keeps the DOM tree stable (never remounts children)
 * while clearing `perspective` and `transform` once settled so `position: fixed` and
 * `position: sticky` descendants work natively across all browsers.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const [flipped] = useState(() => pageFlip.wasRecent());
  const [skip] = useState(() => boot.phase() !== "done");
  const [settled, setSettled] = useState(() => Boolean(reduce) || skip);

  useEffect(() => {
    if (reduce || skip) {
      setSettled(true);
      return;
    }
    if (settled) {
      const id = window.setTimeout(() => ScrollTrigger.refresh(), 80);
      return () => window.clearTimeout(id);
    }
    const fallback = window.setTimeout(() => setSettled(true), 800);
    return () => window.clearTimeout(fallback);
  }, [reduce, skip, settled]);

  return (
    <div style={settled ? undefined : { perspective: "1800px" }}>
      <motion.div
        initial={
          reduce || skip
            ? false
            : flipped
              ? { opacity: 0, rotateY: 14, rotateX: 3, scale: 0.95, x: 28 }
              : { opacity: 0, y: 18, rotateX: 5, scale: 0.985 }
        }
        animate={{ opacity: 1, rotateY: 0, rotateX: 0, scale: 1, x: 0, y: 0 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        style={settled ? { transform: "none" } : { transformOrigin: flipped ? "12% 38%" : "50% 0%" }}
        onAnimationComplete={() => setSettled(true)}
      >
        {children}
      </motion.div>
    </div>
  );
}
