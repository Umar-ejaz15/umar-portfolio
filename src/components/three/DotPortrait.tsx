"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { boot } from "@/lib/boot";
import { SIZE, cloudRes, getCloud, type Cloud } from "./cloud";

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
  // On first load the loader's robot morphs into this exact pose, so start assembled.
  // Later visits (client-side navigation) still get the scatter-in.
  const prog = useRef(reduced || boot.phase() !== "done" ? 0 : 1.15);
  const { size, gl, viewport } = useThree();

  useEffect(() => {
    let live = true;
    getCloud(src, cloudRes(size.width)).then((r) => live && setRes(r));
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
    if (res) boot.markHeroReady();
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
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.2], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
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
