"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float } from "@react-three/drei";
import * as THREE from "three";
import { Laptop, Phone, Studio, useScreens } from "./parts";

function ScreenOf({ images, i, kind }: { images: string[]; i: number; kind: "laptop" | "phone" }) {
  const texs = useScreens(images);
  return kind === "laptop" ? <Laptop tex={texs[i]} /> : <Phone tex={texs[i]} />;
}

function Turntable({ children, reduced }: { children: React.ReactNode; reduced: boolean }) {
  const g = useRef<THREE.Group>(null);
  useFrame((state, dt) => {
    if (!g.current) return;
    const t = reduced ? 0 : state.clock.elapsedTime;
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, Math.sin(t * 0.25) * 0.45 + state.pointer.x * 0.2, 2, dt);
  });
  return <group ref={g}>{children}</group>;
}

/** Laptop and phone side by side, each cycling through different projects. */
export default function DevicesScene({ images, reduced }: { images: string[]; reduced: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setI((n) => (n + 1) % images.length), 3200);
    return () => clearInterval(id);
  }, [images.length, reduced]);
  const half = Math.ceil(images.length / 2);

  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 1.5, 9], fov: 32 }} gl={{ antialias: true, alpha: true }}>
      <Studio />
      <Suspense fallback={null}>
        <Turntable reduced={reduced}>
          <group position={[-0.45, -0.95, 0]} rotation-y={0.18}>
            <ScreenOf images={images} i={i % images.length} kind="laptop" />
          </group>
          <Float speed={reduced ? 0 : 1.4} rotationIntensity={0.25} floatIntensity={0.5}>
            <group position={[1.75, -0.1, 0.9]} rotation={[0.05, -0.35, 0.04]}>
              <ScreenOf images={images} i={(i + half) % images.length} kind="phone" />
            </group>
          </Float>
        </Turntable>
        <ContactShadows position={[0, -1.02, 0]} opacity={0.3} color="#1b2a55" scale={10} blur={2.6} far={3} />
      </Suspense>
    </Canvas>
  );
}
