"use client";

import { Suspense, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { Studio, clay } from "./parts";
import { stackIcons } from "@/data/stackIcons";

/** Turns a 24x24 SVG path into an extruded, centred 3D shape. */
function logoGeometry(path: string) {
  const data = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${path}"/></svg>`);
  const shapes = data.paths.flatMap((p) => SVGLoader.createShapes(p));
  const geo = new THREE.ExtrudeGeometry(shapes, { depth: 1.4, bevelEnabled: true, bevelThickness: 0.35, bevelSize: 0.22, bevelSegments: 3, curveSegments: 10 });
  geo.center();
  geo.scale(0.024, 0.024, 0.024);
  geo.rotateX(Math.PI); // SVG y points down; rotating keeps the faces facing out (a negative scale would flip them)
  return geo;
}

/** Dark logos (Next.js, Vercel…) are drawn white on a dark coin so they stay visible. */
function isDark(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const l = (0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255;
  return l < 0.25;
}

function Coin({ icon, position, onHover }: { icon: (typeof stackIcons)[number]; position: THREE.Vector3; onHover: (n: string | null) => void }) {
  const g = useRef<THREE.Group>(null);
  const spin = useRef(0);
  const hovered = useRef(false);
  const dark = isDark(icon.hex);
  const geo = useMemo(() => logoGeometry(icon.path), [icon.path]);
  const mats = useMemo(
    () => ({
      coin: clay(dark ? "#0e0f14" : "#ffffff"),
      logo: new THREE.MeshPhysicalMaterial({ color: dark ? "#ffffff" : icon.hex, roughness: 0.3, clearcoat: 0.8 }),
    }),
    [dark, icon.hex],
  );
  useFrame((s, dt) => {
    if (!g.current) return;
    // always face the camera, plus any spin from a click
    g.current.lookAt(s.camera.position);
    spin.current = THREE.MathUtils.damp(spin.current, 0, 2.2, dt);
    g.current.rotateY(spin.current);
    const sc = hovered.current ? 1.25 : 1;
    g.current.scale.setScalar(THREE.MathUtils.damp(g.current.scale.x, sc, 8, dt));
  });
  return (
    <group
      ref={g}
      position={position}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        hovered.current = true;
        onHover(icon.name);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        hovered.current = false;
        onHover(null);
        document.body.style.cursor = "";
      }}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        spin.current = Math.PI * 4;
      }}
    >
      <mesh material={mats.coin} rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[0.42, 0.42, 0.1, 48]} />
      </mesh>
      <mesh geometry={geo} material={mats.logo} position={[0, 0, 0.06]} />
      <mesh geometry={geo} material={mats.logo} position={[0, 0, -0.06]} rotation-y={Math.PI} />
    </group>
  );
}

function Orbit({ progress, onHover }: { progress: React.RefObject<number>; onHover: (n: string | null) => void }) {
  const g = useRef<THREE.Group>(null);
  const drag = useRef({ on: false, x: 0, vel: 0, extra: 0 });
  // Points spread evenly over a sphere (Fibonacci lattice)
  const points = useMemo(() => {
    const n = stackIcons.length;
    return stackIcons.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = Math.PI * (3 - Math.sqrt(5)) * i;
      return new THREE.Vector3(Math.cos(th) * r, y * 0.85, Math.sin(th) * r).multiplyScalar(1.75);
    });
  }, []);
  useFrame((s, dt) => {
    if (!g.current) return;
    const d = drag.current;
    if (!d.on) {
      d.vel = THREE.MathUtils.damp(d.vel, 0.18, 1.5, dt);
      d.extra += d.vel * dt;
    }
    // scroll turns the globe too
    g.current.rotation.y = d.extra + (progress.current ?? 0) * Math.PI * 1.5;
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, -s.pointer.y * 0.25 + 0.15, 3, dt);
  });
  return (
    <group
      ref={g}
      onPointerDown={(e) => {
        drag.current.on = true;
        drag.current.x = e.clientX;
        (e.target as Element)?.setPointerCapture?.(e.pointerId);
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (!d.on) return;
        const dx = (e.clientX - d.x) * 0.008;
        d.x = e.clientX;
        d.extra += dx;
        d.vel = dx * 30;
      }}
      onPointerUp={() => (drag.current.on = false)}
      onPointerLeave={() => (drag.current.on = false)}
    >
      {/* invisible sphere so the empty space between coins can be dragged */}
      <mesh>
        <sphereGeometry args={[1.9, 16, 16]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      {stackIcons.map((icon, i) => (
        <Coin key={icon.name} icon={icon} position={points[i]} onHover={onHover} />
      ))}
    </group>
  );
}

/** Every technology I use, as a 3D logo on a globe. Drag to spin, hover for the name, click a logo to flip it. */
export default function StackOrbit({ progress }: { progress: React.RefObject<number> }) {
  const [name, setName] = useState<string | null>(null);
  return (
    <div className="relative h-full w-full">
      <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0.3, 6.2], fov: 38 }} gl={{ antialias: true, alpha: true }}>
        <Studio />
        <Suspense fallback={null}>
          <Orbit progress={progress} onHover={setName} />
        </Suspense>
      </Canvas>
      <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-3 py-1.5 font-mono text-[0.8rem] text-white">
        {name ?? "Drag to spin, hover a logo"}
      </span>
    </div>
  );
}
