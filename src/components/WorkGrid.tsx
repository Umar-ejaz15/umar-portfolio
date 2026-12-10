"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import type { Category, Project } from "@/data/site";
import { Tilt } from "./motion/Reveal";
import DeviceCard from "./DeviceCard";

const filters: ("All" | Category)[] = ["All", "Client work", "SaaS", "Data & AI", "Commerce"];

export default function WorkGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const shown = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <LayoutGroup>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by type">
        {filters.map((f) => {
          const count = f === "All" ? projects.length : projects.filter((p) => p.category === f).length;
          const on = f === active;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(f)}
              className={`relative h-10 rounded-full px-4 font-mono text-[0.8rem] transition-colors ${on ? "text-white" : "text-body hover:text-ink"}`}
            >
              {on && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-ink shadow-md" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              {!on && <span className="glass-pill absolute inset-0 rounded-full" />}
              <span className="relative">
                {f} <span className={on ? "text-white/60" : "text-faint"}>{count}</span>
              </span>
            </button>
          );
        })}
      </div>

      <motion.ul layout className="mt-12 grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2 md:gap-x-10">
        <AnimatePresence mode="popLayout">
          {shown.map((p, idx) => (
            <motion.li
              layout
              key={p.slug}
              className="min-w-0"
              style={idx < 2 ? undefined : { transformPerspective: 1200 }}
              initial={idx < 2 ? false : { opacity: 0, y: 24, rotateX: 6, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              viewport={{ once: true, amount: "some" }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link href={`/work/${p.slug}`} prefetch={false} className="group block">
                <Tilt className="rounded-3xl" max={6}>
                  <DeviceCard slug={p.slug} name={p.name} sizes="(min-width: 768px) 40rem, 100vw" />
                </Tilt>
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h2 className="text-2xl transition-colors group-hover:text-blue md:text-[1.7rem]">{p.name}</h2>
                  <span className="shrink-0 font-mono text-[0.76rem] text-faint">{p.category} · {p.year}</span>
                </div>
                <p className="mt-1 font-sans text-[0.94rem] text-body">{p.tagline}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 font-mono text-[0.8rem] font-semibold text-blue opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100 group-focus-visible:opacity-100">
                  Read the case study
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </span>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </LayoutGroup>
  );
}
