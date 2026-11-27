"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { WhenVisible } from "./Lazy";
import { use3D } from "./Scenes";
import type { ToyName } from "./three/Toys2";

const ToyStage = dynamic(() => import("./three/Toys2").then((m) => m.ToyStage), { ssr: false });
const MiniStage = dynamic(() => import("./three/Toys2").then((m) => m.MiniStage), { ssr: false });

/** A clickable 3D toy with a speech bubble that cycles through lines on each click. */
export function Toy({ name, lines, className = "h-72 w-72", label, camZ }: { name: ToyName; lines: string[]; className?: string; label?: string; camZ?: number }) {
  const s = use3D();
  const [n, setN] = useState(0);
  if (!s.ready || !s.webgl) return null;
  return (
    <div className={`relative ${className}`}>
      <AnimatePresence>
        {n > 0 && (
          <motion.p
            key={n}
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6 }}
            className="absolute left-1/2 top-0 z-10 max-w-[90%] -translate-x-1/2 rounded-xl bg-ink px-3 py-2 text-center font-mono text-[0.78rem] text-white shadow-lg after:absolute after:left-1/2 after:top-full after:-translate-x-1/2 after:border-[6px] after:border-transparent after:border-t-ink"
            role="status"
          >
            {lines[(n - 1) % lines.length]}
          </motion.p>
        )}
      </AnimatePresence>
      <WhenVisible><ToyStage name={name} kick={n} label={label} camZ={camZ} onClick={() => setN((v) => v + 1)} /></WhenVisible>
    </div>
  );
}

/**
 * Wraps a button: on mouse hover a tiny 3D model pops up above it.
 * The canvas only exists while hovered, so it costs nothing otherwise.
 */
export function HoverToy({ name, children, side = "right" }: { name: ToyName; children: React.ReactNode; side?: "right" | "left" }) {
  const [on, setOn] = useState(false);
  const [ok, setOk] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    setOk(!reduce && fine);
  }, []);
  return (
    <span
      className="relative inline-flex"
      onPointerEnter={(e) => {
        if (!ok || e.pointerType !== "mouse") return;
        if (timer.current) clearTimeout(timer.current);
        setOn(true);
      }}
      onPointerLeave={() => {
        timer.current = setTimeout(() => setOn(false), 120);
      }}
    >
      {children}
      <AnimatePresence>
        {on && (
          <motion.span
            aria-hidden="true"
            className={`pointer-events-none absolute -top-[4.6rem] z-20 size-24 ${side === "right" ? "-right-6" : "-left-6"}`}
            initial={{ opacity: 0, scale: 0.4, y: 20, rotate: -15 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 14 }}
            transition={{ type: "spring", stiffness: 420, damping: 22 }}
          >
            <MiniStage name={name} />
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
