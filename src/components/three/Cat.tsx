"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { FastShadow, FitWidth, Studio, clay, toy } from "./parts";

/** A round orange office cat. Eyes follow the cursor, tail swishes, blinks; `pet` changes trigger a hop and a purr wiggle. */
export function CatModel({ pet = 0 }: { pet?: number }) {
  const root = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const tail = useRef<THREE.Group>(null);
  const eyes = useRef<THREE.Group>(null);
  const lids = useRef<THREE.Group>(null);
  const last = useRef(pet);
  const t0 = useRef(-10);
  const m = useMemo(
    () => ({
      fur: clay("#f29b38"),
      stripe: clay("#d9752a"),
      belly: clay("#fff3e3"),
      pink: clay("#ff9fbf"),
      eye: new THREE.MeshStandardMaterial({ color: "#c8f26b", roughness: 0.2 }),
      pupil: new THREE.MeshStandardMaterial({ color: "#0e0f14", roughness: 0.2 }),
      shine: new THREE.MeshBasicMaterial({ color: "#ffffff" }),
      dark: new THREE.MeshStandardMaterial({ color: "#3b2a20" }),
    }),
    [],
  );
  useFrame((s, dt) => {
    if (!root.current || !head.current || !tail.current || !eyes.current || !lids.current) return;
    const t = s.clock.elapsedTime;
    if (pet !== last.current) {
      last.current = pet;
      t0.current = t;
    }
    const k = t - t0.current;
    // hop + happy wiggle after a pet
    root.current.position.y = k < 0.5 ? Math.sin((k / 0.5) * Math.PI) * 0.35 : 0;
    root.current.rotation.z = k < 1.2 ? Math.sin(k * 18) * 0.06 * (1.2 - k) : 0;
    // head and eyes follow the cursor
    head.current.rotation.y = THREE.MathUtils.damp(head.current.rotation.y, s.pointer.x * 0.5, 4, dt);
    head.current.rotation.x = THREE.MathUtils.damp(head.current.rotation.x, -s.pointer.y * 0.25, 4, dt);
    eyes.current.position.x = THREE.MathUtils.damp(eyes.current.position.x, s.pointer.x * 0.025, 6, dt);
    eyes.current.position.y = THREE.MathUtils.damp(eyes.current.position.y, s.pointer.y * 0.02, 6, dt);
    // tail swish (faster when happy)
    const sp = k < 1.5 ? 7 : 2.2;
    tail.current.rotation.z = Math.sin(t * sp) * 0.35 - 0.2;
    tail.current.rotation.x = Math.cos(t * sp * 0.7) * 0.15;
    // blink every few seconds; eyes squeeze shut (happy) after a pet
    const blink = (t % 4.2) < 0.12 || (k > 0.1 && k < 1.1);
    lids.current.scale.y = THREE.MathUtils.damp(lids.current.scale.y, blink ? 1 : 0.02, 20, dt);
  });
  return (
    <group ref={root}>
      {/* body */}
      <mesh material={m.fur} position={[0, 0.55, 0]} scale={[1, 0.95, 0.85]}>
        <sphereGeometry args={[0.62, 40, 40]} />
      </mesh>
      <mesh material={m.belly} position={[0, 0.5, 0.36]} scale={[0.75, 0.8, 0.5]}>
        <sphereGeometry args={[0.5, 32, 32]} />
      </mesh>
      {/* paws */}
      {[-0.22, 0.22].map((x) => (
        <mesh key={x} material={m.belly} position={[x, 0.08, 0.38]} scale={[1, 0.7, 1.3]}>
          <sphereGeometry args={[0.13, 20, 20]} />
        </mesh>
      ))}
      {/* tail */}
      <group ref={tail} position={[-0.45, 0.25, -0.3]}>
        <mesh material={m.fur} position={[-0.25, 0.35, 0]} rotation-z={0.6}>
          <capsuleGeometry args={[0.08, 0.75, 8, 16]} />
        </mesh>
        <mesh material={m.stripe} position={[-0.5, 0.7, 0]}>
          <sphereGeometry args={[0.095, 16, 16]} />
        </mesh>
      </group>
      {/* head */}
      <group ref={head} position={[0, 1.3, 0.05]}>
        <mesh material={m.fur} scale={[1.1, 0.92, 0.95]}>
          <sphereGeometry args={[0.48, 40, 40]} />
        </mesh>
        {/* stripes */}
        {[-0.12, 0, 0.12].map((x) => (
          <mesh key={x} material={m.stripe} position={[x, 0.38, 0.12]} rotation-x={-0.4} scale={[0.5, 1, 0.4]}>
            <capsuleGeometry args={[0.035, 0.14, 4, 8]} />
          </mesh>
        ))}
        {/* ears */}
        {[-1, 1].map((sd) => (
          <group key={sd} position={[sd * 0.3, 0.38, 0]} rotation-z={-sd * 0.35}>
            <mesh material={m.fur}>
              <coneGeometry args={[0.16, 0.3, 24]} />
            </mesh>
            <mesh material={m.pink} position={[0, -0.02, 0.06]} scale={[0.6, 0.7, 0.4]}>
              <coneGeometry args={[0.16, 0.3, 24]} />
            </mesh>
          </group>
        ))}
        {/* muzzle */}
        <mesh material={m.belly} position={[0, -0.12, 0.38]} scale={[1.2, 0.8, 0.7]}>
          <sphereGeometry args={[0.16, 24, 24]} />
        </mesh>
        <mesh material={m.pink} position={[0, -0.05, 0.5]} rotation-x={Math.PI}>
          <coneGeometry args={[0.045, 0.05, 3]} />
        </mesh>
        {/* whiskers */}
        {[-1, 1].flatMap((sd) =>
          [0.02, -0.04].map((y) => (
            <mesh key={`${sd}${y}`} material={m.dark} position={[sd * 0.32, -0.1 + y, 0.4]} rotation={[0, 0, sd * (y > 0 ? -0.1 : 0.1)]}>
              <boxGeometry args={[0.28, 0.008, 0.008]} />
            </mesh>
          )),
        )}
        {/* eyes */}
        <group position={[0, 0.06, 0.4]}>
          {[-1, 1].map((sd) => (
            <mesh key={sd} material={m.eye} position={[sd * 0.17, 0, 0]} scale={[1, 1.15, 0.5]}>
              <sphereGeometry args={[0.085, 24, 24]} />
            </mesh>
          ))}
          <group ref={eyes}>
            {[-1, 1].map((sd) => (
              <group key={sd} position={[sd * 0.17, 0, 0.04]}>
                <mesh material={m.pupil} scale={[0.45, 1.1, 0.4]}>
                  <sphereGeometry args={[0.07, 16, 16]} />
                </mesh>
                <mesh material={m.shine} position={[0.02, 0.035, 0.03]}>
                  <sphereGeometry args={[0.014, 8, 8]} />
                </mesh>
              </group>
            ))}
          </group>
          {/* eyelids for blinking */}
          <group ref={lids} position={[0, 0.06, 0.05]} scale={[1, 0.02, 1]}>
            {[-1, 1].map((sd) => (
              <mesh key={sd} material={m.fur} position={[sd * 0.17, -0.06, 0]} scale={[1.05, 1.3, 0.5]}>
                <sphereGeometry args={[0.09, 20, 20]} />
              </mesh>
            ))}
          </group>
        </group>
      </group>
    </group>
  );
}

