"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { BrowserCard, FastShadow, FitWidth, Laptop, Phone, Studio, clay, toy, useScreens } from "./parts";
import { CoffeeModel, FloppyModel, RocketModel } from "./Toys2";
import { Cup, Medal } from "./TrophyScene";
import { DuckModel } from "./Toys";

/** Grows to full size when `on`, shrinks away when not, with a little spin. */
function Stage({ on, children, reduced }: { on: boolean; children: React.ReactNode; reduced: boolean }) {
  const g = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (!g.current) return;
    const target = on ? 1 : 0.001;
    const s = reduced ? target : THREE.MathUtils.damp(g.current.scale.x, target, on ? 5 : 9, dt);
    g.current.scale.setScalar(s);
    g.current.visible = s > 0.01;
    g.current.rotation.y = reduced ? 0 : THREE.MathUtils.damp(g.current.rotation.y, on ? 0 : -0.8, 4, dt);
  });
  return (
    <group ref={g} scale={0.001}>
      {children}
    </group>
  );
}

function BarChart({ on }: { on: boolean }) {
  const bars = useRef<(THREE.Mesh | null)[]>([]);
  const heights = [0.6, 1.0, 0.8, 1.5, 1.9];
  const cols = [toy.purple, toy.pink, toy.yellow, toy.blue, toy.blue];
  const mats = useMemo(() => cols.map((c) => clay(c)), []); // eslint-disable-line react-hooks/exhaustive-deps
  const base = useMemo(() => clay("#f7f8fb"), []);
  useFrame((_, dt) => {
    bars.current.forEach((b, i) => {
      if (!b) return;
      const h = on ? heights[i] : 0.05;
      b.scale.y = THREE.MathUtils.damp(b.scale.y, h, 3 + i * 0.6, dt);
      b.position.y = b.scale.y / 2 + 0.08;
    });
  });
  return (
    <group>
      <RoundedBox args={[2.6, 0.16, 1]} radius={0.06} material={base} />
      {heights.map((_, i) => (
        <mesh key={i} ref={(m) => { bars.current[i] = m; }} material={mats[i]} position={[-1 + i * 0.5, 0.5, 0]}>
          <boxGeometry args={[0.34, 1, 0.34]} />
        </mesh>
      ))}
    </group>
  );
}

function GradCap() {
  const m = useMemo(() => ({ dark: clay("#1d2a4d"), gold: clay(toy.yellow) }), []);
  return (
    <group>
      <mesh material={m.dark} position={[0, 0, 0]}>
        <cylinderGeometry args={[0.42, 0.46, 0.36, 32]} />
      </mesh>
      <RoundedBox args={[1.3, 0.07, 1.3]} radius={0.02} material={m.dark} position={[0, 0.2, 0]} rotation-y={Math.PI / 4} />
      <mesh material={m.gold} position={[0, 0.26, 0]}>
        <sphereGeometry args={[0.07, 16, 16]} />
      </mesh>
      <mesh material={m.gold} position={[0.42, 0.05, 0]} rotation-z={0.15}>
        <cylinderGeometry args={[0.02, 0.02, 0.45, 8]} />
      </mesh>
      <mesh material={m.gold} position={[0.45, -0.2, 0]}>
        <coneGeometry args={[0.07, 0.18, 12]} />
      </mesh>
    </group>
  );
}

function Shapes() {
  const m = useMemo(() => ({ y: clay(toy.yellow), p: clay(toy.pink), u: clay(toy.purple) }), []);
  return (
    <>
      <Float speed={1.6} rotationIntensity={1.2} floatIntensity={1.2}>
        <mesh material={m.p} position={[-1.6, 1.1, -0.4]}>
          <torusGeometry args={[0.24, 0.09, 20, 40]} />
        </mesh>
      </Float>
      <Float speed={1.9} floatIntensity={1.4}>
        <mesh material={m.u} position={[1.7, 1.5, -0.6]}>
          <sphereGeometry args={[0.18, 24, 24]} />
        </mesh>
      </Float>
      <Float speed={1.3} rotationIntensity={1.5} floatIntensity={1}>
        <mesh material={m.y} position={[1.5, -0.4, 0.6]} rotation-z={0.8}>
          <capsuleGeometry args={[0.12, 0.4, 8, 16]} />
        </mesh>
      </Float>
    </>
  );
}

function Look({ children }: { children: React.ReactNode }) {
  const g = useRef<THREE.Group>(null);
  useFrame((s, dt) => {
    if (!g.current) return;
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, s.pointer.x * 0.3, 2.5, dt);
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, -s.pointer.y * 0.1, 2.5, dt);
  });
  return <group ref={g}>{children}</group>;
}

