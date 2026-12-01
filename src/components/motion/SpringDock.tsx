"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion, type MotionValue, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";

export type DockItemData = {
  label: string;
  href: string;
  external?: boolean;
  icon: React.ReactNode;
  onClick?: () => void;
};

/**
 * Motion-Primitives style spring dock: items magnify smoothly based on pointer proximity.
 */
export function SpringDock({
  items,
  className = "",
  distance = 130,
  magnification = 62,
  baseSize = 44,
}: {
  items: DockItemData[];
  className?: string;
  distance?: number;
  magnification?: number;
  baseSize?: number;
}) {
  const mouseX = useMotionValue(Infinity);

  return (
    <div
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={`glass-pill inline-flex h-[3.85rem] items-end gap-2.5 rounded-2xl px-3 pb-2.5 ${className}`}
      role="toolbar"
      aria-label="Quick links dock"
    >
      {items.map((item) => (
        <DockIcon
          key={item.label}
          item={item}
          mouseX={mouseX}
          distance={distance}
          magnification={magnification}
          baseSize={baseSize}
        />
      ))}
    </div>
  );
}

function DockIcon({
  item,
  mouseX,
  distance,
  magnification,
  baseSize,
}: {
  item: DockItemData;
  mouseX: MotionValue<number>;
  distance: number;
  magnification: number;
  baseSize: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const reduce = useReducedMotion();

  const mouseDistance = useTransform(mouseX, (val) => {
    const rect = ref.current?.getBoundingClientRect() ?? { x: 0, width: baseSize };
    return val - rect.x - rect.width / 2;
  });

  const widthTransform = useTransform(mouseDistance, [-distance, 0, distance], [baseSize, magnification, baseSize]);
  const width = useSpring(widthTransform, { mass: 0.12, stiffness: 220, damping: 16 });

  const inner = (
    <motion.div
      ref={ref}
      style={reduce ? { width: baseSize, height: baseSize } : { width, height: width }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative grid place-items-center rounded-xl border border-line/80 bg-white/90 text-ink shadow-sm transition-colors hover:border-blue hover:bg-blue hover:text-white"
    >
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, y: 6, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.92 }}
            transition={{ duration: 0.16 }}
            className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-ink px-2.5 py-1 font-mono text-[0.7rem] text-white shadow-md"
          >
            {item.label}
          </motion.span>
        )}
      </AnimatePresence>
      <span className="grid place-items-center">{item.icon}</span>
    </motion.div>
  );

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noreferrer"
        aria-label={item.label}
        onClick={item.onClick}
        className="focus-visible:outline-blue"
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={item.href} aria-label={item.label} onClick={item.onClick} className="focus-visible:outline-blue">
      {inner}
    </Link>
  );
}
