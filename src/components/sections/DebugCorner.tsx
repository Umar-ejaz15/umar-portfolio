"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { use3D } from "../Scenes";
import { Duck } from "../Toys";
import { OfficeCat, WhenVisible } from "./FunSections";

const BugGame = dynamic(() => import("../three/BugGame"), { ssr: false });

const ranks: [number, string][] = [
  [0, "Click the bug to fix it."],
  [1, "First bug fixed. Ship it?"],
  [3, "Rank: Junior Developer"],
  [6, "Rank: Mid-level Developer"],
  [10, "Rank: Senior Developer"],
  [15, "Rank: Staff Engineer. The bugs fear you."],
  [25, "Rank: You should probably be hired. Me too, though."],
];

/** The playful part of the home page: a debugging duck and a bug you can squash. */
export default function DebugCorner() {
  const s = use3D();
  const [fixed, setFixed] = useState(0);
  const rank = [...ranks].reverse().find(([n]) => fixed >= n)![1];

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1.7fr]">
      <div className="relative flex flex-col items-center justify-end overflow-hidden rounded-3xl border border-line bg-wash p-6 pt-10">
        <WhenVisible className="h-64 w-64"><Duck className="h-64 w-64" /></WhenVisible>
        <p className="mt-2 text-center font-mono text-[0.82rem] text-body">The debugging duck. Click him for advice.</p>
      </div>
      <div className="relative flex flex-col items-center justify-end overflow-hidden rounded-3xl border border-line bg-wash p-6 pt-10">
        <OfficeCat className="h-64 w-full" />
        <p className="mt-2 text-center font-mono text-[0.82rem] text-body">The office cat. Sits on laptops. Pet her.</p>
      </div>
      <div className="relative overflow-hidden rounded-3xl border border-line bg-white md:col-span-2 lg:col-span-1">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3.5">
          <p className="font-mono text-[0.8rem] text-body">
            <span className="mr-2 inline-block size-2 rounded-full bg-[#ff3b5c] align-middle" aria-hidden="true" />
            bug_hunt.tsx
          </p>
          <p className="font-mono text-[0.85rem]" aria-live="polite">
            Bugs fixed: <strong className="tabular-nums text-blue">{fixed}</strong>
          </p>
        </div>
        <div className="dots h-[300px] touch-none bg-wash/50 sm:h-[360px]">
          {s.ready && s.webgl ? (
            <WhenVisible className="h-full"><BugGame level={fixed} onSquash={() => setFixed((n) => n + 1)} /></WhenVisible>
          ) : (
            <p className="grid h-full place-items-center font-mono text-sm text-body">The bug hunt needs WebGL.</p>
          )}
        </div>
        <div className="border-t border-line px-5 py-3.5">
          <AnimatePresence mode="wait">
            <motion.p
              key={rank}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="font-mono text-[0.85rem] font-semibold text-ink"
            >
              {rank}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
