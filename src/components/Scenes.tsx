"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { WhenVisible } from "./Lazy";
import { tex } from "@/lib/tex";

const HeroScene = dynamic(() => import("./three/HeroScene"), { ssr: false });
const DevicesScene = dynamic(() => import("./three/DevicesScene"), { ssr: false });
const TrophyScene = dynamic(() => import("./three/TrophyScene"), { ssr: false });
const LaptopScene = dynamic(() => import("./three/LaptopScene"), { ssr: false });

/** Reduced-motion preference and WebGL support, read once on the client. */
export function use3D() {
  const [state, setState] = useState({ ready: false, reduced: false, webgl: true });
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let webgl = true;
    try {
      const c = document.createElement("canvas");
      webgl = !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      webgl = false;
    }
    setState({ ready: true, reduced: mq.matches, webgl });
    const onChange = () => setState((s) => ({ ...s, reduced: mq.matches }));
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return state;
}

/** Shown while the scene loads, or instead of it without WebGL. */
function Still({ src, alt }: { src?: string; alt: string }) {
  if (!src) return <div className="h-full w-full" aria-hidden="true" />;
  return (
    <div className="grid h-full w-full place-items-center p-6">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={tex(src)} alt={alt} width={1280} height={800} loading="lazy" decoding="async" className="win h-auto max-h-full w-auto max-w-full" />
    </div>
  );
}

export function Hero3D({ images }: { images: string[] }) {
  const s = use3D();
  if (!s.ready || !s.webgl) return <Still src={images[0]} alt="" />;
  return <WhenVisible><HeroScene images={images} reduced={s.reduced} /></WhenVisible>;
}

export function Devices3D({ pairs }: { pairs: { desktop: string; mobile: string }[] }) {
  const s = use3D();
  if (!s.ready || !s.webgl) return <Still src={pairs[0]?.desktop} alt="" />;
  return <WhenVisible><DevicesScene pairs={pairs} reduced={s.reduced} /></WhenVisible>;
}

export function Trophy3D() {
  const s = use3D();
  if (!s.ready || !s.webgl) return <Still alt="" />;
  return <WhenVisible><TrophyScene reduced={s.reduced} /></WhenVisible>;
}

export function Laptop3D({ src }: { src: string }) {
  const s = use3D();
  if (!s.ready || !s.webgl) return <Still src={src} alt="" />;
  return <WhenVisible><LaptopScene src={src} reduced={s.reduced} /></WhenVisible>;
}

const JourneyScene = dynamic(() => import("./three/StoryScenes").then((m) => m.JourneyScene), { ssr: false });
const WalkScene = dynamic(() => import("./three/StoryScenes").then((m) => m.WalkScene), { ssr: false });

export function Journey3D({ active }: { active: number }) {
  const s = use3D();
  if (!s.ready || !s.webgl) return null;
  return <WhenVisible><JourneyScene active={active} reduced={s.reduced} screen="/projects/zp-battle-zone/cover.jpg" photo="/events/agrithon-2025.jpg" /></WhenVisible>;
}

export function Walk3D({ images, active, phoneAt }: { images: string[]; active: number; phoneAt: number }) {
  const s = use3D();
  if (!s.ready || !s.webgl) return null;
  return <WhenVisible><WalkScene images={images} active={active} phoneAt={phoneAt} reduced={s.reduced} /></WhenVisible>;
}

const ServicesScene = dynamic(() => import("./three/StoryScenes").then((m) => m.ServicesScene), { ssr: false });

export function Services3D({ active }: { active: number }) {
  const s = use3D();
  if (!s.ready || !s.webgl) return null;
  return <WhenVisible><ServicesScene active={active} reduced={s.reduced} /></WhenVisible>;
}
