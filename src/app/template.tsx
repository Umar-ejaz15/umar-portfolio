"use client";

import { motion, useReducedMotion } from "motion/react";
import { pageFlip } from "@/lib/flip";
import { boot } from "@/lib/boot";

/**
 * 3D Page-Flip route entrance:
 * - On initial site load, settles gently with zero distraction.
 * - When switching pages (especially from the 3D Navbar), swings the new page
 *   in from 3D perspective space to match the turning Liquid Glass veil.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const isBooting = boot.phase() !== "done";
  const flipped = pageFlip.wasRecent();

  if (reduce || isBooting) {
    return <div>{children}</div>;
  }

  return (
    <div style={{ perspective: "1800px" }}>
      <motion.div
        initial={
          flipped
            ? { opacity: 0, rotateY: 14, rotateX: 3, scale: 0.95, x: 28 }
            : { opacity: 0, y: 18, rotateX: 5, scale: 0.985 }
        }
        animate={{ opacity: 1, rotateY: 0, rotateX: 0, scale: 1, x: 0, y: 0 }}
        transition={{ duration: 0.68, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: flipped ? "12% 38%" : "50% 0%" }}
      >
        {children}
      </motion.div>
    </div>
  );
}
