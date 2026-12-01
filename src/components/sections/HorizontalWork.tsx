"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import type { Project } from "@/data/site";

/**
 * Bulletproof horizontal showcase using native CSS `position: sticky` + `motion/react` `useScroll`.
 * Unlike GSAP `pin: true` (`position: fixed`), this can NEVER teleport off-screen or leave a blank
 * white gap regardless of ancestor transforms, Lenis smooth scrolling, or React 19 route transitions.
 */
export default function HorizontalWork({
  projects,
  heading,
}: {
  projects: Project[];
  heading: React.ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();

  const [isDesktop, setIsDesktop] = useState(false);
  const [travel, setTravel] = useState(0);
  const [sectionHeight, setSectionHeight] = useState<number | undefined>(undefined);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");

    const measure = () => {
      const desktop = mq.matches && !reduce;
      setIsDesktop(desktop);
      if (!desktop || !trackRef.current) {
        setTravel(0);
        setSectionHeight(undefined);
        return;
      }
      const dist = Math.max(0, trackRef.current.scrollWidth - window.innerWidth + 80);
      setTravel(dist);
      // Tall enough for smooth horizontal scrub without feeling sluggish
      setSectionHeight(Math.round(window.innerHeight + dist * 0.85));
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    mq.addEventListener("change", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      mq.removeEventListener("change", measure);
    };
  }, [reduce, projects.length]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 150, damping: 28, mass: 0.25 });
  const x = useTransform(smooth, [0, 1], [0, -travel]);

  return (
    <section
      ref={sectionRef}
      style={isDesktop && sectionHeight ? { height: `${sectionHeight}px` } : undefined}
      className="relative bg-ink text-white"
      aria-label="Selected projects"
    >
      <div className="py-20 lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:overflow-hidden lg:py-0">
        <div className="wrap flex flex-wrap items-end justify-between gap-6">
          {heading}
          <Link
            href="/work"
            className="btn border-[1.5px] border-white/40 text-white hover:bg-white hover:text-ink"
          >
            ALL 26 PROJECTS →
          </Link>
        </div>

        <motion.ul
          ref={trackRef}
          style={isDesktop ? { x } : undefined}
          className="mt-12 flex flex-col gap-12 px-5 will-change-transform lg:mt-12 lg:w-max lg:flex-row lg:gap-10 lg:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] lg:pr-20"
        >
          {projects.map((p, idx) => (
            <li key={p.slug} className="lg:w-[min(42rem,56vw)]">
              <Link href={`/work/${p.slug}`} className="group block">
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-[0_24px_56px_-24px_rgb(0_0_0/0.6)] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:border-white/25">
                  <Image
                    src={p.image}
                    alt={`${p.name} home page`}
                    width={2400}
                    height={1500}
                    quality={90}
                    sizes="(min-width: 1024px) 42rem, 100vw"
                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <div className="flex items-baseline gap-3">
                    <span className="serif-accent text-xl text-yellow">0{idx + 1}</span>
                    <h3 className="text-[clamp(1.55rem,2.4vw,2.25rem)] transition-colors group-hover:text-yellow">
                      {p.name}
                    </h3>
                  </div>
                  <span className="shrink-0 font-mono text-[0.76rem] text-white/50">
                    {p.category} · {p.year}
                  </span>
                </div>
                <p className="mt-1.5 font-sans text-[0.94rem] text-white/70">{p.tagline}</p>
              </Link>
            </li>
          ))}
        </motion.ul>

        <div className="wrap mt-10 hidden lg:block" aria-hidden="true">
          <div className="h-0.5 w-full overflow-hidden rounded-full bg-white/10">
            <motion.span
              style={{ scaleX: smooth }}
              className="block h-full origin-left bg-yellow"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
