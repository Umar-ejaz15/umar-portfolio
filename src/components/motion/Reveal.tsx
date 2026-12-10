"use client";

import { motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, animate } from "motion/react";
import { Children, useEffect, useRef, useState } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

/** Crisp 3D perspective lift-in when scrolled into view (zero blurry GPU thrashing). */
export function Reveal({
  children,
  delay = 0,
  y = 26,
  className = "",
  as = "div",
  immediate = false,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "p" | "span";
  immediate?: boolean;
}) {
  const reduce = useReducedMotion();
  const M = motion[as];
  return (
    <M
      className={className}
      style={reduce || immediate ? undefined : { transformPerspective: 1200 }}
      initial={reduce || immediate ? false : { opacity: 0, y, rotateX: 8, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.78, ease, delay }}
    >
      {children}
    </M>
  );
}

/** Reveals each child one after another with crisp 3D depth. */
export function Stagger({ children, className = "", gap = 0.075, as = "ul" }: { children: React.ReactNode; className?: string; gap?: number; as?: "ul" | "ol" | "div" }) {
  const reduce = useReducedMotion();
  const M = motion[as];
  return (
    <M
      className={className}
      initial={reduce ? false : "hide"}
      whileInView="show"
      viewport={{ once: true, amount: "some" }}
      variants={{ show: { transition: { staggerChildren: gap } } }}
    >
      {Children.map(children, (c) => c)}
    </M>
  );
}

export function StaggerItem({ children, className = "", as = "li" }: { children: React.ReactNode; className?: string; as?: "li" | "div" }) {
  const M = motion[as];
  return (
    <M
      className={className}
      style={{ transformPerspective: 1200 }}
      variants={{
        hide: { opacity: 0, y: 28, rotateX: 10, scale: 0.97 },
        show: { opacity: 1, y: 0, rotateX: 0, scale: 1, transition: { duration: 0.72, ease } },
      }}
    >
      {children}
    </M>
  );
}

/** Scroll-scrubbed 3D depth hinge: gently pitches a showcase container out of perspective as you scroll past it. */
export function ScrollTilt3D({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });
  const rotateX = useTransform(smooth, [0, 1], [12, 0]);
  const scale = useTransform(smooth, [0, 1], [0.95, 1]);
  const y = useTransform(smooth, [0, 1], [36, 0]);

  return (
    <div ref={ref} style={{ perspective: 1400 }}>
      <motion.div className={className} style={reduce ? undefined : { rotateX, scale, y, transformOrigin: "50% 100%" }}>
        {children}
      </motion.div>
    </div>
  );
}

/** Headline whose words rise out of a mask, one after another. */
export function SplitWords({ text, className = "", delay = 0, inView = true }: { text: string; className?: string; delay?: number; inView?: boolean }) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  return (
    <motion.span
      className={className}
      aria-label={text}
      initial={reduce ? false : "hide"}
      {...(inView ? { whileInView: "show", viewport: { once: true } } : { animate: "show" })}
      variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: delay } } }}
    >
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span className="inline-block" variants={{ hide: { y: "105%" }, show: { y: "0%", transition: { duration: 0.9, ease } } }}>
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/** Counts up to `to` when visible. */
export function CountUp({ to, suffix = "", className = "" }: { to: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!seen || reduce) return;
    const c = animate(0, to, { duration: 1.6, ease, onUpdate: (n) => setV(Math.round(n)) });
    return () => c.stop();
  }, [seen, to, reduce]);
  return (
    <span ref={ref} className={className}>
      {v.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

/** Pulls toward the pointer a little: used on primary buttons. */
export function Magnetic({ children, strength = 0.25 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 18 });
  const sy = useSpring(y, { stiffness: 250, damping: 18 });
  const reduce = useReducedMotion();
  return (
    <motion.span
      ref={ref}
      className="inline-block"
      style={reduce ? undefined : { x: sx, y: sy }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

/** Tilts a card toward the pointer in 3D. */
export function Tilt({ children, className = "", max = 6 }: { children: React.ReactNode; className?: string; max?: number }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 20 });
  const sry = useSpring(ry, { stiffness: 200, damping: 20 });
  const reduce = useReducedMotion();
  const glareX = useTransform(sry, [-max, max], ["0%", "100%"]);
  return (
    <motion.div
      className={`relative [transform-style:preserve-3d] ${className}`}
      style={reduce ? undefined : { rotateX: srx, rotateY: sry, transformPerspective: 1100 }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 2 * max);
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 2 * max);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      {children}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 [.group:hover_&]:opacity-100"
        style={{ background: useTransform(glareX, (gx) => `radial-gradient(circle at ${gx} 0%, rgb(255 255 255 / 0.35), transparent 55%)`) }}
      />
    </motion.div>
  );
}
