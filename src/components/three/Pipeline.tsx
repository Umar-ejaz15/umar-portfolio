"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { Studio, clay, toy } from "./parts";
import { RocketModel } from "./Toys2";

const STOPS = [
  new THREE.Vector3(-3.3, 0, 0.4),
  new THREE.Vector3(-1.1, 0.5, -0.9),
  new THREE.Vector3(1.1, 0, 0.5),
  new THREE.Vector3(3.3, 0.5, -0.6),
];

function Island({ at, lit, color, children }: { at: THREE.Vector3; lit: () => boolean; color: string; children: React.ReactNode }) {
  const g = useRef<THREE.Group>(null);
  const top = useMemo(() => clay("#ffffff"), []);
  const side = useMemo(() => clay(color), [color]);
  useFrame((_, dt) => {
    if (!g.current) return;
    const on = lit();
    g.current.scale.setScalar(THREE.MathUtils.damp(g.current.scale.x, on ? 1.12 : 0.9, 5, dt));
    g.current.position.y = THREE.MathUtils.damp(g.current.position.y, at.y + (on ? 0.25 : 0), 4, dt);
  });
  return (
    <group ref={g} position={[at.x, at.y, at.z]}>
      <mesh material={side} position={[0, -0.32, 0]}>
        <cylinderGeometry args={[0.72, 0.5, 0.5, 6]} />
      </mesh>
      <mesh material={top} position={[0, -0.04, 0]}>
        <cylinderGeometry args={[0.74, 0.74, 0.08, 6]} />
      </mesh>
      <group position={[0, 0.02, 0]}>{children}</group>
    </group>
  );
}

function Magnifier() {
  const m = useMemo(() => ({ rim: clay(toy.blue), glass: new THREE.MeshPhysicalMaterial({ color: "#cfe3ff", transmission: 0.6, roughness: 0.05, thickness: 0.2, transparent: true, opacity: 0.7 }), handle: clay("#0e0f14") }), []);
  return (
    <Float speed={2} floatIntensity={0.4} rotationIntensity={0.5}>
      <group position={[0, 0.65, 0]} rotation={[0.2, 0.4, 0.5]}>
        <mesh material={m.rim}><torusGeometry args={[0.28, 0.06, 16, 40]} /></mesh>
        <mesh material={m.glass}><circleGeometry args={[0.27, 32]} /></mesh>
        <mesh material={m.handle} position={[0, -0.5, 0]}><capsuleGeometry args={[0.05, 0.36, 8, 12]} /></mesh>
      </group>
    </Float>
  );
}

function Pencil() {
  const m = useMemo(() => ({ body: clay(toy.yellow), wood: clay("#f4d6a8"), tip: clay("#0e0f14"), eraser: clay(toy.pink) }), []);
  return (
    <Float speed={2} floatIntensity={0.4} rotationIntensity={0.4}>
      <group position={[0, 0.65, 0]} rotation={[0.3, 0, -0.9]}>
        <mesh material={m.body}><cylinderGeometry args={[0.1, 0.1, 0.8, 6]} /></mesh>
        <mesh material={m.wood} position={[0, -0.5, 0]} rotation-x={Math.PI}><coneGeometry args={[0.1, 0.2, 6]} /></mesh>
        <mesh material={m.tip} position={[0, -0.585, 0]} rotation-x={Math.PI}><coneGeometry args={[0.035, 0.06, 6]} /></mesh>
        <mesh material={m.eraser} position={[0, 0.46, 0]}><cylinderGeometry args={[0.1, 0.1, 0.14, 16]} /></mesh>
      </group>
    </Float>
  );
}

function Brackets() {
  const m = useMemo(() => clay(toy.purple), []);
  const bar = (x: number, y: number, r: number) => <RoundedBox args={[0.1, 0.42, 0.12]} radius={0.04} material={m} position={[x, y, 0]} rotation-z={r} />;
  return (
    <Float speed={2} floatIntensity={0.4} rotationIntensity={0.3}>
      <group position={[0, 0.7, 0]}>
        {bar(-0.32, 0.13, -0.7)}
        {bar(-0.32, -0.13, 0.7)}
        {bar(0.32, 0.13, 0.7)}
        {bar(0.32, -0.13, -0.7)}
        <RoundedBox args={[0.09, 0.6, 0.12]} radius={0.04} material={m} rotation-z={-0.35} />
      </group>
    </Float>
  );
}

