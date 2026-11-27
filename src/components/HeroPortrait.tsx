"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { use3D } from "./Scenes";
import { useBootPhase } from "@/lib/boot";

const DotPortrait = dynamic(() => import("./three/DotPortrait"), { ssr: false });

/** Hero visual: a 3D dot portrait that follows the cursor and dissolves into the real photo on click. */
export default function HeroPortrait() {
  const s = use3D();
  const [revealed, setRevealed] = useState(false);
  const toggle = () => setRevealed((v) => !v);
  const phase = useBootPhase();
  const live = phase === "done";

  if (s.ready && !s.webgl) {
    return (
      <div className="grid h-full place-items-center">
        <Image src="/events/profile-photo.png" alt="Portrait of Umer Ejaz" width={633} height={633} className="w-[min(26rem,80%)] rounded-full" priority />
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      {/* drawn behind the loader, shown the frame the loader's robot lands */}
      <div className="h-full w-full" style={{ opacity: live ? 1 : 0 }}>
        {s.ready && <DotPortrait src="/tex/events/profile-photo.webp" revealed={revealed} onToggle={toggle} reduced={s.reduced} />}
      </div>
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ opacity: live ? 1 : 0 }}
        transition={{ duration: 0.6 }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-paper via-paper/85 to-transparent"
      />
      {live && (
      <motion.button
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 24, delay: 0.15 }}
        type="button"
        onClick={toggle}
        aria-pressed={revealed}
        aria-label={revealed ? "Turn the photo back into dots" : "Reveal the real photo behind the dot portrait"}
        className="group absolute inset-x-0 bottom-0 flex flex-col items-center gap-2 pb-2 text-center"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={String(revealed)}
            initial={{ opacity: 0, y: 14, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: -2 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
            className="block font-sans text-[clamp(1.7rem,3.4vw,3rem)] font-bold leading-[0.95] tracking-[-0.04em] text-ink"
          >
            {(revealed ? "Plot twist: it's just me." : "Who's behind the code?").split("").map((ch, i) => (
              <motion.span
                key={i}
                className="inline-block"
                animate={s.reduced ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 0.6, delay: 1.2 + i * 0.04, repeat: Infinity, repeatDelay: 3.4 }}
              >
                {ch === " " ? "\u00a0" : ch}
              </motion.span>
            ))}
          </motion.span>
        </AnimatePresence>
        <span className="flex items-center gap-2 rounded-full bg-ink px-4 py-2 font-mono text-[0.78rem] text-white shadow-lg transition-transform group-hover:-translate-y-0.5 group-hover:bg-blue">
          <span className="relative flex size-2" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-yellow opacity-70" />
            <span className="relative inline-flex size-2 rounded-full bg-yellow" />
          </span>
          {revealed ? "Click to put the dots back" : "Click to pull back the curtain"}
        </span>
      </motion.button>
      )}
    </div>
  );
}
