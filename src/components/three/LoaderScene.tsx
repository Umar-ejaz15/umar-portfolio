"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { SIZE, getCloud } from "./cloud";

/** Where the hero portrait sits on screen, and how many dots it draws. */
export type MorphTarget = { rect: { left: number; top: number; width: number; height: number }; n: number; src: string };

const HERO_CAM_Z = 5.2;
const HERO_TAN = Math.tan(THREE.MathUtils.degToRad(38 / 2));
const MORPH_SECONDS = 1.7;

/** A friendly robot bust, drawn flat and then sampled into dots on the same grid as the photo. */
function drawRobot(n: number) {
  const c = document.createElement("canvas");
  c.width = c.height = n;
  const g = c.getContext("2d", { willReadFrequently: true })!;
  g.scale(n, n);
  const rr = (x: number, y: number, w: number, h: number, r: number, fill: string) => {
    g.fillStyle = fill;
    g.beginPath();
    g.roundRect(x, y, w, h, r);
    g.fill();
  };
  const dot = (x: number, y: number, r: number, fill: string) => {
    g.fillStyle = fill;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  };
  // shoulders and body
  g.fillStyle = "#1b1f2a";
  g.beginPath();
  g.moveTo(0.1, 1);
  g.lineTo(0.15, 0.66);
  g.quadraticCurveTo(0.17, 0.56, 0.3, 0.55);
  g.lineTo(0.7, 0.55);
  g.quadraticCurveTo(0.83, 0.56, 0.85, 0.66);
  g.lineTo(0.9, 1);
  g.closePath();
  g.fill();
  rr(0.39, 0.65, 0.22, 0.15, 0.025, "#2563ff");
  rr(0.42, 0.69, 0.16, 0.022, 0.01, "#9cc0ff");
  rr(0.42, 0.74, 0.1, 0.022, 0.01, "#9cc0ff");
  dot(0.44, 0.88, 0.022, "#ff6fae");
  dot(0.56, 0.88, 0.022, "#ffd21f");
  // neck
  rr(0.45, 0.46, 0.1, 0.1, 0.01, "#3a3f4c");
  // antenna
  rr(0.49, 0.07, 0.02, 0.08, 0.01, "#3a3f4c");
  dot(0.5, 0.065, 0.032, "#ffd21f");
  // ears
  rr(0.255, 0.23, 0.05, 0.14, 0.02, "#2563ff");
  rr(0.695, 0.23, 0.05, 0.14, 0.02, "#2563ff");
  // head
  rr(0.29, 0.13, 0.42, 0.35, 0.09, "#14161d");
  // visor and eyes
  rr(0.34, 0.21, 0.32, 0.15, 0.06, "#2b3142");
  dot(0.43, 0.285, 0.04, "#3b82ff");
  dot(0.57, 0.285, 0.04, "#3b82ff");
  dot(0.435, 0.278, 0.015, "#e8f0ff");
  dot(0.575, 0.278, 0.015, "#e8f0ff");
  // mouth grill
  for (let i = 0; i < 4; i++) rr(0.42 + i * 0.045, 0.4, 0.025, 0.035, 0.008, "#9aa3b5");

  const data = g.getImageData(0, 0, n, n).data;
  const pos: number[] = [];
  const col: number[] = [];
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const i = (y * n + x) * 4;
      if (data[i + 3] < 128) continue;
      const px = (x / n - 0.5) * SIZE;
      const py = (0.5 - y / n) * SIZE;
      const dx = px / (SIZE * 0.34), dy = (py - SIZE * 0.08) / (SIZE * 0.42);
      pos.push(px, py, Math.sqrt(Math.max(0, 1 - dx * dx - dy * dy)) * 0.75);
      col.push(data[i] / 255, data[i + 1] / 255, data[i + 2] / 255);
    }
  }
  return { pos, col };
}

