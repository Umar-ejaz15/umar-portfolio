"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { chapters as defaultChapters } from "@/data/site";

export type StoryItem = { year: string; title: string; body: string; image: string; fit?: "cover" | "contain" };

/** Scroll-driven story: chapters on the left, a sticky picture on the right that changes with them. */
export default function Story({ items, visual }: { items?: StoryItem[]; visual?: (active: number) => React.ReactNode }) {
  const chapters: StoryItem[] = items ?? defaultChapters;
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  const wrap = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start 60%", "end 60%"] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  // The active step is the last one whose top has passed the middle of the screen.
  // Checked on every scroll, so a fast scroll or a jump can never skip a step
  // (an IntersectionObserver band misses steps it jumps over, like the last one).
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.55;
      let a = 0;
      refs.current.forEach((r, i) => {
        if (r && r.getBoundingClientRect().top < line) a = i;
      });
      setActive(a);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={wrap} className="grid gap-10 lg:grid-cols-2 lg:gap-20">
      <ol className="relative">
        <span className="absolute bottom-2 left-[0.6rem] top-2 w-0.5 bg-line" aria-hidden="true" />
        <motion.span className="absolute left-[0.6rem] top-2 w-0.5 origin-top bg-blue" style={{ scaleY: reduce ? 1 : line, bottom: "0.5rem" }} aria-hidden="true" />
        {chapters.map((c, i) => (
          <li
            key={c.year + c.title}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-i={i}
            className="relative pb-16 lg:pb-[18vh] pl-12 last:pb-0"
          >
            <span
              className={`absolute left-0 top-1.5 size-[1.35rem] rounded-full border-4 border-white transition-colors duration-500 ${i <= active ? "bg-blue shadow-[0_0_0_2px_#1463ff]" : "bg-line shadow-[0_0_0_2px_#d5dae4]"}`}
              aria-hidden="true"
            />
            <p className={`font-mono text-[0.9rem] font-semibold transition-colors duration-500 ${i === active ? "text-blue" : "text-blue lg:text-faint"}`}>{c.year}</p>
            <h3 className={`mt-2 text-[clamp(1.9rem,3.6vw,2.75rem)] transition-opacity duration-500 ${i === active ? "opacity-100" : "lg:opacity-35"}`}>{c.title}</h3>
            <p className={`copy mt-4 transition-opacity duration-500 ${i === active ? "opacity-100" : "lg:opacity-50"}`}>{c.body}</p>
            {/* On small screens the picture sits under each chapter */}
            {!visual && <Image src={c.image} alt="" width={1200} height={800} quality={90} sizes="100vw" className={`mt-6 aspect-[3/2] w-full rounded-2xl border-[6px] border-white bg-wash shadow-xl lg:hidden ${c.fit === "contain" ? "object-contain" : "object-cover object-top"}`} />}
          </li>
        ))}
      </ol>
      {visual ? (
        <div className="sticky top-16 z-10 order-first -mx-6 h-[34svh] self-start border-b border-line bg-white/90 backdrop-blur-sm lg:order-none lg:top-[16vh] lg:mx-0 lg:h-[68svh] lg:max-h-[38rem] lg:rounded-3xl lg:border lg:bg-wash" aria-hidden="true">
          {visual(active)}
          <span className="absolute bottom-3 left-4 rounded-full bg-ink px-3 py-1.5 font-mono text-[0.78rem] text-white lg:bottom-4">{chapters[active].year}</span>
        </div>
      ) : (
      <div className="hidden lg:block">
        <div className="sticky top-[18vh] aspect-[4/3.4] overflow-hidden rounded-3xl border-8 border-white bg-wash shadow-[0_40px_80px_-40px_rgb(14_15_20/0.5)]">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={active}
              className="absolute inset-0"
              initial={reduce ? false : { opacity: 0, scale: 1.08, clipPath: "inset(0 0 100% 0 round 16px)" }}
              animate={{ opacity: 1, scale: 1, clipPath: "inset(0 0 0% 0 round 16px)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image src={chapters[active].image} alt={chapters[active].title} fill quality={90} sizes="40rem" className={chapters[active].fit === "contain" ? "object-contain p-6" : "object-cover object-top"} />
            </motion.div>
          </AnimatePresence>
          <span className="absolute bottom-4 left-4 rounded-full bg-ink px-3 py-1.5 font-mono text-[0.8rem] text-white">{chapters[active].year}</span>
        </div>
      </div>
      )}
    </div>
  );
}
