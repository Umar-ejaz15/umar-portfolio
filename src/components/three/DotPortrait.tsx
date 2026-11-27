"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const SIZE = 3.4; // world units across

type Cloud = { positions: Float32Array; colors: Float32Array; dirs: Float32Array; rands: Float32Array; alpha: THREE.CanvasTexture };

/** Reads the photo, removes the plain background with a flood fill from the edges, and turns each pixel into a dot. */
async function buildCloud(src: string, n: number): Promise<{ cloud: Cloud; photo: THREE.Texture }> {
  const img = new Image();
  img.src = src;
  await img.decode();

  const sample = (res: number) => {
    const c = document.createElement("canvas");
    c.width = c.height = res;
    const g = c.getContext("2d", { willReadFrequently: true })!;
    g.drawImage(img, 0, 0, res, res);
    return { data: g.getImageData(0, 0, res, res).data, canvas: c };
  };

  const bgMask = (data: Uint8ClampedArray, res: number) => {
    const isBg = new Uint8Array(res * res);
    const light = (i: number) => {
      const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
      return Math.min(r, g, b) > 200 && Math.max(r, g, b) - Math.min(r, g, b) < 28;
    };
    const q: number[] = [];
    for (let x = 0; x < res; x++) for (const y of [0, res - 1]) q.push(y * res + x);
    for (let y = 0; y < res; y++) for (const x of [0, res - 1]) q.push(y * res + x);
    while (q.length) {
      const i = q.pop()!;
      if (isBg[i] || !light(i)) continue;
      isBg[i] = 1;
      const x = i % res, y = (i / res) | 0;
      if (x > 0) q.push(i - 1);
      if (x < res - 1) q.push(i + 1);
      if (y > 0) q.push(i - res);
      if (y < res - 1) q.push(i + res);
    }
    return isBg;
  };

  // dots
  const { data } = sample(n);
  const bg = bgMask(data, n);
  const pos: number[] = [], col: number[] = [], dir: number[] = [], rnd: number[] = [];
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const i = y * n + x;
      if (bg[i]) continue;
      const r = data[i * 4] / 255, g = data[i * 4 + 1] / 255, b = data[i * 4 + 2] / 255;
      const px = (x / n - 0.5) * SIZE;
      const py = (0.5 - y / n) * SIZE;
      // depth: an oval bulge for the head and shoulders, plus a little relief from brightness
      const dx = px / (SIZE * 0.34), dy = (py - SIZE * 0.08) / (SIZE * 0.42);
      const bulge = Math.max(0, 1 - dx * dx - dy * dy);
      const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      const pz = Math.sqrt(bulge) * 0.75 + (lum - 0.5) * 0.18;
      pos.push(px, py, pz);
      col.push(r, g, b);
      const a = Math.random() * Math.PI * 2, e = (Math.random() - 0.5) * Math.PI;
      dir.push(Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e) + 0.6);
      rnd.push(Math.random());
    }
  }

  // alpha mask so the revealed photo is cut out like the dots
  const m = 320;
  const hi = sample(m);
  const bgHi = bgMask(hi.data, m);
  const ac = document.createElement("canvas");
  ac.width = ac.height = m;
  const ag = ac.getContext("2d")!;
  const id = ag.createImageData(m, m);
  for (let i = 0; i < m * m; i++) {
    const v = bgHi[i] ? 0 : 255;
    id.data[i * 4] = id.data[i * 4 + 1] = id.data[i * 4 + 2] = v;
    id.data[i * 4 + 3] = 255;
  }
  ag.putImageData(id, 0, 0);
  ag.filter = "blur(1.5px)";
  ag.drawImage(ac, 0, 0);
  ag.filter = "none";
  // fade the bottom edge so the shoulders don't end in a hard line
  const fade = ag.createLinearGradient(0, m * 0.8, 0, m);
  fade.addColorStop(0, "rgba(0,0,0,0)");
  fade.addColorStop(1, "rgba(0,0,0,1)");
  ag.fillStyle = fade;
  ag.fillRect(0, m * 0.8, m, m * 0.2);

  const photo = new THREE.Texture(img);
  photo.colorSpace = THREE.SRGBColorSpace;
  photo.needsUpdate = true;
  return {
    cloud: { positions: new Float32Array(pos), colors: new Float32Array(col), dirs: new Float32Array(dir), rands: new Float32Array(rnd), alpha: new THREE.CanvasTexture(ac) },
    photo,
  };
}