const vert = /* glsl */ `
  uniform float uLoad;
  uniform float uMorph;
  uniform float uTime;
  uniform float uYaw;
  uniform float uA;
  uniform vec2 uC;
  uniform float uSizeA;
  uniform float uSizeB;
  uniform vec2 uScreen;
  uniform vec4 uRect;
  uniform float uHeroTan;
  uniform float uHeroZ;
  uniform float uHasTarget;
  attribute vec3 aTarget;
  attribute vec3 aCol2;
  attribute vec3 aDir;
  attribute float aRand;
  varying vec3 vColor;
  varying float vAlpha;

  vec3 rotY(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z); }

  void main() {
    // each dot leaves at a slightly different moment, so the robot streams across
    float t = clamp((uMorph - aRand * 0.35) / 0.65, 0.0, 1.0);
    float e = t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;

    // the robot, idling while things load
    vec3 r = position;
    r.z += sin(uTime * 1.6 + aRand * 6.2831) * 0.02;
    vec3 rw = rotY(r, uYaw * (1.0 - e)) * uA + vec3(uC, 0.0);
    vec4 mv = modelViewMatrix * vec4(rw, 1.0);
    vec4 cr = projectionMatrix * mv;
    vec2 ndcR = cr.xy / cr.w;
    float zR = -mv.z;

    // the exact pixel where the hero canvas draws this dot
    vec3 P = aTarget;
    float D = uHeroZ - P.z;
    float aspect = uRect.z / uRect.w;
    vec2 h = vec2(P.x / (D * uHeroTan * aspect), P.y / (D * uHeroTan));
    vec2 px = vec2(uRect.x + (h.x * 0.5 + 0.5) * uRect.z, uRect.y + (0.5 - h.y * 0.5) * uRect.w);
    vec2 ndcT = vec2(px.x / uScreen.x * 2.0 - 1.0, 1.0 - px.y / uScreen.y * 2.0);
    // no portrait on this page: burst outwards instead
    ndcT = mix(ndcR + aDir.xy * 1.6, ndcT, uHasTarget);

    vec2 ndc = mix(ndcR, ndcT, e) + aDir.xy * sin(3.14159 * e) * 0.14;
    gl_Position = vec4(ndc, 0.0, 1.0);

    float grow = 0.75 + aRand * 0.5;
    gl_PointSize = mix(uSizeA * grow / zR, uSizeB * grow / D, e);

    // a scan line sweeps the robot while it loads
    float scanY = mix(-1.9, 1.9, fract(uTime * 0.32));
    float band = smoothstep(0.12, 0.0, abs(r.y - scanY)) * (1.0 - e);
    vColor = mix(color, aCol2, smoothstep(0.15, 0.85, e)) + vec3(0.1, 0.3, 1.0) * band * 0.7;

    float appear = smoothstep(aRand - 0.06, aRand, uLoad * 1.06);
    float edge = mix(1.0, smoothstep(-1.7, -1.05, P.y), uHasTarget);
    vAlpha = appear * mix(1.0, edge, e) * mix(1.0, 1.0 - e, 1.0 - uHasTarget);
  }
`;

// same dot as the hero portrait, so the hand-off is seamless
const frag = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    gl_FragColor = vec4(vColor * 0.92, smoothstep(0.5, 0.38, d) * vAlpha);
  }
