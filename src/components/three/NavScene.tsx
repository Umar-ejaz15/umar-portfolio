"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { BrowserCard, FastShadow, FastStudio, clay, toy } from "./parts";
import { CoffeeModel, CoinModel, FloppyModel, PaperModel, PlaneModel, RocketModel } from "./Toys2";

export type NavSceneKey =
  | "home"
  | "work"
  | "services"
  | "tools"
  | "pricing"
  | "wins"
  | "about"
  | "archive"
  | "contact"
  | "resume";

function ServicesOrbModel({ kick }: { kick: number }) {
  const g = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const lastKick = useRef(kick);
  const boost = useRef(0);
  const m = useMemo(
    () => ({
      blue: clay(toy.blue),
      pink: clay(toy.pink),
      purple: clay(toy.purple),
      yellow: clay(toy.yellow),
      white: clay(toy.white),
    }),
    [],
  );

  useFrame((s, dt) => {
    if (!g.current || !ring.current) return;
    if (kick !== lastKick.current) {
      lastKick.current = kick;
      boost.current = 1;
    }
    boost.current = THREE.MathUtils.damp(boost.current, 0, 4, dt);
    g.current.rotation.y += dt * (0.65 + boost.current * 8);
    ring.current.rotation.x += dt * 0.9;
    ring.current.rotation.z += dt * 0.5;
  });

  return (
    <group ref={g}>
      <RoundedBox args={[1.25, 0.88, 0.16]} radius={0.08} material={m.white} position={[0, 0.05, 0]} />
      <RoundedBox args={[0.45, 0.45, 0.2]} radius={0.08} material={m.blue} position={[-0.32, 0.1, 0.12]} />
      <RoundedBox args={[0.42, 0.18, 0.18]} radius={0.05} material={m.yellow} position={[0.28, 0.22, 0.12]} />
      <RoundedBox args={[0.42, 0.18, 0.18]} radius={0.05} material={m.pink} position={[0.28, -0.05, 0.12]} />
      <mesh ref={ring} material={m.purple} position={[0, 0.05, 0]}>
        <torusGeometry args={[0.96, 0.045, 16, 64]} />
      </mesh>
    </group>
  );
}

function MiniTrophyModel({ kick }: { kick: number }) {
  const g = useRef<THREE.Group>(null);
  const lastKick = useRef(kick);
  const boost = useRef(0);
  const m = useMemo(
    () => ({
      gold: clay(toy.yellow),
      base: clay("#161b26"),
      blue: clay(toy.blue),
    }),
    [],
  );
  const cup = useMemo(() => {
    const pts = [
      [0, 0],
      [0.14, 0],
      [0.16, 0.28],
      [0.48, 0.58],
      [0.54, 1.05],
      [0.44, 1.05],
      [0.36, 0.62],
      [0, 0.45],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(pts, 48);
  }, []);

  useFrame((_, dt) => {
    if (!g.current) return;
    if (kick !== lastKick.current) {
      lastKick.current = kick;
      boost.current = 1;
    }
    boost.current = THREE.MathUtils.damp(boost.current, 0, 4, dt);
    g.current.rotation.y += dt * (0.7 + boost.current * 9);
  });

  return (
    <group ref={g} position={[0, -0.58, 0]}>
      <RoundedBox args={[0.72, 0.24, 0.72]} radius={0.05} material={m.base} position={[0, 0.12, 0]} />
      <mesh material={m.blue} position={[0, 0.26, 0]}>
        <cylinderGeometry args={[0.28, 0.3, 0.08, 32]} />
      </mesh>
      <mesh geometry={cup} material={m.gold} position={[0, 0.3, 0]} />
      {[-1, 1].map((side) => (
        <mesh key={side} material={m.gold} position={[side * 0.5, 0.98, 0]}>
          <torusGeometry args={[0.2, 0.05, 16, 36]} />
        </mesh>
      ))}
    </group>
  );
}

function HomeBrowserModel({ kick }: { kick: number }) {
  const g = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const lastKick = useRef(kick);
  const boost = useRef(0);
  const pink = useMemo(() => clay(toy.pink), []);

  useFrame((s, dt) => {
    if (!g.current || !ring.current) return;
    if (kick !== lastKick.current) {
      lastKick.current = kick;
      boost.current = 1;
    }
    boost.current = THREE.MathUtils.damp(boost.current, 0, 4, dt);
    g.current.rotation.y = THREE.MathUtils.damp(
      g.current.rotation.y,
      Math.sin(s.clock.elapsedTime * 0.9) * 0.32 + s.pointer.x * 0.45 + boost.current * 1.4,
      4,
      dt,
    );
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, -s.pointer.y * 0.2, 4, dt);
    ring.current.rotation.z += dt * 0.8;
  });

  return (
    <group ref={g} scale={1.08}>
      <BrowserCard />
      <mesh ref={ring} material={pink} position={[0.78, 0.52, -0.18]} rotation={[0.6, 0.3, 0]}>
        <torusGeometry args={[0.24, 0.06, 16, 36]} />
      </mesh>
    </group>
  );
}

