"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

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
      <img src={src} alt={alt} className="win max-h-full w-auto max-w-full" />
    </div>
  );
}

export function Hero3D({ images }: { images: string[] }) {
  const s = use3D();
  if (!s.ready || !s.webgl) return <Still src={images[0]} alt="" />;
  return <HeroScene images={images} reduced={s.reduced} />;
}

export function Devices3D({ images }: { images: string[] }) {
  const s = use3D();
  if (!s.ready || !s.webgl) return <Still src={images[0]} alt="" />;
  return <DevicesScene images={images} reduced={s.reduced} />;
}

export function Trophy3D() {
  const s = use3D();
  if (!s.ready || !s.webgl) return <Still alt="" />;
  return <TrophyScene reduced={s.reduced} />;
}

export function Laptop3D({ src }: { src: string }) {
  const s = use3D();
  if (!s.ready || !s.webgl) return <Still src={src} alt="" />;
  return <LaptopScene src={src} reduced={s.reduced} />;
}
