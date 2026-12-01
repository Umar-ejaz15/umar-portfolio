"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { FastShadow, FastStudio, Studio, clay, toy } from "./parts";

/* Shared: a click starts a short animation clock. */
function useKick(kick: number) {
  const t0 = useRef(-100);
  const last = useRef(kick);
  return (now: number) => {
    if (kick !== last.current) {
      last.current = kick;
      t0.current = now;
    }
    return now - t0.current;
  };
}

/* ---------------- Rocket: ship it ---------------- */

export function RocketModel({ kick = 0, idleSpin = true }: { kick?: number; idleSpin?: boolean }) {
  const g = useRef<THREE.Group>(null);
  const flame = useRef<THREE.Mesh>(null);
  const since = useKick(kick);
  const m = useMemo(
    () => ({ body: clay("#f7f8fb"), nose: clay(toy.pink), fin: clay(toy.blue), win: clay(toy.purple), rim: clay("#cfd4de"), fire: new THREE.MeshBasicMaterial({ color: toy.yellow }), fire2: new THREE.MeshBasicMaterial({ color: "#ff8a1f" }) }),
    [],
  );
  const body = useMemo(() => {
    const pts = [[0, -0.75], [0.3, -0.7], [0.38, -0.3], [0.4, 0.2], [0.36, 0.55], [0.0, 0.62]].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(pts, 48);
  }, []);
  useFrame((s, dt) => {
    if (!g.current || !flame.current) return;
    const t = since(s.clock.elapsedTime);
    // launch: up and away, then drop back in from below
    if (t < 1.6) {
      const k = t / 1.6;
      g.current.position.y = k < 0.75 ? Math.pow(k / 0.75, 2.2) * 6 : -4 + ((k - 0.75) / 0.25) * 4;
      g.current.rotation.y += dt * 9;
    } else {
      g.current.position.y = THREE.MathUtils.damp(g.current.position.y, 0, 6, dt);
      if (idleSpin) g.current.rotation.y += dt * 0.6;
    }
    const f = t < 1.2 ? 1.9 : 1;
    flame.current.scale.set(1, f * (0.85 + Math.sin(s.clock.elapsedTime * 40) * 0.15), 1);
  });
  return (
    <group ref={g}>
      <mesh geometry={body} material={m.body} />
      <mesh material={m.nose} position={[0, 0.82, 0]}>
        <coneGeometry args={[0.36, 0.5, 48]} />
      </mesh>
      <mesh material={m.rim} position={[0, 0.2, 0.36]} rotation-x={Math.PI / 2}>
        <torusGeometry args={[0.13, 0.035, 16, 32]} />
      </mesh>
      <mesh material={m.win} position={[0, 0.2, 0.35]} rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[0.12, 0.12, 0.04, 32]} />
      </mesh>
      {[0, 1, 2].map((i) => (
        <group key={i} rotation-y={(i / 3) * Math.PI * 2}>
          <RoundedBox args={[0.06, 0.45, 0.34]} radius={0.025} material={m.fin} position={[0, -0.55, 0.42]} />
        </group>
      ))}
      <mesh material={m.rim} position={[0, -0.78, 0]}>
        <cylinderGeometry args={[0.22, 0.26, 0.1, 32]} />
      </mesh>
      <group position={[0, -0.86, 0]}>
        <mesh ref={flame} material={m.fire} position={[0, -0.18, 0]} rotation-x={Math.PI}>
          <coneGeometry args={[0.17, 0.42, 24]} />
        </mesh>
        <mesh material={m.fire2} position={[0, -0.1, 0]} rotation-x={Math.PI}>
          <coneGeometry args={[0.11, 0.22, 24]} />
        </mesh>
      </group>
    </group>
  );
}

/* ---------------- Paper plane: message sent ---------------- */

