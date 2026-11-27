"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Thin blue bar at the top showing how far down the page you are. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return <motion.div aria-hidden="true" className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-blue" style={{ scaleX }} />;
}

const GLYPHS = "!<>-_\\/[]{}=+*^?#01";

/** Cycles through words with a code-like scramble between them. */
export function Scramble({ words, className = "", interval = 2600 }: { words: string[]; className?: string; interval?: number }) {
  const [text, setText] = useState(words[0]);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    let i = 0;
    let raf = 0;
    const id = setInterval(() => {
      const from = words[i];
      i = (i + 1) % words.length;
      const to = words[i];
      const len = Math.max(from.length, to.length);
      const start = performance.now();
      const dur = 650;
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / dur);
        let out = "";
        for (let k = 0; k < len; k++) {
          const settle = k / len;
          if (p > settle + 0.35) out += to[k] ?? "";
          else if (p > settle) out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          else out += from[k] ?? "";
        }
        setText(out);
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, interval);
    return () => {
      clearInterval(id);
      cancelAnimationFrame(raf);
    };
  }, [words, interval, reduce]);
  return (
    <span className={className} aria-live="off">
      {text}
    </span>
  );
}

/** Moves its child up or down at a different speed from the scroll (GSAP scrub). */
export function Parallax({ children, speed = 0.15, className = "" }: { children: React.ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { yPercent: speed * 100 },
        { yPercent: -speed * 100, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } },
      );
    });
    return () => ctx.revert();
  }, [speed]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Endless strip of items, used for the tech stack. */
export function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const list = [...items, ...items];
  return (
    <div className="group relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <ul
        className={`flex shrink-0 gap-3 py-2 pr-3 [animation:marquee_38s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:[animation:none] ${reverse ? "[animation-direction:reverse]" : ""}`}
        aria-label="Technologies I use"
      >
        {list.map((t, i) => (
          <li key={i} aria-hidden={i >= items.length} className="flex h-11 shrink-0 items-center gap-2 rounded-full border border-line bg-white px-5 font-mono text-[0.85rem] text-ink">
            <span className="size-1.5 rounded-full bg-blue" aria-hidden="true" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Types out terminal lines when it scrolls into view. */
export function Terminal({ lines, title = "zsh — umer@multan" }: { lines: { cmd?: string; out?: string; tone?: "ok" | "muted" }[]; title?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState<{ text: string; kind: "cmd" | "out"; tone?: string }[]>([]);
  const [started, setStarted] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setStarted(true), { threshold: 0.35 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const all = lines.flatMap((l) => [
      ...(l.cmd ? [{ text: l.cmd, kind: "cmd" as const }] : []),
      ...(l.out ? [{ text: l.out, kind: "out" as const, tone: l.tone }] : []),
    ]);
    if (reduce) {
      setShown(all);
      return;
    }
    let cancelled = false;
    (async () => {
      const acc: typeof shown = [];
      for (const line of all) {
        if (line.kind === "cmd") {
          for (let k = 1; k <= line.text.length; k++) {
            if (cancelled) return;
            setShown([...acc, { ...line, text: line.text.slice(0, k) }]);
            await new Promise((r) => setTimeout(r, 38));
          }
          await new Promise((r) => setTimeout(r, 260));
        } else {
          await new Promise((r) => setTimeout(r, 120));
        }
        acc.push(line);
        if (cancelled) return;
        setShown([...acc]);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [started, lines, reduce]);

  return (
    <div ref={ref} className="overflow-hidden rounded-2xl bg-ink text-left shadow-[0_40px_80px_-40px_rgb(14_15_20/0.7)]">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <i className="size-3 rounded-full bg-[#ff5f57]" />
        <i className="size-3 rounded-full bg-[#febc2e]" />
        <i className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-[0.75rem] text-white/50">{title}</span>
      </div>
      <pre className="min-h-[18rem] whitespace-pre-wrap p-6 font-mono text-[0.88rem] leading-7 text-white/90 md:p-8">
        {shown.map((l, i) => (
          <div key={i} className={l.kind === "out" ? (l.tone === "ok" ? "text-[#7ddc9a]" : l.tone === "muted" ? "text-white/45" : "text-white/80") : ""}>
            {l.kind === "cmd" && <span className="text-[#6ca6ff]">❯ </span>}
            {l.text}
          </div>
        ))}
        <span className="inline-block h-[1.1em] w-[0.55em] translate-y-[3px] animate-pulse bg-white/80" aria-hidden="true" />
      </pre>
    </div>
  );
}