`;

function Robot({ progress, morph, target, onReady, onEnd }: { progress: React.RefObject<number>; morph: boolean; target: MorphTarget | null; onReady: () => void; onEnd: () => void }) {
  const { size, gl, viewport } = useThree();
  const [geo, setGeo] = useState<{ g: THREE.BufferGeometry; dense: number } | null>(null);
  const start = useRef<number | null>(null);
  const ended = useRef(false);

  // Build the robot with one dot per portrait dot, so every dot has somewhere to go.
  useEffect(() => {
    let live = true;
    const n = target?.n ?? 140;
    const robot = drawRobot(n);
    const k = robot.pos.length / 3;
    const make = (P: Float32Array, C: Float32Array, R: Float32Array) => {
      const m = P.length / 3;
      const pos = new Float32Array(m * 3);
      const col = new Float32Array(m * 3);
      const dir = new Float32Array(m * 3);
      for (let i = 0; i < m; i++) {
        // both clouds are row by row, so matching by index keeps dots close to where they belong
        const j = Math.min(k - 1, Math.floor((i / m) * k));
        for (let a = 0; a < 3; a++) {
          pos[i * 3 + a] = robot.pos[j * 3 + a];
          col[i * 3 + a] = robot.col[j * 3 + a];
        }
        const ang = Math.random() * Math.PI * 2;
        dir[i * 3] = Math.cos(ang);
        dir[i * 3 + 1] = Math.sin(ang);
        dir[i * 3 + 2] = 0;
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      g.setAttribute("color", new THREE.BufferAttribute(col, 3));
      g.setAttribute("aTarget", new THREE.BufferAttribute(P, 3));
      g.setAttribute("aCol2", new THREE.BufferAttribute(C, 3));
      g.setAttribute("aDir", new THREE.BufferAttribute(dir, 3));
      g.setAttribute("aRand", new THREE.BufferAttribute(R, 1));
      return { g, dense: Math.sqrt(m) };
    };
    if (target) {
      getCloud(target.src, target.n).then(({ cloud }) => live && setGeo(make(cloud.positions, cloud.colors, cloud.rands)));
    } else {
      const R = new Float32Array(k).map(() => Math.random());
      setGeo(make(new Float32Array(robot.pos), new Float32Array(robot.col), R));
    }
    return () => {
      live = false;
    };
  }, [target]);

  useEffect(() => {
    if (geo) onReady();
  }, [geo, onReady]);

  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: vert,
        fragmentShader: frag,
        vertexColors: true,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        uniforms: {
          uLoad: { value: 0 },
          uMorph: { value: 0 },
          uTime: { value: 0 },
          uYaw: { value: 0 },
          uA: { value: 0.6 },
          uC: { value: new THREE.Vector2(0, 0.05) },
          uSizeA: { value: 30 },
          uSizeB: { value: 30 },
          uScreen: { value: new THREE.Vector2(1, 1) },
          uRect: { value: new THREE.Vector4(0, 0, 1, 1) },
          uHeroTan: { value: HERO_TAN },
          uHeroZ: { value: HERO_CAM_Z },
          uHasTarget: { value: target ? 1 : 0 },
        },
      }),
    [target],
  );

  useFrame((s) => {
    if (!geo) return;
    const u = mat.uniforms;
    const dpr = gl.getPixelRatio();
    // keep the robot inside narrow phone screens
    const narrow = viewport.width < viewport.height;
    const a = Math.min(0.62, (viewport.width * (narrow ? 0.66 : 0.88)) / (SIZE * 0.8));
    u.uA.value = a;
    u.uC.value.set(0, narrow ? 0.32 : 0.05);
    u.uTime.value = s.clock.elapsedTime;
    u.uLoad.value = THREE.MathUtils.lerp(u.uLoad.value, Math.max(progress.current ?? 0, 0.04), 0.12);
    u.uYaw.value = Math.sin(s.clock.elapsedTime * 0.8) * 0.35;
    u.uScreen.value.set(size.width, size.height);
    u.uSizeA.value = (size.height * dpr * 2.6 * a) / geo.dense;
    if (target) {
      const r = target.rect;
      u.uRect.value.set(r.left, r.top, r.width, r.height);
      u.uSizeB.value = (r.height * dpr * 2.6) / geo.dense;
    }
    if (morph) {
      if (start.current === null) start.current = s.clock.elapsedTime;
      const m = Math.min(1, (s.clock.elapsedTime - start.current) / MORPH_SECONDS);
      u.uMorph.value = m;
      u.uLoad.value = 1;
      if (m >= 1 && !ended.current) {
        ended.current = true;
        onEnd();
      }
    }
  });

  if (!geo) return null;
  return <points geometry={geo.g} material={mat} frustumCulled={false} />;
}

/** Full-screen loader canvas. Uses the hero's pixel ratio and camera so the last frame matches the hero exactly. */
export default function LoaderScene(props: { progress: React.RefObject<number>; morph: boolean; target: MorphTarget | null; onReady: () => void; onEnd: () => void }) {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0, HERO_CAM_Z], fov: 38 }} gl={{ antialias: true, alpha: true }} style={{ position: "absolute", inset: 0 }}>
      <Robot {...props} />
    </Canvas>
  );
}
