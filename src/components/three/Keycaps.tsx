"use client";

// Keycaps that drop into a tray and can be flicked. The physics is a few lines
// written for exactly this (boxes, a floor, four walls), which replaced a 2 MB
// physics engine download.
import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { FastShadow, Studio, clay } from "./parts";

/* ---------------- Keycaps with skill legends ---------------- */

function legend(text: string, bg: string, fg: string) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = bg;
  g.fillRect(0, 0, 256, 256);
  const family = getComputedStyle(document.body).getPropertyValue("--font-geist-mono").trim() || "monospace";
  let size = 56;
  g.font = `600 ${size}px ${family}`;
  while (g.measureText(text).width > 210 && size > 22) {
    size -= 2;
    g.font = `600 ${size}px ${family}`;
  }
  g.fillStyle = fg;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, 128, 132);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

const capColors: [string, string][] = [
  ["#ffffff", "#0e0f14"],
  ["#1463ff", "#ffffff"],
  ["#ffd60a", "#0e0f14"],
  ["#0e0f14", "#ffffff"],
  ["#ff7ab6", "#0e0f14"],
  ["#8b6cff", "#ffffff"],
];

type Body = { p: THREE.Vector3; v: THREE.Vector3; r: THREE.Euler; w: THREE.Vector3 };

const HALF_H = 0.21; // half the keycap height
const SIZE = 0.88; // footprint, a touch under the 0.9 mesh so neighbours can touch
const X_MAX = 2.65 - 0.45;
const Z_MIN = -1.45 + 0.45;
const Z_MAX = 1.35 - 0.45;
const GRAVITY = -12;

/** One small step for every key: gravity, floor, walls, and keys resting on or pushing each other. */
function step(bodies: Body[], dt: number) {
  for (const b of bodies) {
    b.v.y += GRAVITY * dt;
    b.p.addScaledVector(b.v, dt);
    b.r.x += b.w.x * dt;
    b.r.y += b.w.y * dt;
    b.r.z += b.w.z * dt;
    if (b.p.y < HALF_H) {
      b.p.y = HALF_H;
      b.v.y = b.v.y < -1.2 ? -b.v.y * 0.35 : 0;
      b.v.x *= 0.86;
      b.v.z *= 0.86;
    }
    if (Math.abs(b.p.x) > X_MAX) {
      b.p.x = Math.sign(b.p.x) * X_MAX;
      b.v.x *= -0.4;
    }
    if (b.p.z < Z_MIN || b.p.z > Z_MAX) {
      b.p.z = THREE.MathUtils.clamp(b.p.z, Z_MIN, Z_MAX);
      b.v.z *= -0.4;
    }
  }
  for (let i = 0; i < bodies.length; i++) {
    for (let j = i + 1; j < bodies.length; j++) {
      const a = bodies[i], c = bodies[j];
      const dx = a.p.x - c.p.x, dz = a.p.z - c.p.z;
      const d = Math.hypot(dx, dz);
      const dy = a.p.y - c.p.y;
      if (d >= SIZE || Math.abs(dy) >= HALF_H * 2) continue;
      if (Math.abs(dy) > HALF_H * 1.2) {
        // one landed on the other: rest it on top
        const [top, under] = dy > 0 ? [a, c] : [c, a];
        top.p.y = under.p.y + HALF_H * 2;
        if (top.v.y < 0) top.v.y = top.v.y < -1.2 ? -top.v.y * 0.3 : 0;
        top.v.x *= 0.9;
        top.v.z *= 0.9;
      } else {
        // side by side: push apart
        const push = (SIZE - d) / 2;
        const nx = d > 1e-4 ? dx / d : 1, nz = d > 1e-4 ? dz / d : 0;
        a.p.x += nx * push;
        a.p.z += nz * push;
        c.p.x -= nx * push;
        c.p.z -= nz * push;
      }
    }
  }
  for (const b of bodies) {
    // settle flat once down, keep the spin around the vertical axis
    const resting = b.v.y === 0;
    const k = resting ? Math.min(1, dt * 8) : 0;
    b.r.x += (0 - b.r.x) * k;
    b.r.z += (0 - b.r.z) * k;
    b.w.multiplyScalar(resting ? 1 - Math.min(1, dt * 6) : 1);
  }
}