/** The cat sitting on a little laptop, as a stage. */
export default function CatScene({ pet, onPet }: { pet: number; onPet: () => void }) {
  const laptop = useMemo(() => ({ base: clay("#cfd4de"), screen: clay("#1d2a4d"), key: clay("#2b303b") }), []);
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 1.4, 4.6], fov: 34 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
      <Studio />
      <FitWidth width={2.8} z={4.6} y={1.4} lookY={0.7} />
      <Suspense fallback={null}>
        <Float speed={0.8} floatIntensity={0.15} rotationIntensity={0.05}>
          <group position={[0, -0.2, 0]}>
            {/* the laptop the cat is sitting on, of course */}
            <RoundedBox args={[1.9, 0.08, 1.3]} radius={0.03} material={laptop.base} position={[0, 0, 0]} />
            <RoundedBox args={[1.9, 1.2, 0.06]} radius={0.03} material={laptop.screen} position={[0, 0.6, -0.65]} rotation-x={-0.18} />
            <mesh position={[0.55, 0.62, -0.6]} rotation-x={-0.18}>
              <planeGeometry args={[0.5, 0.06]} />
              <meshBasicMaterial color={toy.yellow} />
            </mesh>
            <group
              position={[0, 0.04, 0.05]}
              scale={0.85}
              onClick={(e) => {
                e.stopPropagation();
                onPet();
              }}
              onPointerOver={() => (document.body.style.cursor = "pointer")}
              onPointerOut={() => (document.body.style.cursor = "")}
            >
              <CatModel pet={pet} />
            </group>
          </group>
        </Float>
        <FastShadow position={[0, -0.25, 0]} opacity={0.3} scale={5} blur={2.1} far={2} />
      </Suspense>
    </Canvas>
  );
}