const vert = /* glsl */ `
  uniform float uProg;
  uniform float uTime;
  uniform float uSize;
  uniform vec2 uMouse;
  attribute vec3 aDir;
  attribute float aRand;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    float k = uProg * uProg;
    p += aDir * k * (1.6 + aRand * 2.6);
    p.y += k * aRand * 0.8;
    // gentle breathing
    p.z += sin(uTime * 1.6 + aRand * 6.2831) * 0.012;
    // dots part around the cursor
    vec2 d = p.xy - uMouse;
    float r = length(d);
    p.xy += normalize(d + 1e-4) * smoothstep(0.32, 0.0, r) * 0.12 * (1.0 - uProg);
    p.z += smoothstep(0.32, 0.0, r) * 0.18 * (1.0 - uProg);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.75 + aRand * 0.5) / -mv.z;
    vColor = color;
    vAlpha = (1.0 - smoothstep(0.15, 0.95, uProg)) * smoothstep(-1.7, -1.05, position.y);
  }
`;

const frag = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float edge = smoothstep(0.5, 0.38, d);
    gl_FragColor = vec4(vColor * 0.92, edge * vAlpha);
  }
`;

function Portrait({ src, revealed, reduced, hover }: { src: string; revealed: boolean; reduced: boolean; hover: React.RefObject<boolean> }) {
  const [res, setRes] = useState<{ cloud: Cloud; photo: THREE.Texture } | null>(null);
  const group = useRef<THREE.Group>(null);
  const photoMat = useRef<THREE.MeshBasicMaterial>(null);
  const prog = useRef(reduced ? 0 : 1.15); // starts scattered, assembles on load
  const { size, gl, viewport } = useThree();

  useEffect(() => {
    let live = true;
    buildCloud(src, size.width < 500 ? 120 : 160).then((r) => live && setRes(r));
    return () => {
      live = false;
    };
  }, [src, size.width]);

  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: vert,
        fragmentShader: frag,
        vertexColors: true,
        transparent: true,
        depthWrite: false,
        uniforms: { uProg: { value: 1 }, uTime: { value: 0 }, uSize: { value: 30 }, uMouse: { value: new THREE.Vector2(9, 9) } },
      }),
    [],
  );

  const geo = useMemo(() => {
    if (!res) return null;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(res.cloud.positions, 3));
    g.setAttribute("color", new THREE.BufferAttribute(res.cloud.colors, 3));
    g.setAttribute("aDir", new THREE.BufferAttribute(res.cloud.dirs, 3));
    g.setAttribute("aRand", new THREE.BufferAttribute(res.cloud.rands, 1));
    return g;
  }, [res]);

  useFrame((s, dt) => {
    if (!group.current) return;
    const target = revealed ? 1 : 0;
    prog.current = reduced ? target : THREE.MathUtils.damp(prog.current, target, revealed ? 2.4 : 2, dt);
    const dense = res ? Math.sqrt(res.cloud.positions.length / 3) : 140;
    mat.uniforms.uProg.value = prog.current;
    mat.uniforms.uTime.value = s.clock.elapsedTime;
    mat.uniforms.uSize.value = (size.height * gl.getPixelRatio() * 2.6) / dense;
    // dots only part around the cursor while it is actually over the portrait
    const on = hover.current && !reduced && !revealed;
    if (on) mat.uniforms.uMouse.value.set((s.pointer.x * viewport.width) / 2, (s.pointer.y * viewport.height) / 2);
    else mat.uniforms.uMouse.value.set(9, 9);
    // turn to follow the cursor, settle facing forward otherwise
    const yaw = on ? s.pointer.x * 0.55 : 0;
    const pitch = on ? -s.pointer.y * 0.3 : 0;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, yaw, 3, dt);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, pitch, 3, dt);
    if (photoMat.current) photoMat.current.opacity = THREE.MathUtils.smoothstep(prog.current, 0.35, 0.95);
  });

  if (!res || !geo) return null;
  return (
    <group ref={group}>
      <points geometry={geo} material={mat} />
      <mesh position={[0, 0, 0.45]}>
        <planeGeometry args={[SIZE, SIZE]} />
        <meshBasicMaterial ref={photoMat} map={res.photo} alphaMap={res.cloud.alpha} transparent opacity={0} toneMapped={false} depthWrite={false} />
      </mesh>
    </group>
  );
}

/** The portrait as a 3D cloud of dots. It turns toward the cursor; click to dissolve it into the real photo. */
export default function DotPortrait({ src, revealed, onToggle, reduced }: { src: string; revealed: boolean; onToggle: () => void; reduced: boolean }) {
  const hover = useRef(false);
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 5.2], fov: 38 }}
      gl={{ antialias: true, alpha: true }}
      onClick={onToggle}
      onPointerEnter={() => (hover.current = true)}
      onPointerMove={() => (hover.current = true)}
      onPointerLeave={() => (hover.current = false)}
      style={{ cursor: "pointer" }}
    >
      <Portrait src={src} revealed={revealed} reduced={reduced} hover={hover} />
    </Canvas>
  );
}
