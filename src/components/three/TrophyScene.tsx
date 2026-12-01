"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { FastShadow, Studio, clay, toy } from "./parts";

const gold = new THREE.MeshPhysicalMaterial({ color: "#e9b85c", metalness: 1, roughness: 0.22, clearcoat: 0.6, clearcoatRoughness: 0.15 });
const plinth = clay("#f2f4f8");

export function Cup() {
  const body = useMemo(() => {
    // Profile of the cup, stem and foot, revolved around Y.
    const pts = [
      [0.0, 0.0], [0.62, 0.0], [0.62, 0.08], [0.42, 0.14], [0.2, 0.22], [0.13, 0.42], [0.11, 0.78],
      [0.16, 0.9], [0.34, 1.0], [0.55, 1.18], [0.7, 1.45], [0.78, 1.8], [0.8, 2.1], [0.84, 2.16], [0.78, 2.16],
      [0.72, 1.82], [0.64, 1.48], [0.5, 1.24], [0.0, 1.1],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(pts, 56);
  }, []);
  const handle = useMemo(() => new THREE.TorusGeometry(0.27, 0.05, 16, 36, Math.PI), []);
  return (
    <group>
      <mesh geometry={body} material={gold} />
      <mesh geometry={handle} material={gold} position={[0.72, 1.6, 0]} rotation-z={-Math.PI / 2} />
      <mesh geometry={handle} material={gold} position={[-0.72, 1.6, 0]} rotation-z={Math.PI / 2} />
    </group>
  );
}

export function Medal({ color, position, phase, reduced }: { color: string; position: [number, number, number]; phase: number; reduced: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const ribbon = useMemo(() => new THREE.MeshStandardMaterial({ color, roughness: 0.6 }), [color]);
  useFrame((s) => {
    if (ref.current && !reduced) ref.current.rotation.y = Math.sin(s.clock.elapsedTime * 0.8 + phase) * 0.6;
  });
  return (
    <Float speed={reduced ? 0 : 1.3} floatIntensity={0.7} rotationIntensity={0.2}>
      <group ref={ref} position={position}>
        <mesh material={ribbon} position={[-0.09, 0.42, 0]} rotation-z={0.28}>
          <boxGeometry args={[0.12, 0.55, 0.02]} />
        </mesh>
        <mesh material={ribbon} position={[0.09, 0.42, 0]} rotation-z={-0.28}>
          <boxGeometry args={[0.12, 0.55, 0.02]} />
        </mesh>
        <mesh material={gold} rotation-x={Math.PI / 2}>
          <cylinderGeometry args={[0.3, 0.3, 0.06, 64]} />
        </mesh>
        <mesh rotation-x={Math.PI / 2} position={[0, 0, 0.032]}>
          <cylinderGeometry args={[0.2, 0.2, 0.01, 64]} />
          <meshPhysicalMaterial color="#c99a45" metalness={1} roughness={0.35} />
        </mesh>
      </group>
    </Float>
  );
}

function Spin({ children, reduced }: { children: React.ReactNode; reduced: boolean }) {
  const g = useRef<THREE.Group>(null);
  useFrame((s, dt) => {
    if (!g.current) return;
    if (!reduced) g.current.rotation.y += dt * 0.35;
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, -s.pointer.y * 0.12, 2, dt);
  });
  return <group ref={g}>{children}</group>;
}

/** A gold cup on a plinth with three medals for the three first places. */
export default function TrophyScene({ reduced }: { reduced: boolean }) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 1.4, 7.6], fov: 34 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
      <Studio />
      <Suspense fallback={null}>
        <group position={[0, -1.35, 0]}>
          <Spin reduced={reduced}>
            <RoundedBox args={[1.7, 0.42, 1.7]} radius={0.06} smoothness={3} material={plinth} position={[0, 0.21, 0]} />
            <RoundedBox args={[1.35, 0.22, 1.35]} radius={0.05} smoothness={3} material={plinth} position={[0, 0.53, 0]} />
            <group position={[0, 0.64, 0]} scale={0.95}>
              <Cup />
            </group>
          </Spin>
        </group>
        <Medal color={toy.pink} position={[-1.55, 1.0, 0.6]} phase={0} reduced={reduced} />
        <Medal color={toy.blue} position={[1.6, 0.6, 0.4]} phase={1.6} reduced={reduced} />
        <Medal color={toy.purple} position={[1.3, -0.7, 1.3]} phase={3.1} reduced={reduced} />
        <FastShadow position={[0, -1.35, 0]} opacity={0.3} scale={8} blur={2.2} far={3} />
      </Suspense>
    </Canvas>
  );
}
