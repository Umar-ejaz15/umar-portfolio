"use client";

import { Suspense, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Float, RoundedBox } from "@react-three/drei";
import { Physics, RigidBody, CuboidCollider, type RapierRigidBody } from "@react-three/rapier";
import * as THREE from "three";
import { Studio, clay, toy } from "./parts";

/* ---------------- Rubber duck: the classic debugging partner ---------------- */

export function DuckModel({ squeak }: { squeak: number }) {
  const root = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const m = useMemo(
    () => ({ body: clay("#ffd60a"), beak: clay("#ff8a1f"), eye: new THREE.MeshStandardMaterial({ color: "#0e0f14", roughness: 0.2 }), shine: new THREE.MeshBasicMaterial({ color: "#ffffff" }), glass: clay("#1463ff") }),
    [],
  );
  const t0 = useRef(-10);
  const last = useRef(squeak);
  useFrame((s, dt) => {
    if (!root.current || !head.current) return;
    if (squeak !== last.current) {
      last.current = squeak;
      t0.current = s.clock.elapsedTime;
    }
    const k = s.clock.elapsedTime - t0.current;
    const squash = k < 0.6 ? Math.sin(k * 22) * Math.exp(-k * 7) * 0.22 : 0;
    root.current.scale.set(1 + squash, 1 - squash, 1 + squash);
    // the head follows the pointer
    head.current.rotation.y = THREE.MathUtils.damp(head.current.rotation.y, s.pointer.x * 0.7, 4, dt);
    head.current.rotation.x = THREE.MathUtils.damp(head.current.rotation.x, -s.pointer.y * 0.35, 4, dt);
    root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, -1.05 + s.pointer.x * 0.3, 2, dt);
  });
  return (
    <group ref={root}>
      {/* body */}
      <mesh material={m.body} scale={[1.15, 0.82, 0.95]} position={[0, 0.55, 0]}>
        <sphereGeometry args={[0.75, 48, 48]} />
      </mesh>
      {/* tail */}
      <mesh material={m.body} position={[-0.78, 0.85, 0]} rotation={[0, 0, 0.9]}>
        <coneGeometry args={[0.24, 0.5, 32]} />
      </mesh>
      {/* wing */}
      <mesh material={m.body} position={[0.05, 0.6, 0.62]} scale={[0.55, 0.32, 0.18]} rotation={[0, 0, -0.25]}>
        <sphereGeometry args={[0.8, 32, 32]} />
      </mesh>
      <group ref={head} position={[0.45, 1.35, 0]}>
        <mesh material={m.body}>
          <sphereGeometry args={[0.48, 48, 48]} />
        </mesh>
        <mesh material={m.beak} position={[0.48, -0.06, 0]} scale={[1, 0.42, 0.85]}>
          <sphereGeometry args={[0.24, 32, 32]} />
        </mesh>
        {[-1, 1].map((sd) => (
          <group key={sd} position={[0.37, 0.12, sd * 0.2]}>
            <mesh material={m.eye}>
              <sphereGeometry args={[0.075, 24, 24]} />
            </mesh>
            <mesh material={m.shine} position={[0.05, 0.03, sd * 0.02]}>
              <sphereGeometry args={[0.022, 12, 12]} />
            </mesh>
            {/* developer glasses */}
            <mesh material={m.glass} position={[0.06, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
              <torusGeometry args={[0.11, 0.02, 12, 32]} />
            </mesh>
          </group>
        ))}
        <mesh material={m.glass} position={[0.44, 0.12, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 0.2, 8]} />
        </mesh>
      </group>
    </group>
  );
}

/** A rubber duck in glasses. Click it and it squeaks (bounces). */
export function DuckScene({ onSqueak }: { onSqueak?: () => void }) {
  const [n, setN] = useState(0);
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0.6, 1.4, 4.4], fov: 34 }} gl={{ antialias: true, alpha: true }}>
      <Studio />
      <Suspense fallback={null}>
        <Float speed={1.6} rotationIntensity={0.15} floatIntensity={0.35}>
          <group
            position={[0, -0.75, 0]}
            onClick={(e) => {
              e.stopPropagation();
              setN((v) => v + 1);
              onSqueak?.();
            }}
            onPointerOver={() => (document.body.style.cursor = "pointer")}
            onPointerOut={() => (document.body.style.cursor = "")}
          >
            <DuckModel squeak={n} />
          </group>
        </Float>
        <ContactShadows position={[0, -0.8, 0]} opacity={0.3} scale={5} blur={2.2} far={2} color="#1b2a55" />
      </Suspense>
    </Canvas>
  );
}

/* ---------------- Physics keycaps with skill legends ---------------- */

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