export function PlaneModel({ kick = 0 }: { kick?: number }) {
  const g = useRef<THREE.Group>(null);
  const since = useKick(kick);
  const geo = useMemo(() => {
    // nose at +x; two wings folding down from a centre keel
    const v = new Float32Array([
      1, 0, 0, -0.8, 0.05, 0.75, -0.6, 0, 0,
      1, 0, 0, -0.6, 0, 0, -0.8, 0.05, -0.75,
      1, 0, 0, -0.6, 0, 0, -0.7, -0.28, 0,
    ]);
    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(v, 3));
    geom.computeVertexNormals();
    return geom;
  }, []);
  const mat = useMemo(() => {
    const m = clay("#ffffff");
    m.side = THREE.DoubleSide;
    return m;
  }, []);
  const edge = useMemo(() => new THREE.MeshBasicMaterial({ color: toy.blue, side: THREE.DoubleSide }), []);
  useFrame((s, dt) => {
    if (!g.current) return;
    const t = since(s.clock.elapsedTime);
    if (t < 2) {
      // a loop-the-loop
      const a = (t / 2) * Math.PI * 2;
      g.current.position.set(Math.sin(a) * 1.4, (1 - Math.cos(a)) * 0.9, 0);
      g.current.rotation.z = a;
    } else {
      g.current.position.lerp(new THREE.Vector3(0, 0, 0), 1 - Math.exp(-6 * dt));
      g.current.rotation.z = THREE.MathUtils.damp(g.current.rotation.z % (Math.PI * 2), Math.sin(s.clock.elapsedTime * 1.4) * 0.12, 4, dt);
      g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, -0.5 + s.pointer.x * 0.5, 3, dt);
    }
  });
  return (
    <group ref={g}>
      <mesh geometry={geo} material={mat} />
      <mesh position={[-0.62, -0.13, 0]} rotation-z={0.3} material={edge}>
        <boxGeometry args={[0.04, 0.24, 0.02]} />
      </mesh>
    </group>
  );
}

/* ---------------- Floppy disk: old code, saved ---------------- */

function labelTex(text: string) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = "#ffffff";
  g.fillRect(0, 0, 512, 256);
  g.strokeStyle = "#dfe3ec";
  g.lineWidth = 4;
  for (let y = 120; y < 250; y += 40) {
    g.beginPath();
    g.moveTo(24, y);
    g.lineTo(488, y);
    g.stroke();
  }
  const family = getComputedStyle(document.body).getPropertyValue("--font-geist-mono").trim() || "monospace";
  g.fillStyle = "#1463ff";
  g.font = `700 54px ${family}`;
  g.fillText(text, 28, 86);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export function FloppyModel({ kick = 0, label = "archive/" }: { kick?: number; label?: string }) {
  const g = useRef<THREE.Group>(null);
  const shutter = useRef<THREE.Group>(null);
  const since = useKick(kick);
  const m = useMemo(
    () => ({ case: clay("#1d2a4d"), metal: new THREE.MeshPhysicalMaterial({ color: "#d9dde5", metalness: 0.9, roughness: 0.25 }), hole: new THREE.MeshStandardMaterial({ color: "#0b0d12" }), label: new THREE.MeshStandardMaterial({ map: labelTex(label), roughness: 0.6 }) }),
    [label],
  );
  useFrame((s, dt) => {
    if (!g.current || !shutter.current) return;
    const t = since(s.clock.elapsedTime);
    if (t < 1.1) {
      g.current.rotation.y = (t / 1.1) * Math.PI * 2;
      shutter.current.position.x = THREE.MathUtils.lerp(shutter.current.position.x, 0.32, 0.2);
    } else {
      g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y % (Math.PI * 2), -0.35 + s.pointer.x * 0.4, 3, dt);
      shutter.current.position.x = THREE.MathUtils.damp(shutter.current.position.x, 0, 3, dt);
    }
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, 0.15 - s.pointer.y * 0.2, 3, dt);
  });
  return (
    <group ref={g}>
      <RoundedBox args={[1.8, 1.8, 0.1]} radius={0.06} smoothness={4} material={m.case} />
      <mesh position={[0, -0.25, 0.051]} material={m.label}>
        <planeGeometry args={[1.42, 0.95]} />
      </mesh>
      <group ref={shutter}>
        <RoundedBox args={[0.95, 0.55, 0.11]} radius={0.02} material={m.metal} position={[0.05, 0.6, 0]} />
        <mesh position={[0.2, 0.62, 0.06]} material={m.hole}>
          <boxGeometry args={[0.2, 0.38, 0.01]} />
        </mesh>
      </group>
      <mesh position={[-0.75, -0.78, 0.052]} material={m.hole}>
        <boxGeometry args={[0.1, 0.1, 0.01]} />
      </mesh>
    </group>
  );
}

/* ---------------- Coffee with steam ---------------- */