function Pad({ done }: { done: () => boolean }) {
  const ring = useRef<THREE.Mesh>(null);
  const m = useMemo(() => ({ pad: clay("#0e0f14"), ring: clay(toy.yellow) }), []);
  const confetti = useRef<THREE.Group>(null);
  const bits = useMemo(
    () => Array.from({ length: 26 }, () => ({ v: new THREE.Vector3((Math.random() - 0.5) * 2.4, 1.5 + Math.random() * 2, (Math.random() - 0.5) * 2.4), c: [toy.yellow, toy.pink, toy.blue, toy.purple][Math.floor(Math.random() * 4)] })),
    [],
  );
  const age = useRef(0);
  useFrame((s, dt) => {
    if (!ring.current || !confetti.current) return;
    ring.current.rotation.z += dt * 1.5;
    const d = done();
    age.current = d ? age.current + dt : 0;
    const a = age.current;
    confetti.current.visible = d;
    confetti.current.children.forEach((c, i) => {
      const b = bits[i];
      c.position.set(b.v.x * a, Math.max(-0.1, b.v.y * a - 2.2 * a * a), b.v.z * a);
      c.rotation.set(a * 5 + i, a * 3, 0);
    });
  });
  return (
    <group>
      <mesh material={m.pad} position={[0, 0.06, 0]}><cylinderGeometry args={[0.42, 0.42, 0.06, 32]} /></mesh>
      <mesh ref={ring} material={m.ring} position={[0, 0.1, 0]} rotation-x={-Math.PI / 2}><torusGeometry args={[0.32, 0.03, 8, 32]} /></mesh>
      <group ref={confetti} position={[0, 0.2, 0]}>
        {bits.map((b, i) => (
          <mesh key={i}>
            <boxGeometry args={[0.07, 0.03, 0.12]} />
            <meshStandardMaterial color={b.c} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Flight({ progress }: { progress: React.RefObject<number> }) {
  const rocket = useRef<THREE.Group>(null);
  const dots = useRef<THREE.InstancedMesh>(null);
  const curve = useMemo(() => {
    const pts = STOPS.flatMap((p, i) => {
      const lift = p.clone().add(new THREE.Vector3(0, 0.55, 0));
      if (i === STOPS.length - 1) return [lift];
      const n = STOPS[i + 1];
      const mid = p.clone().lerp(n, 0.5).add(new THREE.Vector3(0, 1.4, 0.4));
      return [lift, mid];
    });
    return new THREE.CatmullRomCurve3(pts);
  }, []);
  const N = 90;
  const tmp = useMemo(() => new THREE.Object3D(), []);
  const colA = useMemo(() => new THREE.Color(toy.blue), []);
  const colB = useMemo(() => new THREE.Color("#d5dae4"), []);
  const smooth = useRef(0);
  const up = useMemo(() => new THREE.Vector3(0, 1, 0), []);

  useFrame((s, dt) => {
    const p = THREE.MathUtils.clamp(progress.current ?? 0, 0, 1);
    smooth.current = THREE.MathUtils.damp(smooth.current, p, 6, dt);
    const t = smooth.current;
    if (rocket.current) {
      const pos = curve.getPointAt(Math.min(t, 0.999));
      const tan = curve.getTangentAt(Math.min(t, 0.999));
      rocket.current.position.copy(pos).add(new THREE.Vector3(0, 0.25, 0));
      // nose points along the path; lands upright at the end
      const q = new THREE.Quaternion().setFromUnitVectors(up, t > 0.97 ? up : tan.normalize());
      rocket.current.quaternion.slerp(q, 1 - Math.exp(-8 * dt));
    }
    if (dots.current) {
      for (let i = 0; i < N; i++) {
        const u = i / (N - 1);
        tmp.position.copy(curve.getPointAt(u));
        tmp.scale.setScalar(u <= t ? 1.2 : 0.8);
        tmp.updateMatrix();
        dots.current.setMatrixAt(i, tmp.matrix);
        dots.current.setColorAt(i, u <= t ? colA : colB);
      }
      dots.current.instanceMatrix.needsUpdate = true;
      if (dots.current.instanceColor) dots.current.instanceColor.needsUpdate = true;
    }
    // camera drifts with the rocket
    s.camera.position.x = THREE.MathUtils.damp(s.camera.position.x, THREE.MathUtils.lerp(-1.6, 1.6, t), 3, dt);
    s.camera.lookAt(s.camera.position.x * 0.6, 0.4, 0);
  });

  const reached = (i: number) => () => (progress.current ?? 0) >= i / (STOPS.length - 1) - 0.04;
  return (
    <>
      <instancedMesh ref={dots} args={[undefined, undefined, N]}>
        <sphereGeometry args={[0.035, 10, 10]} />
        <meshStandardMaterial />
      </instancedMesh>
      <Island at={STOPS[0]} lit={reached(0)} color={toy.blue}><Magnifier /></Island>
      <Island at={STOPS[1]} lit={reached(1)} color={toy.yellow}><Pencil /></Island>
      <Island at={STOPS[2]} lit={reached(2)} color={toy.purple}><Brackets /></Island>
      <Island at={STOPS[3]} lit={reached(3)} color={toy.pink}><Pad done={() => (progress.current ?? 0) > 0.97} /></Island>
      <group ref={rocket} scale={0.42}>
        <RocketModel idleSpin={false} />
      </group>
    </>
  );
}

/** Scroll-driven: the rocket flies the project route Understand → Design → Build → Ship. */
export default function Pipeline({ progress }: { progress: React.RefObject<number> }) {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [-1.6, 3.2, 7.4], fov: 40 }} gl={{ antialias: true, alpha: true }}>
      <Studio />
      <Suspense fallback={null}>
        <Flight progress={progress} />
        <ContactShadows position={[0, -0.6, 0]} opacity={0.25} scale={14} blur={2.6} far={3} color="#1b2a55" />
      </Suspense>
    </Canvas>
  );
}