function Keycap({ label, i, start }: { label: string; i: number; start: [number, number, number] }) {
  const body = useRef<RapierRigidBody>(null);
  const [bg, fg] = capColors[i % capColors.length];
  const mats = useMemo(() => {
    const side = clay(bg);
    const top = new THREE.MeshPhysicalMaterial({ map: legend(label, bg, fg), roughness: 0.35, clearcoat: 0.5 });
    return { side, top };
  }, [label, bg, fg]);
  return (
    <RigidBody ref={body} position={start} rotation={[Math.random() * 0.6, Math.random() * 3, Math.random() * 0.6]} colliders="cuboid" restitution={0.35} friction={0.8}>
      <group
        onClick={(e) => {
          e.stopPropagation();
          body.current?.applyImpulse({ x: (Math.random() - 0.5) * 2, y: 4.5, z: (Math.random() - 0.5) * 2 }, true);
          body.current?.applyTorqueImpulse({ x: Math.random() - 0.5, y: Math.random() - 0.5, z: Math.random() - 0.5 }, true);
        }}
        onPointerOver={() => (document.body.style.cursor = "grab")}
        onPointerOut={() => (document.body.style.cursor = "")}
      >
        <RoundedBox args={[0.9, 0.42, 0.9]} radius={0.12} smoothness={4} material={mats.side} />
        <mesh position={[0, 0.215, 0]} rotation-x={-Math.PI / 2} material={mats.top}>
          <planeGeometry args={[0.68, 0.68]} />
        </mesh>
      </group>
    </RigidBody>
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

function Tray() {
  return (
    <RigidBody type="fixed" colliders={false}>
      <CuboidCollider args={[6, 0.25, 4]} position={[0, -0.25, 0]} />
      <CuboidCollider args={[0.25, 3, 4]} position={[-2.9, 2, 0]} />
      <CuboidCollider args={[0.25, 3, 4]} position={[2.9, 2, 0]} />
      <CuboidCollider args={[6, 3, 0.25]} position={[0, 2, -1.7]} />
      <CuboidCollider args={[6, 3, 0.25]} position={[0, 2, 1.6]} />
    </RigidBody>
  );
}

/** Keycaps for each skill fall into a tray. Click one to throw it. */
export function KeycapsScene({ labels, reduced }: { labels: string[]; reduced: boolean }) {
  const starts = useMemo(
    () => labels.map((_, i) => [((i % 5) - 2) * (labels.length <= 6 ? 0.8 : 1.05), 2 + Math.floor(i / 5) * 0.9 + Math.random() * 0.4, (Math.random() - 0.5) * 1.4] as [number, number, number]),
    [labels],
  );
  return (
    <Canvas dpr={[1, 2]} camera={{ position: labels.length <= 6 ? [0, 4.3, 3.9] : labels.length <= 10 ? [0, 5.2, 4.6] : [0, 6.2, 5.4], fov: 40 }} gl={{ antialias: true, alpha: true }} onCreated={({ camera }) => camera.lookAt(0, 0.2, 0)}>
      <Studio />
      <Suspense fallback={null}>
        <FitTray />
        <Physics gravity={[0, -12, 0]} paused={reduced}>
          <Tray />
          {labels.map((l, i) => (
            <Keycap key={l} label={l} i={i} start={starts[i]} />
          ))}
        </Physics>
        <ContactShadows position={[0, 0.001, 0]} opacity={0.3} scale={12} blur={2} far={2} color="#1b2a55" />
      </Suspense>
    </Canvas>
  );
}

/* ---------------- The bug (404) ---------------- */

function BugModel({ fixed }: { fixed: boolean }) {
  const g = useRef<THREE.Group>(null);
  const legs = useRef<THREE.Group>(null);
  const m = useMemo(() => ({ shell: clay("#ff3b5c"), dot: new THREE.MeshStandardMaterial({ color: "#0e0f14" }), ok: clay("#28c26a"), head: new THREE.MeshStandardMaterial({ color: "#0e0f14", roughness: 0.3 }) }), []);
  useFrame((s, dt) => {
    if (!g.current || !legs.current) return;
    const t = s.clock.elapsedTime;
    if (!fixed) {
      g.current.position.x = Math.sin(t * 0.7) * 1.1;
      g.current.rotation.y = Math.cos(t * 0.7) > 0 ? 0 : Math.PI;
      legs.current.children.forEach((l, i) => (l.rotation.x = Math.sin(t * 16 + i) * 0.35));
    } else {
      g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, t * 0.6, 4, dt);
      g.current.position.y = THREE.MathUtils.damp(g.current.position.y, 0.25, 3, dt);
    }
  });
  return (
    <group ref={g}>
      <mesh material={fixed ? m.ok : m.shell} scale={[1, 0.62, 0.8]} position={[0, 0.35, 0]}>
        <sphereGeometry args={[0.6, 48, 48]} />
      </mesh>
      {!fixed &&
        [[0.15, 0.62, 0.25], [-0.2, 0.6, -0.22], [-0.25, 0.58, 0.2], [0.2, 0.6, -0.24]].map((p, i) => (
          <mesh key={i} material={m.dot} position={p as [number, number, number]}>
            <sphereGeometry args={[0.08, 16, 16]} />
          </mesh>
        ))}
      <mesh material={m.head} position={[0.6, 0.32, 0]}>
        <sphereGeometry args={[0.24, 32, 32]} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} material={m.head} position={[0.78, 0.58, s * 0.1]} rotation={[s * 0.3, 0, -0.6]}>
          <cylinderGeometry args={[0.015, 0.015, 0.4, 8]} />
        </mesh>
      ))}
      <group ref={legs}>
        {[-0.3, 0, 0.3].flatMap((x) =>
          [-1, 1].map((s) => (
            <mesh key={`${x}${s}`} material={m.head} position={[x, 0.12, s * 0.42]} rotation={[s * 0.6, 0, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 0.35, 8]} />
            </mesh>
          )),
        )}
      </group>
    </group>
  );
}

export function BugScene({ fixed, onFix }: { fixed: boolean; onFix: () => void }) {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 2.2, 4.6], fov: 36 }} gl={{ antialias: true, alpha: true }} onCreated={({ camera }) => camera.lookAt(0, 0.3, 0)}>
      <Studio />
      <Suspense fallback={null}>
        <group
          onClick={(e) => {
            e.stopPropagation();
            onFix();
          }}
          onPointerOver={() => (document.body.style.cursor = "pointer")}
          onPointerOut={() => (document.body.style.cursor = "")}
        >
          <BugModel fixed={fixed} />
        </group>
        <ContactShadows position={[0, 0, 0]} opacity={0.3} scale={6} blur={2} far={2} color="#1b2a55" />
      </Suspense>
    </Canvas>
  );
}

export { toy };
