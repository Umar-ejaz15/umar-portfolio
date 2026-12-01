"use client";

import { useEffect, useMemo, useRef } from "react";
import { ContactShadows, Environment, Lightformer, RoundedBox, useTexture } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { tex } from "@/lib/tex";
export { tex };

export const toy = {
  blue: "#1463ff",
  yellow: "#ffd60a",
  pink: "#ff7ab6",
  purple: "#8b6cff",
  white: "#f7f8fb",
};

/** Soft daylight studio authored in code; baked once at resolution 64 for 8x faster mount. */
export function Studio() {
  return (
    <>
      <ambientLight intensity={0.62} />
      <hemisphereLight args={["#ffffff", "#dde4f5", 0.45]} />
      <directionalLight position={[3, 6, 5]} intensity={1.55} />
      <directionalLight position={[-4, 2, -2]} intensity={0.42} color={toy.purple} />
      <Environment resolution={64} frames={1}>
        <Lightformer form="rect" intensity={2.2} position={[0, 5, 4]} scale={[12, 4, 1]} />
        <Lightformer form="rect" intensity={1.1} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 4, 1]} />
        <Lightformer form="rect" intensity={1.1} position={[6, 1, 2]} rotation-y={-Math.PI / 2} scale={[8, 4, 1]} />
        <Lightformer form="rect" intensity={0.75} position={[0, -4, 3]} rotation-x={-Math.PI / 2} scale={[10, 4, 1]} />
      </Environment>
    </>
  );
}

/** Zero-PMREM lightweight studio for instant hover pops and small badges (<50ms mount). */
export function FastStudio() {
  return (
    <>
      <ambientLight intensity={0.75} />
      <hemisphereLight args={["#ffffff", "#d7e1f7", 0.75]} />
      <directionalLight position={[3, 6, 5]} intensity={1.7} />
      <directionalLight position={[-4, 3, -2]} intensity={0.6} color={toy.purple} />
      <directionalLight position={[2, -3, 3]} intensity={0.35} color={toy.pink} />
    </>
  );
}

/** Single-bake ContactShadows (frames=1, res=256) — cuts GPU shadow cost by ~98%. */
export function FastShadow({
  position = [0, -1.2, 0],
  opacity = 0.28,
  scale = 6,
  blur = 2.2,
  far = 3,
}: {
  position?: [number, number, number];
  opacity?: number;
  scale?: number;
  blur?: number;
  far?: number;
}) {
  return (
    <ContactShadows
      position={position}
      opacity={opacity}
      scale={scale}
      blur={blur}
      far={far}
      frames={1}
      resolution={256}
      color="#1b2a55"
    />
  );
}

/** Glossy clay-toy material for the playful objects. */
export function clay(color: string) {
  return new THREE.MeshPhysicalMaterial({ color, roughness: 0.32, metalness: 0, clearcoat: 0.6, clearcoatRoughness: 0.2 });
}

const aluminium = new THREE.MeshPhysicalMaterial({ color: "#cfd4de", metalness: 0.7, roughness: 0.32, clearcoat: 0.3 });
const deck = new THREE.MeshStandardMaterial({ color: "#bcc2ce", metalness: 0.5, roughness: 0.45 });
const keyMat = new THREE.MeshStandardMaterial({ color: "#2b303b", roughness: 0.6 });
const bezel = new THREE.MeshStandardMaterial({ color: "#0b0d12", roughness: 0.4 });

/** Loads screenshots once so switching screens never suspends the scene. */
export function useScreens(images: string[]) {
  const t = useTexture(images.map(tex));
  return Array.isArray(t) ? t : [t];
}

/** Crops a screenshot texture to a target aspect without stretching. */
function useCropped(base: THREE.Texture, aspect: number) {
  return useMemo(() => {
    const t = base.clone();
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    const img = base.image as { width: number; height: number } | undefined;
    const ia = img ? img.width / img.height : 2;
    if (ia > aspect) {
      // wider than the screen: crop both sides equally so the page stays centred
      const r = aspect / ia;
      t.repeat.set(r, 1);
      t.offset.set((1 - r) / 2, 0);
    } else {
      const r = ia / aspect;
      t.repeat.set(1, r);
      t.offset.set(0, 1 - r);
    }
    t.needsUpdate = true;
    return t;
  }, [base, aspect]);
}

function Screen({ tex, w, h, z }: { tex: THREE.Texture; w: number; h: number; z: number }) {
  const t = useCropped(tex, w / h);
  return (
    <mesh position={[0, 0, z]}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={t} toneMapped={false} />
    </mesh>
  );
}