/** Five 3D scenes for the five chapters of the home page story. */
export function JourneyScene({ active, reduced, screen, photo }: { active: number; reduced: boolean; screen: string; photo: string }) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 1.1, 8.4], fov: 34 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
      <Studio />
      <FitWidth width={4.9} z={8.4} y={1.1} />
      <Suspense fallback={null}>
        <Look>
          {/* 2023: data science */}
          <Stage on={active === 0} reduced={reduced}>
            <group position={[-0.2, -1.1, 0]}>
              <BarChart on={active === 0} />
            </group>
            <Float speed={reduced ? 0 : 1.6} floatIntensity={0.8} rotationIntensity={0.4}>
              <group position={[1.2, 1.1, 0.4]} rotation={[0.3, -0.4, 0.15]}>
                <GradCap />
              </group>
            </Float>
          </Stage>
          {/* 2024: hello world + first client */}
          <Stage on={active === 1} reduced={reduced}>
            <Float speed={reduced ? 0 : 1.4} floatIntensity={0.6} rotationIntensity={0.3}>
              <group position={[-0.7, 0.3, 0]} rotation={[0.1, 0.35, -0.08]} scale={1.05}>
                <FloppyModel label="hello.py" />
              </group>
            </Float>
            <group position={[1.05, -1.1, 0.6]} scale={0.95}>
              <CoffeeModel />
            </group>
          </Stage>
          {/* 2025: real teams, a real platform */}
          <Stage on={active === 2} reduced={reduced}>
            <Platform screen={screen} />
          </Stage>
          {/* 2025-26: three first places, with the real photo */}
          <Stage on={active === 3} reduced={reduced}>
            <Winners photo={photo} reduced={reduced} />
          </Stage>
          {/* Next: launch */}
          <Stage on={active === 4} reduced={reduced}>
            <group position={[0, -0.15, 0]} scale={1.15}>
              <RocketModel />
            </group>
            <Shapes />
          </Stage>
        </Look>
        <FastShadow position={[0, -1.3, 0]} opacity={0.3} scale={8} blur={2.2} far={3} />
      </Suspense>
    </Canvas>
  );
}

/** A framed photo standing on the desk, with the trophy and medals around it. */
function Winners({ photo, reduced }: { photo: string; reduced: boolean }) {
  const [tex] = useScreens([photo]);
  const img = tex.image as { width: number; height: number } | undefined;
  const aspect = img ? img.width / img.height : 4 / 3;
  const w = 3.1;
  const h = w / aspect;
  const frame = useMemo(() => clay("#ffffff"), []);
  const stand = useMemo(() => clay("#1d2a4d"), []);
  return (
    <>
      <Float speed={reduced ? 0 : 1.2} rotationIntensity={0.12} floatIntensity={0.35}>
        <group position={[-0.1, 0.25, 0]} rotation={[0, 0.18, -0.02]}>
          <RoundedBox args={[w + 0.22, h + 0.22, 0.1]} radius={0.05} smoothness={4} material={frame} />
          <mesh position={[0, 0, 0.052]}>
            <planeGeometry args={[w, h]} />
            <meshBasicMaterial map={tex} toneMapped={false} />
          </mesh>
          <mesh position={[0, -h / 2 - 0.45, -0.25]} rotation-x={0.35} material={stand}>
            <boxGeometry args={[0.12, 0.8, 0.06]} />
          </mesh>
        </group>
      </Float>
      <group position={[1.75, -1.4, 1]} scale={0.4}>
        <Cup />
      </group>
      <Medal color={toy.pink} position={[-1.85, -1.05, 1]} phase={0} reduced={reduced} />
      <Medal color={toy.blue} position={[1.55, 1.35, 0.3]} phase={1.6} reduced={reduced} />
      <Medal color={toy.purple} position={[-1.7, 1.35, 0.2]} phase={3.1} reduced={reduced} />
    </>
  );
}

function Platform({ screen }: { screen: string }) {
  const [t] = useScreens([screen]);
  return (
    <>
      <group position={[-0.35, -1.1, 0]} rotation-y={0.25} scale={0.9}>
        <Laptop tex={t} />
      </group>
      <group position={[1.55, -1.15, 1.1]} rotation-y={-0.9} scale={0.42}>
        <DuckModel squeak={0} />
      </group>
    </>
  );
}

/** Project walk-through: the live site's screenshots on a laptop, then a phone for the mobile step. */
export function WalkScene({ images, active, phoneAt, reduced }: { images: string[]; active: number; phoneAt: number; reduced: boolean }) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 1.4, 7.8], fov: 32 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
      <Studio />
      <FitWidth width={4.1} z={7.8} y={1.4} />
      <Suspense fallback={null}>
        <Look>
          <Devices images={images} active={active} phoneAt={phoneAt} reduced={reduced} />
        </Look>
        <FastShadow position={[0, -0.94, 0]} opacity={0.3} scale={9} blur={2.2} far={3} />
      </Suspense>
    </Canvas>
  );
}

