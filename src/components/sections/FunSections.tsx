"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { use3D } from "../Scenes";
import { process } from "@/data/site";

const Pipeline = dynamic(() => import("../three/Pipeline"), { ssr: false });
const StackOrbit = dynamic(() => import("../three/StackOrbit"), { ssr: false });
const CatScene = dynamic(() => import("../three/Cat"), { ssr: false });

/** Mounts its children only while near the viewport, so off-screen 3D scenes cost nothing. */
export function WhenVisible({ children, className = "", margin = "300px" }: { children: React.ReactNode; className?: string; margin?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: margin });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [margin]);
  return (
    <div ref={ref} className={className}>
      {on && children}
    </div>
  );
}

/** Pinned while you scroll: a rocket flies the four project steps in 3D, and the copy follows along. */
export function ScrollPipeline() {
  const s = use3D();
  const wrap = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    progress.current = v;
    setStep(Math.min(process.length - 1, Math.floor(v * process.length * 0.999)));
  });

  return (
    <section ref={wrap} className="relative h-[380vh] border-t border-line bg-wash" aria-labelledby="pipe-title">
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden">
        <div className="wrap relative z-10 grid gap-6 pt-20 md:grid-cols-[1.1fr_1fr] md:items-end md:pt-24">
          <div>
            <p className="font-mono text-[0.85rem] text-body">How a project runs</p>
            <h2 id="pipe-title" className="mt-3 text-[clamp(2.25rem,5vw,3.75rem)] leading-[1]">From idea to launch, in four stops.</h2>
          </div>
          <div className="min-h-[7.5rem]" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div key={step} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.35 }}>
                <p className="font-mono text-[0.85rem] font-semibold text-blue">
                  Stop {step + 1} of {process.length}
                </p>
                <h3 className="mt-1 text-3xl">{process[step].step}</h3>
                <p className="mt-2 max-w-md font-mono text-[0.86rem] leading-relaxed text-body">{process[step].body}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div className="relative min-h-0 flex-1" aria-hidden="true">
          {s.ready && s.webgl && (
            <WhenVisible className="h-full">
              <Pipeline progress={progress} />
            </WhenVisible>
          )}
        </div>
        <div className="wrap relative z-10 pb-6">
          <div className="flex gap-2">
            {process.map((p, i) => (
              <span key={p.step} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i <= step ? "bg-blue" : "bg-line"}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** The tech stack as 3D logos on a globe that turns as you scroll. */
export function StackGlobe() {
  const s = use3D();
  const wrap = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start end", "end start"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => (progress.current = v));
  return (
    <div ref={wrap} className="h-[440px] touch-pan-y sm:h-[520px]">
      {s.ready && s.webgl && (
        <WhenVisible className="h-full">
          <StackOrbit progress={progress} />
        </WhenVisible>
      )}
    </div>
  );
}

const meows = ["Meow. (Translation: nice code.)", "Purrr… deploying.", "I sat on the keyboard. Sorry.", "Mrrp? Is that a bug?", "Meow means ship it."];

/** The office cat, sitting on the laptop like cats do. */
export function OfficeCat({ className = "h-72 w-full" }: { className?: string }) {
  const s = use3D();
  const [pets, setPets] = useState(0);
  return (
    <div className={`relative ${className}`}>
      <AnimatePresence>
        {pets > 0 && (
          <motion.p
            key={pets}
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6 }}
            className="absolute left-1/2 top-1 z-10 -translate-x-1/2 whitespace-nowrap rounded-xl bg-ink px-3 py-2 font-mono text-[0.78rem] text-white shadow-lg"
            role="status"
          >
            {meows[(pets - 1) % meows.length]}
          </motion.p>
        )}
      </AnimatePresence>
      {s.ready && s.webgl && (
        <WhenVisible className="h-full">
          <CatScene pet={pets} onPet={() => setPets((n) => n + 1)} />
        </WhenVisible>
      )}
    </div>
  );
}