export function CoffeeModel({ kick = 0 }: { kick?: number }) {
  const g = useRef<THREE.Group>(null);
  const steam = useRef<THREE.Group>(null);
  const since = useKick(kick);
  const m = useMemo(() => ({ cup: clay("#f7f8fb"), band: clay(toy.blue), coffee: new THREE.MeshStandardMaterial({ color: "#5a3a26", roughness: 0.25 }), steam: new THREE.MeshPhysicalMaterial({ color: "#ffffff", transparent: true, opacity: 0.6, roughness: 1 }) }), []);
  const body = useMemo(() => new THREE.LatheGeometry([[0, 0], [0.42, 0], [0.47, 0.06], [0.5, 0.95], [0.45, 0.95], [0.42, 0.1], [0, 0.1]].map(([x, y]) => new THREE.Vector2(x, y)), 64), []);
  useFrame((s, dt) => {
    if (!g.current || !steam.current) return;
    const t = since(s.clock.elapsedTime);
    const wobble = t < 0.8 ? Math.sin(t * 25) * Math.exp(-t * 5) * 0.25 : 0;
    g.current.rotation.z = wobble;
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, -0.4 + s.pointer.x * 0.4, 3, dt);
    steam.current.children.forEach((c, i) => {
      const k = (s.clock.elapsedTime * 0.5 + i / 3) % 1;
      c.position.y = 1.05 + k * 0.9;
      c.scale.setScalar(0.12 + k * 0.18);
      ((c as THREE.Mesh).material as THREE.MeshPhysicalMaterial).opacity = 0.6 * (1 - k);
    });
  });
  return (
    <group ref={g}>
      <mesh geometry={body} material={m.cup} />
      <mesh material={m.band} position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.51, 0.505, 0.16, 64, 1, true]} />
      </mesh>
      <mesh material={m.coffee} position={[0, 0.85, 0]} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[0.44, 48]} />
      </mesh>
      <mesh material={m.cup} position={[0.55, 0.5, 0]}>
        <torusGeometry args={[0.2, 0.06, 16, 40]} />
      </mesh>
      <group ref={steam}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[(i - 1) * 0.12, 1.1, 0]} material={m.steam.clone()}>
            <sphereGeometry args={[1, 16, 16]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* ---------------- Résumé sheet: click to stamp it ---------------- */

function sheetTex() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 660;
  const g = c.getContext("2d")!;
  g.fillStyle = "#ffffff";
  g.fillRect(0, 0, 512, 660);
  const family = getComputedStyle(document.body).getPropertyValue("--font-geist-sans").trim() || "sans-serif";
  g.fillStyle = "#0e0f14";
  g.font = `700 40px ${family}`;
  g.fillText("Umer Ejaz", 40, 72);
  g.fillStyle = "#545b6a";
  g.font = `400 20px ${family}`;
  g.fillText("Full-Stack Developer (Next.js, MERN)", 40, 104);
  let y = 140;
  for (const sec of ["EXPERIENCE", "PROJECTS", "ACHIEVEMENTS", "EDUCATION"]) {
    g.fillStyle = "#1463ff";
    g.font = `700 18px ${family}`;
    g.fillText(sec, 40, y + 22);
    g.fillStyle = "#0e0f14";
    g.fillRect(40, y + 30, 432, 2);
    g.fillStyle = "#cfd4de";
    for (let k = 0; k < 4; k++) g.fillRect(40, y + 46 + k * 18, 432 - (k % 3) * 70, 8);
    y += 124;
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function stampTex() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  g.strokeStyle = "#28c26a";
  g.lineWidth = 14;
  g.beginPath();
  g.arc(128, 128, 104, 0, Math.PI * 2);
  g.stroke();
  g.fillStyle = "#28c26a";
  g.font = "800 64px sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("ATS ✓", 128, 132);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function PaperModel({ kick = 0 }: { kick?: number }) {
  const g = useRef<THREE.Group>(null);
  const stamp = useRef<THREE.Mesh>(null);
  const since = useKick(kick);
  const m = useMemo(() => ({ top: new THREE.MeshStandardMaterial({ map: sheetTex(), roughness: 0.8 }), under: clay("#eef1f6"), stamp: new THREE.MeshBasicMaterial({ map: stampTex(), transparent: true, opacity: 0, depthWrite: false }) }), []);
  useFrame((s, dt) => {
    if (!g.current || !stamp.current) return;
    const t = since(s.clock.elapsedTime);
    const stamped = t < 100 && kick > 0;
    // a quick press, then the stamp stays
    const press = t < 0.35 ? Math.sin((t / 0.35) * Math.PI) * 0.08 : 0;
    g.current.position.y = -press;
    (stamp.current.material as THREE.MeshBasicMaterial).opacity = stamped ? Math.min(1, t * 5) : 0;
    stamp.current.scale.setScalar(stamped ? 1 + Math.max(0, 0.4 - t) : 1);
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, -0.3 + s.pointer.x * 0.35, 3, dt);
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, -0.15 - s.pointer.y * 0.15, 3, dt);
  });
  return (
    <group ref={g}>
      {[2, 1].map((k) => (
        <RoundedBox key={k} args={[1.55, 2, 0.02]} radius={0.01} material={m.under} position={[k * 0.06, -k * 0.05, -k * 0.05]} rotation-z={k * 0.04} />
      ))}
      <mesh material={m.top}>
        <boxGeometry args={[1.55, 2, 0.02]} />
      </mesh>
      <mesh ref={stamp} material={m.stamp} position={[0.38, -0.55, 0.02]} rotation-z={-0.25}>
        <planeGeometry args={[0.7, 0.7]} />
      </mesh>
    </group>
  );
}

