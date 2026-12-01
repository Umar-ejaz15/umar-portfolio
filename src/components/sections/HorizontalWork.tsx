"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Project } from "@/data/site";

gsap.registerPlugin(ScrollTrigger);

/** Pinned section where vertical scrolling moves a row of projects sideways (desktop). Stacks on mobile. */
export default function HorizontalWork({ projects, heading }: { projects: Project[]; heading: React.ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const el = track.current!;
      const dist = () => el.scrollWidth - window.innerWidth + 64;
      const tween = gsap.to(el, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: () => `+=${dist()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (st) => bar.current && (bar.current.style.transform = `scaleX(${st.progress})`),
        },
      });
      // cards tilt slightly as they travel
      gsap.utils.toArray<HTMLElement>(".hw-card").forEach((c) => {
        gsap.fromTo(c, { rotate: 2.5, y: 30 }, { rotate: -1.5, y: -10, ease: "none", scrollTrigger: { trigger: c, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} className="relative overflow-hidden bg-ink py-20 text-white lg:flex lg:h-svh lg:flex-col lg:justify-center lg:py-0" aria-label="Selected projects">
      <div className="wrap flex flex-wrap items-end justify-between gap-6">
        {heading}
        <Link href="/work" className="btn border-[1.5px] border-white/40 text-white hover:bg-white hover:text-ink">ALL 26 PROJECTS →</Link>
      </div>
      <ul ref={track} className="mt-12 flex flex-col gap-12 px-5 lg:mt-14 lg:w-max lg:flex-row lg:gap-10 lg:pl-[max(1.25rem,calc((100vw-72rem)/2))] lg:pr-16">
        {projects.map((p) => (
          <li key={p.slug} className="hw-card lg:w-[min(46rem,62vw)]">
            <Link href={`/work/${p.slug}`} className="group block">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                <Image src={p.image} alt={`${p.name} home page`} width={2400} height={1500} quality={90} sizes="(min-width: 1024px) 46rem, 100vw" className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h3 className="text-[clamp(1.6rem,2.6vw,2.4rem)] transition-colors group-hover:text-yellow">{p.name}</h3>
                <span className="shrink-0 font-mono text-[0.78rem] text-white/45">{p.category}</span>
              </div>
              <p className="mt-1 font-mono text-[0.85rem] text-white/60">{p.tagline}</p>
            </Link>
          </li>
        ))}
      </ul>
      <div className="wrap mt-10 hidden lg:block" aria-hidden="true">
        <div className="h-0.5 w-full bg-white/10">
          <span ref={bar} className="block h-full origin-left scale-x-0 bg-yellow" />
        </div>
      </div>
    </section>
  );
}