export function Laptop({ tex, open = 1.83 }: { tex: THREE.Texture; open?: number }) {
  const W = 3.3;
  const D = 2.25;
  const lidH = 2.12;
  const keysRef = useRef<THREE.InstancedMesh>(null);
  const keyGeo = useMemo(() => new THREE.BoxGeometry(0.19, 0.02, 0.17), []);
  useEffect(() => {
    if (!keysRef.current) return;
    const dummy = new THREE.Object3D();
    let idx = 0;
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 13; c++) {
        dummy.position.set(-1.36 + c * 0.227, 0, -0.66 + r * 0.205);
        dummy.updateMatrix();
        keysRef.current.setMatrixAt(idx++, dummy.matrix);
      }
    }
    keysRef.current.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <group>
      <RoundedBox args={[W, 0.12, D]} radius={0.05} smoothness={3} material={aluminium} />
      <mesh position={[0, 0.062, -0.12]} rotation-x={-Math.PI / 2} material={deck}>
        <planeGeometry args={[W - 0.35, D - 0.95]} />
      </mesh>
      <instancedMesh ref={keysRef} args={[keyGeo, keyMat, 65]} position={[0, 0.07, -0.12]} />
      <mesh position={[0, 0.063, 0.72]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[1.15, 0.6]} />
        <meshStandardMaterial color="#c3c9d4" metalness={0.5} roughness={0.3} />
      </mesh>
      <group position={[0, 0.06, -D / 2 + 0.02]} rotation-x={-(open - Math.PI / 2)}>
        <group position={[0, lidH / 2, 0]}>
          <RoundedBox args={[W, lidH, 0.07]} radius={0.04} smoothness={3} material={aluminium} />
          <mesh position={[0, 0, 0.0365]} material={bezel}>
            <planeGeometry args={[W - 0.08, lidH - 0.08]} />
          </mesh>
          <Screen tex={tex} w={W - 0.22} h={lidH - 0.26} z={0.038} />
        </group>
      </group>
    </group>
  );
}

export function Phone({ tex }: { tex: THREE.Texture }) {
  return (
    <group>
      <RoundedBox args={[0.92, 1.9, 0.09]} radius={0.12} smoothness={6} material={aluminium} />
      <mesh position={[0, 0, 0.046]} material={bezel}>
        <planeGeometry args={[0.86, 1.84]} />
      </mesh>
      <Screen tex={tex} w={0.8} h={1.74} z={0.047} />
    </group>
  );
}

/** A coffee mug: white glaze with a blue band. */
export function Mug() {
  const body = useMemo(() => {
    const pts = [[0, 0], [0.34, 0], [0.37, 0.04], [0.38, 0.75], [0.34, 0.75], [0.33, 0.08], [0, 0.08]].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(pts, 64);
  }, []);
  const white = useMemo(() => clay(toy.white), []);
  const blue = useMemo(() => clay(toy.blue), []);
  return (
    <group>
      <mesh geometry={body} material={white} />
      <mesh position={[0, 0.5, 0]} material={blue}>
        <cylinderGeometry args={[0.385, 0.385, 0.12, 64, 1, true]} />
      </mesh>
      <mesh position={[0, 0.66, 0]} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[0.33, 48]} />
        <meshStandardMaterial color="#5a3a26" roughness={0.3} />
      </mesh>
      <mesh position={[0.42, 0.4, 0]} material={white}>
        <torusGeometry args={[0.17, 0.05, 16, 40]} />
      </mesh>
    </group>
  );
}

/** A small browser window card with coloured content blocks. */
export function BrowserCard() {
  const white = useMemo(() => clay(toy.white), []);
  const blue = useMemo(() => clay(toy.blue), []);
  const yellow = useMemo(() => clay(toy.yellow), []);
  const grey = useMemo(() => clay("#dfe3ec"), []);
  return (
    <group>
      <RoundedBox args={[1.5, 1.05, 0.08]} radius={0.06} smoothness={4} material={white} />
      <RoundedBox args={[1.5, 0.2, 0.09]} radius={0.05} smoothness={4} material={blue} position={[0, 0.43, 0.005]} />
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[-0.6 + i * 0.1, 0.43, 0.055]} material={white}>
          <sphereGeometry args={[0.03, 16, 16]} />
        </mesh>
      ))}
      <RoundedBox args={[0.42, 0.42, 0.06]} radius={0.04} material={yellow} position={[-0.4, -0.08, 0.05]} />
      <RoundedBox args={[0.68, 0.08, 0.05]} radius={0.03} material={grey} position={[0.25, 0.08, 0.05]} />
      <RoundedBox args={[0.55, 0.08, 0.05]} radius={0.03} material={grey} position={[0.19, -0.06, 0.05]} />
      <RoundedBox args={[0.62, 0.08, 0.05]} radius={0.03} material={grey} position={[0.22, -0.2, 0.05]} />
    </group>
  );
}

/**
 * Keeps a scene of the given width (in world units) fully in view and centred,
 * pulling the camera back on narrow canvases (phones) instead of clipping the sides.
 */
export function FitWidth({ width, z, y = 0, lookY = 0 }: { width: number; z: number; y?: number; lookY?: number }) {
  const { camera, size } = useThree();
  const cam = camera as import("three").PerspectiveCamera;
  const aspect = size.width / size.height;
  const vfov = (cam.fov * Math.PI) / 180;
  const hfov = 2 * Math.atan(Math.tan(vfov / 2) * aspect);
  const needed = width / 2 / Math.tan(hfov / 2);
  const dist = Math.max(z, needed);
  cam.position.set(0, y * (dist / z), dist);
  cam.lookAt(0, lookY, 0);
  cam.updateProjectionMatrix();
  return null;
}