function Keycap({ label, i, group, onFlick }: { label: string; i: number; group: (g: THREE.Group | null) => void; onFlick: () => void }) {
  const [bg, fg] = capColors[i % capColors.length];
  const mats = useMemo(() => {
    const side = clay(bg);
    const top = new THREE.MeshPhysicalMaterial({ map: legend(label, bg, fg), roughness: 0.35, clearcoat: 0.5 });
    return { side, top };
  }, [label, bg, fg]);
  return (
    <group
      ref={group}
      onClick={(e) => {
        e.stopPropagation();
        onFlick();
      }}
      onPointerOver={() => (document.body.style.cursor = "grab")}
      onPointerOut={() => (document.body.style.cursor = "")}
    >
      <RoundedBox args={[0.9, 0.42, 0.9]} radius={0.12} smoothness={4} material={mats.side} />
      <mesh position={[0, 0.215, 0]} rotation-x={-Math.PI / 2} material={mats.top}>
        <planeGeometry args={[0.68, 0.68]} />
      </mesh>
    </group>
  );
}

function Keys({ labels, reduced }: { labels: string[]; reduced: boolean }) {
  const groups = useRef<(THREE.Group | null)[]>([]);
  const bodies = useMemo(() => {
    const list: Body[] = labels.map((_, i) => ({
      p: new THREE.Vector3(((i % 5) - 2) * (labels.length <= 6 ? 0.8 : 1.05), 2 + Math.floor(i / 5) * 0.9 + Math.random() * 0.4, (Math.random() - 0.5) * 1.4),
      v: new THREE.Vector3(),
      r: new THREE.Euler(Math.random() * 0.6, Math.random() * 3, Math.random() * 0.6),
      w: new THREE.Vector3((Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2),
    }));
    // with reduced motion, start them already settled
    if (reduced) for (let n = 0; n < 600; n++) step(list, 1 / 120);
    return list;
  }, [labels, reduced]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 1 / 30);
    if (!reduced) for (let n = 0; n < 4; n++) step(bodies, dt / 4);
    bodies.forEach((b, i) => {
      const g = groups.current[i];
      if (!g) return;
      g.position.copy(b.p);
      g.rotation.copy(b.r);
    });
  });

  return (
    <>
      {labels.map((l, i) => (
        <Keycap
          key={l}
          label={l}
          i={i}
          group={(g) => (groups.current[i] = g)}
          onFlick={() => {
            const b = bodies[i];
            b.v.set((Math.random() - 0.5) * 2, 4.5 + Math.random(), (Math.random() - 0.5) * 2);
            b.w.set((Math.random() - 0.5) * 9, (Math.random() - 0.5) * 9, (Math.random() - 0.5) * 9);
          }}
        />
      ))}
    </>
  );
}

/** Pulls the camera back on narrow canvases so the whole tray stays in view. */
function FitTray() {
  const { size, camera } = useThree();
  const cam = camera as THREE.PerspectiveCamera;
  const aspect = size.width / size.height;
  // distance that fits the tray's width (about 5.8 units) in view, at any aspect
  const vfov = THREE.MathUtils.degToRad(cam.fov);
  const hfov = 2 * Math.atan(Math.tan(vfov / 2) * aspect);
  const dist = Math.max(6.2, 2.9 / Math.tan(hfov / 2) + 1.2);
  const dir = new THREE.Vector3(0, 0.75, 0.66).normalize();
  cam.position.copy(dir.multiplyScalar(dist));
  cam.lookAt(0, 0.2, 0);
  return null;
}

/** Keycaps for each skill fall into a tray. Click one to throw it. */
export function KeycapsScene({ labels, reduced }: { labels: string[]; reduced: boolean }) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: labels.length <= 6 ? [0, 4.3, 3.9] : labels.length <= 10 ? [0, 5.2, 4.6] : [0, 6.2, 5.4], fov: 40 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }} onCreated={({ camera }) => camera.lookAt(0, 0.2, 0)}>
      <Studio />
      <Suspense fallback={null}>
        <FitTray />
        <Keys labels={labels} reduced={reduced} />
        <FastShadow position={[0, 0.001, 0]} opacity={0.3} scale={12} blur={2} far={2} />
      </Suspense>
    </Canvas>
  );
}

