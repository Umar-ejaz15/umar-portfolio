"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { pageFlip, type FlipPayload } from "@/lib/flip";
import { Logo } from "../Logo";

/**
 * 3D Book/Lookbook Page-Flip Veil:
 * When switching routes from the 3D Navbar, a frosted Liquid Glass sheet hinges
 * from the left spine and turns open in real 3D perspective with a specular sweep.
 */
export default function PageFlipVeil() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<FlipPayload | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    const off = pageFlip.subscribe((payload) => {
      if (reduce) return;
      if (timer) clearTimeout(timer);
      setActive(payload);
      timer = setTimeout(() => setActive(null), 760);
    });
    return () => {
      if (timer) clearTimeout(timer);
      off();
    };
  }, [reduce]);

  if (reduce) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[120] overflow-hidden"
      style={{ perspective: "2200px" }}
    >
      <AnimatePresence>
        {active && (
          <motion.div
            key={active.id}
            initial={{ rotateY: 0, opacity: 0.98, scale: 1 }}
            animate={{ rotateY: -108, opacity: 0.12, scale: 1.03 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            style={{
              transformOrigin: "left center",
              transformStyle: "preserve-3d",
              backfaceVisibility: "hidden",
            }}
            className="glass-overlay relative flex h-full w-full items-center justify-center border-r border-blue/25 shadow-[32px_0_80px_-20px_rgb(17_20_28/0.35)]"
          >
            {/* Moving specular light highlight sweeping across the turning glass page */}
            <motion.div
              initial={{ x: "-40%", opacity: 0.7 }}
              animate={{ x: "110%", opacity: 0 }}
              transition={{ duration: 0.68, ease: "easeOut" }}
              className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.85), rgba(20,99,255,0.14), transparent)",
              }}
            />

            {/* Spine shadow on the left edge */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-10"
              style={{
                background: "linear-gradient(90deg, rgba(17,20,28,0.14), transparent)",
              }}
            />

            <div className="relative flex flex-col items-center text-center">
              <Logo size={44} className="mb-4 shadow-md" />
              <span className="serif-accent text-5xl text-blue md:text-7xl">{active.num}</span>
              <span className="mt-2 font-sans text-3xl font-semibold tracking-[-0.04em] text-ink md:text-5xl">
                {active.label}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
