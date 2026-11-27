"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { use3D } from "./Scenes";
import { WhenVisible } from "./Lazy";

const DuckScene = dynamic(() => import("./three/Toys").then((m) => m.DuckScene), { ssr: false });
const KeycapsScene = dynamic(() => import("./three/Keycaps").then((m) => m.KeycapsScene), { ssr: false });
const BugScene = dynamic(() => import("./three/Toys").then((m) => m.BugScene), { ssr: false });

const quotes = [
  "Have you tried console.log?",
  "It works on my machine.",
  "Quack. Ship it.",
  "Did you clear the cache?",
  "Read the error message. Slowly.",
  "It's always DNS.",
];

/** The rubber debugging duck. Click to squeak and get advice. */
export function Duck({ className = "h-64 w-64" }: { className?: string }) {
  const s = use3D();
  const [q, setQ] = useState<number | null>(null);
  if (!s.ready || !s.webgl) return null;
  return (
    <div className={`relative ${className}`}>
      <AnimatePresence>
        {q !== null && (
          <motion.p
            key={q}
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6 }}
            className="absolute left-1/2 top-0 z-10 -translate-x-1/2 whitespace-nowrap rounded-xl bg-ink px-3 py-2 font-mono text-[0.78rem] text-white shadow-lg after:absolute after:left-1/2 after:top-full after:-translate-x-1/2 after:border-[6px] after:border-transparent after:border-t-ink"
            role="status"
          >
            {quotes[q % quotes.length]}
          </motion.p>
        )}
      </AnimatePresence>
      <WhenVisible><DuckScene onSqueak={() => setQ((v) => (v === null ? 0 : v + 1))} /></WhenVisible>
      <p className="sr-only">A 3D rubber duck wearing glasses. Click it for debugging advice.</p>
    </div>
  );
}

export function Keycaps({ labels }: { labels: string[] }) {
  const s = use3D();
  if (!s.ready || !s.webgl) {
    return (
      <ul className="flex flex-wrap gap-2">
        {labels.map((l) => <li key={l} className="tag">{l}</li>)}
      </ul>
    );
  }
  return <WhenVisible><KeycapsScene labels={labels} reduced={s.reduced} /></WhenVisible>;
}

export function Bug() {
  const s = use3D();
  const [fixed, setFixed] = useState(false);
  return (
    <div className="flex flex-col items-center">
      <div className="h-56 w-full max-w-md">{s.ready && s.webgl && <BugScene fixed={fixed} onFix={() => setFixed(true)} />}</div>
      <p className="font-mono text-[0.85rem] text-body" role="status">
        {fixed ? "✓ Bug fixed. The page is still missing, though." : "Click the bug to fix it."}
      </p>
    </div>
  );
}
