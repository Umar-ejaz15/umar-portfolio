"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { FitWidth, Laptop, Studio, useScreens } from "./parts";

function One({ src }: { src: string }) {
  const [t] = useScreens([src]);
  return <Laptop tex={t} />;
}

function Rig({ children, reduced }: { children: React.ReactNode; reduced: boolean }) {
  const g = useRef<THREE.Group>(null);
  useFrame((s, dt) => {
    if (!g.current) return;
    const drift = reduced ? 0 : Math.sin(s.clock.elapsedTime * 0.3) * 0.08;
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, drift + s.pointer.x * 0.22, 2.5, dt);
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, 0.1 - s.pointer.y * 0.06, 2.5, dt);
  });
  return <group ref={g}>{children}</group>;
}

/** One laptop showing one project, for the project pages. */
export default function LaptopScene({ src, reduced }: { src: string; reduced: boolean }) {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 1.5, 6.6], fov: 32 }} gl={{ antialias: true, alpha: true }}>
      <Studio />
      <FitWidth width={4.2} z={6.6} y={1.5} />
      <Suspense fallback={null}>
        <Rig reduced={reduced}>
          <group position={[0.04, -0.9, 0]}>
            <One src={src} />
          </group>
        </Rig>
        <ContactShadows position={[0, -0.97, 0]} opacity={0.3} color="#1b2a55" scale={9} blur={2.5} far={3} />
      </Suspense>
    </Canvas>
  );
}