/* ---------------- Coin stack: clear pricing, zero surprises ---------------- */

function coinFaceTex() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = "#ffd60a";
  g.fillRect(0, 0, 256, 256);
  g.strokeStyle = "#e6b800";
  g.lineWidth = 14;
  g.beginPath();
  g.arc(128, 128, 102, 0, Math.PI * 2);
  g.stroke();
  const family = getComputedStyle(document.body).getPropertyValue("--font-geist-sans").trim() || "sans-serif";
  g.fillStyle = "#0e0f14";
  g.font = `800 124px ${family}`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText("$", 128, 134);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export function CoinModel({ kick = 0, idleSpin = true }: { kick?: number; idleSpin?: boolean }) {
  const g = useRef<THREE.Group>(null);
  const topCoin = useRef<THREE.Group>(null);
  const gem = useRef<THREE.Mesh>(null);
  const since = useKick(kick);
  const m = useMemo(
    () => ({
      gold: clay(toy.yellow),
      goldFace: new THREE.MeshPhysicalMaterial({ map: coinFaceTex(), roughness: 0.28, metalness: 0.05, clearcoat: 0.65 }),
      blue: clay(toy.blue),
      pink: clay(toy.pink),
      purple: clay(toy.purple),
      white: clay(toy.white),
    }),
    [],
  );

  useFrame((s, dt) => {
    if (!g.current || !topCoin.current || !gem.current) return;
    const t = since(s.clock.elapsedTime);
    if (t < 1.2) {
      const k = t / 1.2;
      const arc = Math.sin(k * Math.PI);
      topCoin.current.position.y = 0.56 + arc * 0.95;
      topCoin.current.rotation.y += dt * 11;
      g.current.rotation.y += dt * 4.5;
    } else {
      topCoin.current.position.y = THREE.MathUtils.damp(topCoin.current.position.y, 0.56, 7, dt);
      topCoin.current.rotation.y = THREE.MathUtils.damp(topCoin.current.rotation.y % (Math.PI * 2), 0, 5, dt);
      if (idleSpin) g.current.rotation.y += dt * 0.55;
    }
    gem.current.position.y = 0.68 + Math.sin(s.clock.elapsedTime * 2.4) * 0.1;
    gem.current.rotation.y += dt * 1.4;
  });

  return (
    <group ref={g} position={[0, -0.25, 0]}>
      {/* Base coin 1 */}
      <group position={[0, 0, 0]}>
        <mesh material={m.gold}>
          <cylinderGeometry args={[0.72, 0.72, 0.18, 48]} />
        </mesh>
        <mesh material={m.blue} position={[0, 0, 0]} rotation-x={Math.PI / 2}>
          <torusGeometry args={[0.72, 0.032, 14, 48]} />
        </mesh>
      </group>

      {/* Mid coin 2, slightly offset for playful clay look */}
      <group position={[0.08, 0.22, -0.05]}>
        <mesh material={m.gold}>
          <cylinderGeometry args={[0.7, 0.7, 0.18, 48]} />
        </mesh>
        <mesh material={m.pink} position={[0, 0, 0]} rotation-x={Math.PI / 2}>
          <torusGeometry args={[0.7, 0.03, 14, 48]} />
        </mesh>
      </group>

      {/* Top standing coin with $ face that pops & flips on click */}
      <group ref={topCoin} position={[-0.04, 0.56, 0.04]}>
        <mesh material={m.gold} rotation-x={Math.PI / 2}>
          <cylinderGeometry args={[0.62, 0.62, 0.15, 48]} />
        </mesh>
        <mesh material={m.goldFace} position={[0, 0, 0.078]}>
          <circleGeometry args={[0.56, 48]} />
        </mesh>
        <mesh material={m.goldFace} position={[0, 0, -0.078]} rotation-y={Math.PI}>
          <circleGeometry args={[0.56, 48]} />
        </mesh>
        <mesh material={m.white}>
          <torusGeometry args={[0.62, 0.035, 16, 48]} />
        </mesh>
      </group>

      {/* Floating clay accent gem */}
      <mesh ref={gem} material={m.purple} position={[0.78, 0.68, 0.25]}>
        <octahedronGeometry args={[0.22, 0]} />
      </mesh>
      <RoundedBox args={[0.34, 0.22, 0.08]} radius={0.04} material={m.blue} position={[-0.78, 0.32, 0.28]} rotation={[0.15, 0.45, -0.2]} />
    </group>
  );
}

