"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { BrowserCard, FastShadow, FitWidth, Laptop, Mug, Studio, clay, toy, useScreens } from "./parts";

function Rig({ children }: { children: React.ReactNode }) {
  const g = useRef<THREE.Group>(null);
  useFrame((s, dt) => {
    if (!g.current) return;
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, -0.2 + s.pointer.x * 0.22, 2.5, dt);
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, 0.08 - s.pointer.y * 0.08, 2.5, dt);
  });
  return <group ref={g}>{children}</group>;
}

function CyclingLaptop({ images, reduced }: { images: string[]; reduced: boolean }) {
  const texs = useScreens(images);
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setI((n) => (n + 1) % texs.length), 3800);
    return () => clearInterval(id);
  }, [texs.length, reduced]);
  return <Laptop tex={texs[i]} />;
}

function Shapes({ reduced }: { reduced: boolean }) {
  const m = useMemo(() => ({ y: clay(toy.yellow), p: clay(toy.pink), u: clay(toy.purple), b: clay(toy.blue) }), []);
  const s = reduced ? 0 : 1;
  return (
    <>
      <Float speed={1.6 * s} rotationIntensity={1.2} floatIntensity={1.2}>
        <mesh material={m.y} position={[-1.95, 1.75, -0.4]} rotation={[0.4, 0, 0.9]}>
          <capsuleGeometry args={[0.16, 0.55, 8, 24]} />
        </mesh>
      </Float>
      <Float speed={1.3 * s} rotationIntensity={1.4} floatIntensity={1}>
        <mesh material={m.p} position={[1.55, 2.0, -0.6]} rotation={[0.6, 0.4, 0]}>
          <torusGeometry args={[0.26, 0.1, 24, 48]} />
        </mesh>
      </Float>
      <Float speed={1.8 * s} rotationIntensity={0.6} floatIntensity={1.4}>
        <mesh material={m.u} position={[1.95, 0.35, 0.4]}>
          <sphereGeometry args={[0.2, 32, 32]} />
        </mesh>
      </Float>
      <Float speed={1.2 * s} rotationIntensity={1.6} floatIntensity={1}>
        <mesh material={m.b} position={[-1.9, -0.3, 1.1]} rotation={[0.3, 0.5, 0.2]}>
          <octahedronGeometry args={[0.2]} />
        </mesh>
      </Float>
      <Float speed={1.5 * s} rotationIntensity={1} floatIntensity={0.8}>
        <RoundedBox args={[0.34, 0.34, 0.34]} radius={0.08} material={m.p} position={[0.2, 2.05, -1.2]} rotation={[0.5, 0.6, 0]} />
      </Float>
    </>
  );
}

/** Hero: a laptop cycling through live sites, a mug, a browser card and floating clay shapes. */
export default function HeroScene({ images, reduced }: { images: string[]; reduced: boolean }) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 1.5, 9], fov: 34 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
      <Studio />
      <FitWidth width={5.6} z={9} y={1.5} />
      <Suspense fallback={null}>
        <Rig>
          <group position={[0, -1.1, 0]}>
            <CyclingLaptop images={images} reduced={reduced} />
          </group>
          <group position={[1.75, -1.1, 1.0]} rotation-y={-0.5}>
            <Mug />
          </group>
          <Float speed={reduced ? 0 : 1.2} rotationIntensity={0.25} floatIntensity={0.6}>
            <group position={[-1.45, 1.05, 0.8]} rotation={[0.05, 0.45, -0.08]} scale={0.95}>
              <BrowserCard />
            </group>
          </Float>
          <Shapes reduced={reduced} />
        </Rig>
        <FastShadow position={[0, -1.12, 0]} opacity={0.32} scale={10} blur={2.2} far={3} />
      </Suspense>
    </Canvas>
  );
}
