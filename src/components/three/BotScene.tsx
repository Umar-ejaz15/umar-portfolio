"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { FastStudio, clay, toy } from "./parts";

export type BotMood = "idle" | "thinking" | "happy";

function BotModel({ mood, kick }: { mood: BotMood; kick: number }) {
  const root = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const eyes = useRef<THREE.Group>(null);
  const antennaOrb = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Mesh>(null);
  const lastKick = useRef(kick);
  const spinT = useRef(0);

  const m = useMemo(
    () => ({
      shell: clay("#f7f8fb"),
      blue: clay(toy.blue),
      yellow: clay(toy.yellow),
      purple: clay(toy.purple),
      pink: clay(toy.pink),
      visor: new THREE.MeshPhysicalMaterial({ color: "#0d111b", roughness: 0.12, metalness: 0.25, clearcoat: 1 }),
      eyeIdle: new THREE.MeshBasicMaterial({ color: "#38bdf8" }),
      eyeThink: new THREE.MeshBasicMaterial({ color: "#ffd60a" }),
      eyeHappy: new THREE.MeshBasicMaterial({ color: "#34d399" }),
    }),
    [],
  );

  useFrame((s, dt) => {
    if (!root.current || !head.current || !eyes.current || !antennaOrb.current || !ring.current) return;
    const t = s.clock.elapsedTime;

    if (kick !== lastKick.current) {
      lastKick.current = kick;
      spinT.current = 1;
    }
    spinT.current = THREE.MathUtils.damp(spinT.current, 0, 3.8, dt);

    // Cursor tracking + mood motion
    const targetYaw = mood === "thinking" ? Math.sin(t * 3.5) * 0.35 : s.pointer.x * 0.55;
    const targetPitch = mood === "thinking" ? -0.14 : -s.pointer.y * 0.28;
    head.current.rotation.y = THREE.MathUtils.damp(head.current.rotation.y, targetYaw, 5, dt);
    head.current.rotation.x = THREE.MathUtils.damp(head.current.rotation.x, targetPitch, 5, dt);

    // Celebratory hop / spin on click or happy reply
    const happyBob = mood === "happy" ? Math.abs(Math.sin(t * 7)) * 0.14 : 0;
    root.current.position.y = THREE.MathUtils.damp(root.current.position.y, happyBob, 8, dt);
    root.current.rotation.y += dt * (spinT.current * 10);
    if (spinT.current < 0.02) {
      root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y % (Math.PI * 2), 0, 5, dt);
    }

    // Blink naturally every ~3.8 seconds
    const blinking = mood !== "thinking" && (t % 3.8) < 0.11;
    const eyeScaleY = blinking ? 0.12 : mood === "happy" ? 0.65 : 1;
    eyes.current.scale.y = THREE.MathUtils.damp(eyes.current.scale.y, eyeScaleY, 22, dt);

    // Orbiting halo ring & glowing antenna speed up while thinking
    ring.current.rotation.z += dt * (mood === "thinking" ? 4.2 : 0.9);
    ring.current.rotation.x = 0.85 + Math.sin(t * 1.6) * 0.15;
    const orbPulse = mood === "thinking" ? 1.15 + Math.sin(t * 10) * 0.2 : 1;
    antennaOrb.current.scale.setScalar(orbPulse);
  });

  const eyeMat = mood === "thinking" ? m.eyeThink : mood === "happy" ? m.eyeHappy : m.eyeIdle;

  return (
    <group ref={root}>
      {/* Head assembly */}
      <group ref={head} position={[0, 0.22, 0]}>
        <RoundedBox args={[1.18, 0.9, 0.92]} radius={0.28} smoothness={4} material={m.shell} />
        {/* Glossy visor */}
        <RoundedBox args={[0.92, 0.56, 0.18]} radius={0.14} smoothness={3} material={m.visor} position={[0, 0.02, 0.42]} />

        {/* Expressive LED eyes */}
        <group ref={eyes} position={[0, 0.04, 0.52]}>
          <mesh material={eyeMat} position={[-0.21, 0, 0]}>
            <capsuleGeometry args={[0.065, 0.11, 8, 16]} />
          </mesh>
          <mesh material={eyeMat} position={[0.21, 0, 0]}>
            <capsuleGeometry args={[0.065, 0.11, 8, 16]} />
          </mesh>
        </group>

        {/* Side ear pods */}
        {[-1, 1].map((side) => (
          <mesh key={side} material={m.blue} position={[side * 0.64, 0.02, 0]} rotation-z={Math.PI / 2}>
            <cylinderGeometry args={[0.16, 0.16, 0.14, 24]} />
          </mesh>
        ))}

        {/* Antenna */}
        <mesh material={m.purple} position={[0, 0.56, 0]}>
          <cylinderGeometry args={[0.032, 0.032, 0.24, 14]} />
        </mesh>
        <mesh ref={antennaOrb} material={mood === "thinking" ? m.yellow : m.pink} position={[0, 0.72, 0]}>
          <sphereGeometry args={[0.12, 20, 20]} />
        </mesh>
      </group>

      {/* Compact rounded body */}
      <group position={[0, -0.48, 0]}>
        <RoundedBox args={[0.78, 0.54, 0.62]} radius={0.2} smoothness={4} material={m.shell} />
        <mesh material={m.blue} position={[0, 0.02, 0.32]}>
          <cylinderGeometry args={[0.13, 0.13, 0.05, 24]} />
        </mesh>
      </group>

      {/* Subtle orbiting AI halo ring */}
      <mesh ref={ring} material={mood === "thinking" ? m.yellow : m.blue} position={[0, -0.02, 0]}>
        <torusGeometry args={[0.92, 0.028, 12, 48]} />
      </mesh>
    </group>
  );
}

export default function BotScene({
  mood = "idle",
  kick = 0,
  onClick,
}: {
  mood?: BotMood;
  kick?: number;
  onClick?: () => void;
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.15, 3.25], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <FastStudio />
      <Suspense fallback={null}>
        <Float speed={mood === "thinking" ? 3.2 : 1.7} rotationIntensity={0.14} floatIntensity={0.3}>
          <group
            onClick={(e) => {
              if (!onClick) return;
              e.stopPropagation();
              onClick();
            }}
          >
            <BotModel mood={mood} kick={kick} />
          </group>
        </Float>
      </Suspense>
    </Canvas>
  );
}
