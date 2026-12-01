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
            initial={{ opacity: 0, y: 12, rotateX: -24 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: -12, rotateX: 24 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            style={{ transformPerspective: 900 }}
            className="block font-sans text-[clamp(1.55rem,3vw,2.6rem)] font-bold leading-[0.98] tracking-[-0.04em] text-ink"
          >
            {revealed ? (
              <>
                Plot twist: <span className="serif-accent text-[1.12em] text-blue">it&apos;s just me.</span>
              </>
            ) : (
              <>
                Who&apos;s behind <span className="serif-accent text-[1.12em] text-blue">the code?</span>
              </>
            )}
          </motion.span>
        </AnimatePresence>
        <span className="glass-pill flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[0.76rem] font-semibold text-ink transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-blue group-hover:bg-blue group-hover:text-white">
          <span className="relative flex size-2" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-blue opacity-70 group-hover:bg-yellow" />
            <span className="relative inline-flex size-2 rounded-full bg-blue group-hover:bg-yellow" />
          </span>
          {revealed ? "Click to put the dots back" : "Click to pull back the curtain"}
        </span>
      </motion.button>
      )}
    </div>
  );
}