/* ---------------- Generic stage for a clickable toy ---------------- */

export type ToyName = "rocket" | "plane" | "floppy" | "coffee" | "paper" | "coin";

export function ToyStage({ name, kick, onClick, label, camZ = 4.2 }: { name: ToyName; kick: number; onClick?: () => void; label?: string; camZ?: number }) {
  const model =
    name === "rocket"
      ? <RocketModel kick={kick} />
      : name === "plane"
        ? <PlaneModel kick={kick} />
        : name === "floppy"
          ? <FloppyModel kick={kick} label={label} />
          : name === "paper"
            ? <PaperModel kick={kick} />
            : name === "coin"
              ? <CoinModel kick={kick} />
              : <CoffeeModel kick={kick} />;
  const y = name === "coffee" ? -0.95 : name === "rocket" ? 0.3 : name === "coin" ? -0.05 : 0;
  const scale = name === "coffee" ? 1.15 : name === "rocket" ? 1.05 : name === "plane" ? 1.35 : name === "coin" ? 1.15 : 1;
  const tilt: [number, number, number] = name === "plane" ? [0.55, 0, -0.15] : [0, 0, 0];
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.6, camZ], fov: 34 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
      <Studio />
      <Suspense fallback={null}>
        <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.4}>
          <group
            position={[0, y, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onClick?.();
            }}
            onPointerOver={() => (document.body.style.cursor = "pointer")}
            onPointerOut={() => (document.body.style.cursor = "")}
          >
            <group scale={scale} rotation={tilt}>{model}</group>
          </group>
        </Float>
        <FastShadow position={[0, -1.2, 0]} opacity={0.28} scale={5} blur={2.2} far={3} />
      </Suspense>
    </Canvas>
  );
}

/** Tiny always-spinning model, used in button hover pops — zero-PMREM FastStudio for instant <50ms pop. */
export function MiniStage({ name }: { name: ToyName }) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.3, 3.6], fov: 36 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
      <FastStudio />
      <Suspense fallback={null}>
        <Spinner>
          {name === "rocket"
            ? <RocketModel idleSpin={false} />
            : name === "plane"
              ? <group rotation={[0.55, 0, 0]}><PlaneModel /></group>
              : name === "floppy"
                ? <FloppyModel label="cv.pdf" />
                : name === "coin"
                  ? <CoinModel idleSpin={false} />
                  : <CoffeeModel />}
        </Spinner>
      </Suspense>
    </Canvas>
  );
}

function Spinner({ children }: { children: React.ReactNode }) {
  const g = useRef<THREE.Group>(null);
  useFrame((s, dt) => {
    if (!g.current) return;
    g.current.rotation.y += dt * 1.6;
    g.current.position.y = Math.sin(s.clock.elapsedTime * 3) * 0.08;
  });
  return (
    <group ref={g} scale={0.9}>
      {children}
    </group>
  );
}
