"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { Studio } from "./parts";

const BOUNDS = { x: 2.3, z: 1.1 };
const rand = (a: number, b: number) => a + Math.random() * (b - a);

/** A bug that scurries around. Click it: it turns green, hops, and a new bug appears. */
function Bug({ level, onSquash }: { level: number; onSquash: () => void }) {
  const g = useRef<THREE.Group>(null);
  const legs = useRef<THREE.Group>(null);
  const shell = useRef<THREE.MeshPhysicalMaterial>(null);
  const st = useRef({ target: new THREE.Vector3(rand(-2, 2), 0, rand(-1, 1)), hit: -1, pause: 0 });
  const m = useMemo(() => ({ dark: new THREE.MeshStandardMaterial({ color: "#0e0f14", roughness: 0.35 }), dot: new THREE.MeshStandardMaterial({ color: "#0e0f14" }) }), []);
  const red = useMemo(() => new THREE.Color("#ff3b5c"), []);
  const green = useMemo(() => new THREE.Color("#28c26a"), []);

  const { viewport } = useThree();
  BOUNDS.x = Math.max(0.8, Math.min(2.4, viewport.width / 2 - 0.6));
  useFrame((s, dt) => {
    const b = g.current;
    if (!b || !legs.current || !shell.current) return;
    const t = s.clock.elapsedTime;
    const S = st.current;
    if (S.hit >= 0) {
      // fixed: hop and spin, then respawn somewhere else
      const k = t - S.hit;
      b.position.y = Math.max(0, Math.sin(Math.min(k, 0.9) * Math.PI / 0.9) * 0.9);
      b.rotation.y += dt * 14;
      shell.current.color.lerp(green, 0.25);
      const sc = k > 0.9 ? Math.max(0.001, 1 - (k - 0.9) * 5) : 1;
      b.scale.setScalar(sc);
      if (k > 1.1) {
        S.hit = -1;
        b.position.set(rand(-BOUNDS.x, BOUNDS.x), 0, rand(-BOUNDS.z, BOUNDS.z));
        S.target.set(rand(-BOUNDS.x, BOUNDS.x), 0, rand(-BOUNDS.z, BOUNDS.z));
        shell.current.color.copy(red);
        b.scale.setScalar(1);
      }
      return;
    }
    // scurry toward the target, faster at higher levels
    const speed = 1.1 + Math.min(level, 12) * 0.22;
    const d = S.target.clone().sub(b.position);
    d.y = 0;
    if (S.pause > 0) {
      S.pause -= dt;
    } else if (d.length() < 0.15) {
      S.target.set(rand(-BOUNDS.x, BOUNDS.x), 0, rand(-BOUNDS.z, BOUNDS.z));
      S.pause = Math.random() < 0.35 ? rand(0.2, 0.7) : 0;
    } else {
      d.normalize();
      b.position.addScaledVector(d, speed * dt);
      const yaw = Math.atan2(-d.z, d.x);
      b.rotation.y = THREE.MathUtils.damp(b.rotation.y, yaw, 10, dt);
    }
    const moving = S.pause <= 0;
    legs.current.children.forEach((l, i) => (l.rotation.x = moving ? Math.sin(t * 22 + i * 1.7) * 0.45 : 0));
    b.position.y = moving ? Math.abs(Math.sin(t * 22)) * 0.03 : 0;
  });

  return (
    <group
      ref={g}
      position={[0, 0, 0]}
      onClick={(e) => {
        e.stopPropagation();
        if (st.current.hit >= 0) return;
        st.current.hit = -2; // HitClock swaps this for the scene clock time
        onSquash();
      }}
      onPointerOver={() => (document.body.style.cursor = "crosshair")}
      onPointerOut={() => (document.body.style.cursor = "")}
    >
      <HitClock st={st} />
      <mesh scale={[1, 0.62, 0.8]} position={[0, 0.3, 0]}>
        <sphereGeometry args={[0.45, 40, 40]} />
        <meshPhysicalMaterial ref={shell} color="#ff3b5c" roughness={0.32} clearcoat={0.6} />
      </mesh>
      {[[0.12, 0.55, 0.18], [-0.15, 0.52, -0.16], [-0.2, 0.5, 0.15], [0.15, 0.53, -0.18]].map((p, i) => (
        <mesh key={i} material={m.dot} position={p as [number, number, number]}>
          <sphereGeometry args={[0.06, 12, 12]} />
        </mesh>
      ))}
      <mesh material={m.dark} position={[0.45, 0.28, 0]}>
        <sphereGeometry args={[0.19, 24, 24]} />
      </mesh>
      {[-1, 1].map((sd) => (
        <group key={sd}>
          <mesh position={[0.56, 0.34, sd * 0.08]}>
            <sphereGeometry args={[0.055, 12, 12]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          <mesh material={m.dark} position={[0.6, 0.35, sd * 0.08]}>
            <sphereGeometry args={[0.028, 10, 10]} />
          </mesh>
          <mesh material={m.dark} position={[0.6, 0.55, sd * 0.09]} rotation={[sd * 0.35, 0, -0.55]}>
            <cylinderGeometry args={[0.012, 0.012, 0.32, 6]} />
          </mesh>
        </group>
      ))}
      <group ref={legs}>
        {[-0.22, 0, 0.22].flatMap((x) =>
          [-1, 1].map((sd) => (
            <mesh key={`${x}${sd}`} material={m.dark} position={[x, 0.1, sd * 0.32]} rotation={[sd * 0.6, 0, 0]}>
              <cylinderGeometry args={[0.018, 0.018, 0.28, 6]} />
            </mesh>
          )),
        )}
      </group>
    </group>
  );
}

/** Converts the "just clicked" marker (-2) into the scene clock time. */
function HitClock({ st }: { st: React.RefObject<{ hit: number }> }) {
  useFrame((s) => {
    if (st.current.hit === -2) st.current.hit = s.clock.elapsedTime;
  });
  return null;
}

export default function BugGame({ level, onSquash }: { level: number; onSquash: () => void }) {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 4.4, 3.6], fov: 40 }} gl={{ antialias: true, alpha: true }} onCreated={({ camera }) => camera.lookAt(0, 0, 0)}>
      <Studio />
      <Suspense fallback={null}>
        <Bug level={level} onSquash={onSquash} />
        <ContactShadows position={[0, 0.001, 0]} opacity={0.35} scale={8} blur={1.8} far={1.5} color="#1b2a55" />
      </Suspense>
    </Canvas>
  );
}
