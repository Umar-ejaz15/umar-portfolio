"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import { FastShadow, FitWidth, Laptop, Phone, Studio, useScreens } from "./parts";

function ScreenOf({ images, i, kind }: { images: string[]; i: number; kind: "laptop" | "phone" }) {
  const texs = useScreens(images);
  return kind === "laptop" ? <Laptop tex={texs[i]} /> : <Phone tex={texs[i]} />;
}

export type DevicePair = { desktop: string; mobile: string };

function Turntable({ children, reduced }: { children: React.ReactNode; reduced: boolean }) {
  const g = useRef<THREE.Group>(null);
  useFrame((state, dt) => {
    if (!g.current) return;
    const t = reduced ? 0 : state.clock.elapsedTime;
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, Math.sin(t * 0.25) * 0.22 + state.pointer.x * 0.15, 2, dt);
  });
  return <group ref={g}>{children}</group>;
}

/** Laptop and phone side by side, both showing the same project, cycling through projects. */
export default function DevicesScene({ pairs, reduced }: { pairs: DevicePair[]; reduced: boolean }) {
  const desk = pairs.map((p) => p.desktop);
  const mob = pairs.map((p) => p.mobile);
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setI((n) => (n + 1) % pairs.length), 3200);
    return () => clearInterval(id);
  }, [pairs.length, reduced]);

  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 1.4, 8.6], fov: 32 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
      <Studio />
      <FitWidth width={5.8} z={8.6} y={1.4} />
      <Suspense fallback={null}>
        <Turntable reduced={reduced}>
          <group position={[-0.55, -0.95, 0]} rotation-y={0.18}>
            <ScreenOf images={desk} i={i} kind="laptop" />
          </group>
          <Float speed={reduced ? 0 : 1.4} rotationIntensity={0.25} floatIntensity={0.5}>
            <group position={[1.6, -0.1, 0.9]} rotation={[0.05, -0.3, 0.04]}>
              <ScreenOf images={mob} i={i} kind="phone" />
            </group>
          </Float>
        </Turntable>
        <FastShadow position={[0, -1.02, 0]} opacity={0.3} scale={10} blur={2.4} far={3} />
      </Suspense>
    </Canvas>
  );
}