function ToolsPlaygroundModel({ kick }: { kick: number }) {
  const g = useRef<THREE.Group>(null);
  const orbit = useRef<THREE.Group>(null);
  const lastKick = useRef(kick);
  const boost = useRef(0);
  const m = useMemo(
    () => ({
      ink: clay("#161b26"),
      blue: clay(toy.blue),
      yellow: clay(toy.yellow),
      pink: clay(toy.pink),
      white: clay(toy.white),
    }),
    [],
  );

  useFrame((s, dt) => {
    if (!g.current || !orbit.current) return;
    if (kick !== lastKick.current) {
      lastKick.current = kick;
      boost.current = 1;
    }
    boost.current = THREE.MathUtils.damp(boost.current, 0, 4, dt);
    g.current.rotation.y += dt * (0.65 + boost.current * 8.5);
    g.current.rotation.x = Math.sin(s.clock.elapsedTime * 1.1) * 0.16;
    orbit.current.rotation.z -= dt * (0.9 + boost.current * 4);
  });

  return (
    <group ref={g}>
      <RoundedBox args={[0.92, 0.92, 0.92]} radius={0.18} material={m.ink} />
      <RoundedBox args={[0.42, 0.16, 0.22]} radius={0.05} material={m.blue} position={[0.1, 0, 0.44]} />
      <RoundedBox args={[0.46, 0.16, 0.22]} radius={0.05} material={m.white} position={[0.1, 0.24, 0.44]} />
      <RoundedBox args={[0.46, 0.16, 0.22]} radius={0.05} material={m.white} position={[0.1, -0.24, 0.44]} />
      <mesh material={m.yellow} position={[0.46, 0.48, 0.44]}>
        <sphereGeometry args={[0.14, 24, 24]} />
      </mesh>
      <group ref={orbit} rotation={[0.55, 0.25, 0]}>
        <mesh material={m.blue}>
          <torusGeometry args={[0.88, 0.05, 16, 64]} />
        </mesh>
        <mesh material={m.pink} position={[0.88, 0, 0]}>
          <octahedronGeometry args={[0.15, 0]} />
        </mesh>
      </group>
    </group>
  );
}

function ActiveModel({ active, kick }: { active: NavSceneKey; kick: number }) {
  const wrap = useRef<THREE.Group>(null);
  const prev = useRef(active);
  const pop = useRef(0.75);

  useFrame((_, dt) => {
    if (!wrap.current) return;
    if (prev.current !== active) {
      prev.current = active;
      pop.current = 0.72;
    }
    pop.current = THREE.MathUtils.damp(pop.current, 1, 9, dt);
    wrap.current.scale.setScalar(pop.current);
  });

  let node: React.ReactNode;
  let y = 0;
  let scale = 1.05;

  switch (active) {
    case "work":
      node = <RocketModel kick={kick} />;
      y = 0.25;
      scale = 1.08;
      break;
    case "services":
      node = <ServicesOrbModel kick={kick} />;
      scale = 1.12;
      break;
    case "tools":
      node = <ToolsPlaygroundModel kick={kick} />;
      scale = 1.08;
      break;
    case "pricing":
      node = <CoinModel kick={kick} />;
      y = -0.05;
      scale = 1.18;
      break;
    case "wins":
      node = <MiniTrophyModel kick={kick} />;
      scale = 1.18;
      break;
    case "about":
      node = <CoffeeModel kick={kick} />;
      y = -0.82;
      scale = 1.12;
      break;
    case "archive":
      node = <FloppyModel kick={kick} label="archive/" />;
      scale = 0.98;
      break;
    case "contact":
      node = (
        <group rotation={[0.55, 0, -0.15]}>
          <PlaneModel kick={kick} />
        </group>
      );
      scale = 1.32;
      break;
    case "resume":
      node = <PaperModel kick={kick} />;
      scale = 0.96;
      break;
    default:
      node = <HomeBrowserModel kick={kick} />;
      scale = 1.05;
      break;
  }

  return (
    <group ref={wrap}>
      <group position={[0, y, 0]} scale={scale}>
        {node}
      </group>
    </group>
  );
}

export default function NavScene({
  active,
  kick,
  onClick,
}: {
  active: NavSceneKey;
  kick: number;
  onClick: () => void;
}) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.55, 4.35], fov: 35 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
      <FastStudio />
      <Suspense fallback={null}>
        <Float speed={1.5} rotationIntensity={0.18} floatIntensity={0.42}>
          <group
            onClick={(e) => {
              e.stopPropagation();
              onClick();
            }}
            onPointerOver={() => (document.body.style.cursor = "pointer")}
            onPointerOut={() => (document.body.style.cursor = "")}
          >
            <ActiveModel active={active} kick={kick} />
          </group>
        </Float>
        <FastShadow position={[0, -1.25, 0]} opacity={0.28} scale={5.2} blur={2.2} far={3} />
      </Suspense>
    </Canvas>
  );
}
