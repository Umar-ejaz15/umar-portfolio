"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { boot, useBootPhase } from "@/lib/boot";
import { Logo } from "./Logo";
import type { MorphTarget } from "./three/LoaderScene";

const LoaderScene = dynamic(() => import("./three/LoaderScene"), { ssr: false });

const PHOTO = "/tex/events/profile-photo.webp";
const MIN_MS = 480; // crisp & snappy — shows the dot robot without making visitors wait
const MAX_MS = 3200; // hard cap so slow devices enter fast

const LINES = ["Compiling pixels", "Warming up the GPU", "Waking the rubber duck", "Feeding the office cat", "Polishing the 3D logos", "Almost there"];

/**
 * First-load screen. A dot robot builds up as the page's assets load,
 * then flies into the hero and becomes the portrait.
 */
export default function Loader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const phase = useBootPhase();
  const [pct, setPct] = useState(0);
  const [line, setLine] = useState(0);
  const [scene, setScene] = useState<"none" | "3d">("none");
  const [sceneReady, setSceneReady] = useState(false);
  const progress = useRef(0);
  const target = useRef<MorphTarget | null>(null);
  const [targetState, setTargetState] = useState<MorphTarget | null | undefined>(undefined);

  // Figure out where the portrait is and whether we can draw in 3D at all.
  useEffect(() => {
    if (boot.phase() !== "loading") return;

    if (!isHome) {
      boot.set("done");
      return;
    }

    // Never block search crawlers, Core Web Vitals audits, or inner pages without a hero portrait.
    const ua = navigator.userAgent || "";
    const isBotOrAudit =
      /Googlebot|Bingbot|Slurp|DuckDuckBot|Baiduspider|YandexBot|Chrome-Lighthouse|PageSpeed|PTST|GPTBot|OAI-SearchBot|ClaudeBot|PerplexityBot|Applebot|LinkedInBot|Twitterbot|facebookexternalhit/i.test(
        ua,
      );
    const el = document.getElementById("hero-portrait");
    if (!el || isBotOrAudit) {
      boot.set("done");
      return;
    }

    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    document.documentElement.style.overflow = "hidden";

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let webgl = false;
    try {
      const c = document.createElement("canvas");
      webgl = !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      webgl = false;
    }
    if (el && webgl && !reduced) {
      const r = el.getBoundingClientRect();
      target.current = { rect: { left: r.left, top: r.top, width: r.width, height: r.height }, n: r.width < 500 ? 120 : 160, src: PHOTO };
    }
    setTargetState(target.current);
    if (webgl && !reduced) setScene("3d");

    // Only block on what the above-the-fold hero actually needs; warm everything else in the background.
    const waitFor = <T,>(p: Promise<T>) => p.then(() => undefined).catch(() => undefined);
    const tasks: Promise<void>[] = [
      waitFor(document.fonts?.ready ?? Promise.resolve()),
    ];
    if (target.current) {
      tasks.push(
        waitFor(import("./three/cloud").then((m) => m.getCloud(PHOTO, target.current!.n))),
        new Promise<void>((res) => {
          if (boot.heroReady()) return res();
          const off = boot.subscribe(() => boot.heroReady() && (off(), res()));
        }),
      );
    }
    // Passively warm 3D Navbar + below-the-fold 3D chunks after initial paint so they open instantly
    const warm = () => {
      void import("./three/NavScene");
      if (el) {
        void import("./three/StoryScenes");
        void import("./three/Toys");
        void import("./three/Cat");
        void import("./three/StackOrbit");
        void import("./three/Pipeline");
      }
    };
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(warm);
    } else {
      globalThis.setTimeout(warm, 600);
    }
    let done = 0;
    tasks.forEach((t) => t.then(() => done++));

    const t0 = performance.now();
    let raf = 0;
    let shown = 0;
    let last = t0;
    const tick = () => {
      const now = performance.now();
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const elapsed = now - t0;
      const real = done / tasks.length;
      // never run ahead of the clock, so the robot has time to build
      const cap = Math.min(1, elapsed / MIN_MS);
      const want = elapsed > MAX_MS ? 1 : Math.min(real, cap);
      // eases toward the target, but never slower than 60% a second, whatever the frame rate
      const gap = want - shown;
      if (gap > 0) shown += Math.min(gap, Math.max(gap * (1 - Math.exp(-dt * 7)), dt * 0.6));
      progress.current = shown;
      setPct(Math.floor(shown * 100));
      if (shown >= 1) {
        boot.set("morph");
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const lines = window.setInterval(() => setLine((l) => Math.min(l + 1, LINES.length - 1)), 900);
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(lines);
    };
  }, [isHome]);

  // Start of the hand-off: re-measure the portrait (fonts may have moved it).
  useEffect(() => {
    if (phase !== "morph") return;
    window.scrollTo(0, 0);
    const el = document.getElementById("hero-portrait");
    if (el && target.current) {
      const r = el.getBoundingClientRect();
      Object.assign(target.current.rect, { left: r.left, top: r.top, width: r.width, height: r.height });
    }
    // Without the 3D scene there is nothing to fly: just fade out.
    // With it, the scene ends the morph; the timer is a safety net if the GPU stalls.
    const id = window.setTimeout(() => boot.set("done"), scene !== "3d" || !sceneReady ? 450 : 4500);
    return () => window.clearTimeout(id);
  }, [phase, scene, sceneReady]);

  useEffect(() => {
    if (phase === "done") document.documentElement.style.overflow = "";
  }, [phase]);

  const onReady = useCallback(() => setSceneReady(true), []);
  const onEnd = useCallback(() => boot.set("done"), []);

  if (!isHome || phase === "done") return null;
  const leaving = phase === "morph";

  return (
    <div id="boot-loader" data-nosnippet className="fixed inset-0 z-[200]" style={{ pointerEvents: leaving ? "none" : "auto" }} role="status" aria-live="polite" aria-label={`Loading, ${pct} percent`}>
      {/* the page shows through as soon as the robot takes off */}
      <div className="dots absolute inset-0 bg-paper transition-opacity duration-700 ease-out" style={{ opacity: leaving ? 0 : 1 }} />
      {scene === "3d" && targetState !== undefined && (
        <LoaderScene progress={progress} morph={leaving} target={targetState} onReady={onReady} onEnd={onEnd} />
      )}
      <div className="wrap pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 pb-8 transition-all duration-500" style={{ opacity: leaving ? 0 : 1, transform: leaving ? "translateY(12px)" : "none" }}>
        <div className="font-mono text-[0.85rem] leading-relaxed text-body">
          <p className="flex items-center gap-2 text-ink">
            <Logo size={28} className="shrink-0 shadow-sm" />
            Booting the portfolio
          </p>
          <p className="mt-2 min-h-[1.5em]">{LINES[line]}…</p>
        </div>
        <p className="font-sans text-[clamp(4rem,14vw,10rem)] font-bold leading-[0.8] tracking-[-0.06em] text-ink tabular-nums">
          {pct}
          <span className="text-[0.4em] text-faint">%</span>
        </p>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-1 bg-line transition-opacity duration-500" style={{ opacity: leaving ? 0 : 1 }}>
        <div className="h-full bg-blue" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