function Devices({ images, active, phoneAt, reduced }: { images: string[]; active: number; phoneAt: number; reduced: boolean }) {
  const texs = useScreens(images);
  const isPhone = phoneAt >= 0 && active === phoneAt;
  const laptopTex = texs[Math.min(isPhone ? 0 : active, phoneAt >= 0 ? phoneAt - 1 : texs.length - 1)];
  return (
    <>
      <Stage on={!isPhone} reduced={reduced}>
        <group position={[0.05, -0.87, 0]} rotation-y={-0.08}>
          <Laptop tex={laptopTex} />
        </group>
      </Stage>
      {phoneAt >= 0 && (
        <Stage on={isPhone} reduced={reduced}>
          <Float speed={reduced ? 0 : 1.4} floatIntensity={0.5} rotationIntensity={0.2}>
            <group position={[0, 0, 0.5]} scale={1.25} rotation={[0.04, -0.15, 0.02]}>
              <Phone tex={texs[phoneAt]} />
            </group>
          </Float>
        </Stage>
      )}
    </>
  );
}

/* ---------------- Services: one 3D scene per service ---------------- */

function ShoppingBag() {
  const m = useMemo(() => ({ bag: clay(toy.pink), handle: clay("#0e0f14"), tag: clay(toy.yellow), box: clay(toy.blue) }), []);
  return (
    <group>
      <RoundedBox args={[1.5, 1.7, 0.8]} radius={0.08} smoothness={4} material={m.bag} position={[0, 0.85, 0]} />
      {[-0.35, 0.35].map((x) => (
        <mesh key={x} material={m.handle} position={[x, 1.75, 0]} rotation-z={0}>
          <torusGeometry args={[0.2, 0.035, 12, 32, Math.PI]} />
        </mesh>
      ))}
      <RoundedBox args={[0.45, 0.28, 0.04]} radius={0.04} material={m.tag} position={[0.35, 1.25, 0.42]} rotation-z={-0.15} />
      <Float speed={1.8} floatIntensity={0.6} rotationIntensity={0.6}>
        <RoundedBox args={[0.6, 0.6, 0.6]} radius={0.07} material={m.box} position={[-1.3, 0.4, 0.6]} rotation={[0.3, 0.5, 0]} />
      </Float>
    </group>
  );
}

function Gauge({ on }: { on: boolean }) {
  const needle = useRef<THREE.Group>(null);
  const m = useMemo(() => ({ face: clay("#ffffff"), red: clay("#ff3b5c"), yellow: clay(toy.yellow), green: clay("#28c26a"), dark: clay("#0e0f14") }), []);
  useFrame((_, dt) => {
    if (!needle.current) return;
    // sweeps from slow (left) to fast (right) when the stage is shown
    needle.current.rotation.z = THREE.MathUtils.damp(needle.current.rotation.z, on ? -1.1 : 1.3, 2.2, dt);
  });
  return (
    <group>
      <mesh material={m.face} rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[1.3, 1.3, 0.12, 64, 1, false, 0, Math.PI]} />
      </mesh>
      {[m.red, m.yellow, m.green].map((mat, i) => (
        <mesh key={i} material={mat} position={[0, 0, 0.08]} rotation-z={Math.PI - (i + 1) * (Math.PI / 3)}>
          <torusGeometry args={[1.05, 0.1, 12, 40, Math.PI / 3]} />
        </mesh>
      ))}
      <group ref={needle} position={[0, 0, 0.14]}>
        <mesh material={m.dark} position={[0, 0.45, 0]}>
          <boxGeometry args={[0.07, 0.9, 0.05]} />
        </mesh>
      </group>
      <mesh material={m.dark} position={[0, 0, 0.15]}>
        <cylinderGeometry args={[0.1, 0.1, 0.06, 24]} />
      </mesh>
    </group>
  );
}

function SaasStack() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <Float key={i} speed={1.2 + i * 0.3} floatIntensity={0.5} rotationIntensity={0.15}>
          <group position={[-0.7 + i * 0.7, 0.9 - i * 0.55, -i * 0.5]} rotation={[0.05, 0.35 - i * 0.15, 0]} scale={1.15}>
            <BrowserCard />
          </group>
        </Float>
      ))}
    </>
  );
}

export function ServicesScene({ active, reduced }: { active: number; reduced: boolean }) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 1.1, 8.4], fov: 34 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
      <Studio />
      <FitWidth width={4.9} z={8.4} y={1.1} />
      <Suspense fallback={null}>
        <Look>
          <Stage on={active === 0} reduced={reduced}>
            <Platform screen="/projects/techeon/cover.jpg" />
          </Stage>
          <Stage on={active === 1} reduced={reduced}>
            <SaasStack />
          </Stage>
          <Stage on={active === 2} reduced={reduced}>
            <group position={[0.2, -1.25, 0]}>
              <ShoppingBag />
            </group>
          </Stage>
          <Stage on={active === 3} reduced={reduced}>
            <group position={[0, -1.1, 0]}>
              <BarChart on={active === 3} />
            </group>
          </Stage>
          <Stage on={active === 4} reduced={reduced}>
            <group position={[0, -0.6, 0]} scale={1.2}>
              <Gauge on={active === 4} />
            </group>
          </Stage>
        </Look>
        <FastShadow position={[0, -1.3, 0]} opacity={0.3} scale={8} blur={2.2} far={3} />
      </Suspense>
    </Canvas>
  );
}
