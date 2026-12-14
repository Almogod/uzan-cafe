"use client";

import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { ContactShadows, PerformanceMonitor, Text } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";
import { glowTexture, verticalGradientTexture } from "./textures";

const C = {
  night: "#0a0f1f",
  wall: "#efece4",
  cobalt: "#1d4ed8",
  sign: "#ffd23f",
  signOff: "#3a3214",
  signSide: "#8a6a08",
  roof: "#4f5b58",
  ground: "#0f1320",
  paving: "#3d2721",
  pot: "#b5532f",
  leaf: "#2f7d4a",
  leafDark: "#1f5a35",
  trunk: "#5b4332",
  bloom: "#ff5c93",
};

const UMBRELLA_PALETTES = [
  ["#e4572e", "#ffd23f", "#2e9e5b", "#1d4ed8", "#f4f1e8", "#ff8a3d", "#2a9fd6", "#ff5c93"],
  ["#1d4ed8", "#f4f1e8", "#1d4ed8", "#f4f1e8", "#1d4ed8", "#f4f1e8", "#1d4ed8", "#f4f1e8"],
  ["#2e9e5b", "#ffd23f", "#e4572e", "#2a9fd6", "#ffd23f", "#2e9e5b", "#e4572e", "#1d4ed8"],
];

type Drag = { target: number; current: number };
/** Free vertical band (fractions of the canvas height, from the top) where the storefront should sit. */
export type FreeBand = { top: number; bottom: number };
type Props = { active: boolean; reducedMotion: boolean; onReady?: () => void; band?: FreeBand };

/* ---------- Sign ---------- */

// Step pattern for the neon switching on: [time in seconds, brightness].
const FLICKER: [number, number][] = [
  [0, 0], [0.35, 0], [0.4, 1], [0.47, 0.1], [0.6, 0.85], [0.66, 0.15], [0.9, 1], [0.97, 0.35], [1.1, 1],
];
function flickerAt(t: number) {
  let v = 0;
  for (const [time, value] of FLICKER) if (t >= time) v = value;
  return v;
}

function Sign({ reducedMotion, onReady }: { reducedMotion: boolean; onReady?: () => void }) {
  const start = useRef<number | null>(null);
  const light = useRef<THREE.PointLight>(null);
  const { invalidate } = useThree();
  const faceMat = useMemo(() => new THREE.MeshBasicMaterial({ color: C.signOff, toneMapped: false }), []);
  const sideMat = useMemo(() => new THREE.MeshBasicMaterial({ color: C.signSide, toneMapped: false }), []);
  const glowMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        map: glowTexture(),
        color: C.sign,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      }),
    [],
  );
  const on = useMemo(() => new THREE.Color(C.sign), []);
  const off = useMemo(() => new THREE.Color(C.signOff), []);
  const sideOn = useMemo(() => new THREE.Color(C.signSide), []);
  const sideOff = useMemo(() => new THREE.Color("#221d0b"), []);

  useEffect(() => onReady?.(), [onReady]);

  useFrame(({ clock }) => {
    if (start.current === null) start.current = clock.elapsedTime;
    const t = clock.elapsedTime - start.current;
    const v = reducedMotion ? 1 : flickerAt(t);
    faceMat.color.copy(off).lerp(on, v);
    sideMat.color.copy(sideOff).lerp(sideOn, v);
    glowMat.opacity = 0.5 * v;
    if (light.current) light.current.intensity = 14 * v;
  });

  const restart = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    start.current = null;
    invalidate();
  };

  const letters = "UZAN";
  const layers = [1, 2, 3, 4, 5, 6, 7];
  return (
    <group position={[0.3, 2.86, 0.95]}>
      {/* support posts */}
      {[-1.2, 0, 1.2].map((x) => (
        <mesh key={x} position={[x, 0.2, -0.12]}>
          <boxGeometry args={[0.05, 0.5, 0.05]} />
          <meshStandardMaterial color="#222" />
        </mesh>
      ))}
      <mesh position={[0, 0.55, -0.35]} material={glowMat}>
        <planeGeometry args={[6, 2.6]} />
      </mesh>
      <group onClick={restart} onPointerOver={() => (document.body.style.cursor = "pointer")} onPointerOut={() => (document.body.style.cursor = "")}>
        {layers.map((i) => (
          <Text
            key={i}
            font="/fonts/oswald-700.woff"
            fontSize={1.05}
            letterSpacing={0.02}
            anchorX="center"
            anchorY="bottom"
            position={[0, 0, -i * 0.014]}
            material={sideMat}
          >
            {letters}
          </Text>
        ))}
        <Text font="/fonts/oswald-700.woff" fontSize={1.05} letterSpacing={0.02} anchorX="center" anchorY="bottom" material={faceMat}>
          {letters}
        </Text>
        {/* small boxed CAFE to the left, like the real sign */}
        <group position={[-1.48, 0.78, 0]}>
          <Text font="/fonts/oswald-700.woff" fontSize={0.17} anchorX="center" anchorY="middle" material={faceMat}>
            CAFE
          </Text>
          {[
            [0, 0.15, 0.5, 0.03],
            [0, -0.15, 0.5, 0.03],
            [-0.25, 0, 0.03, 0.33],
            [0.25, 0, 0.03, 0.33],
          ].map(([x, y, w, h], i) => (
            <mesh key={i} position={[x, y, 0]} material={faceMat}>
              <planeGeometry args={[w, h]} />
            </mesh>
          ))}
        </group>
        {/* invisible hit area makes the sign easy to tap */}
        <mesh position={[-0.2, 0.5, 0.05]} visible={false}>
          <planeGeometry args={[3.8, 1.3]} />
        </mesh>
      </group>
      <pointLight ref={light} position={[0, 0.4, 1.2]} color={C.sign} intensity={0} distance={9} decay={1.6} />
    </group>
  );
}

/* ---------- Building ---------- */

function Window({ x, y, w, h, glass }: { x: number; y: number; w: number; h: number; glass: THREE.Texture }) {
  const t = 0.08;
  const z = 1.71;
  const bars: [number, number, number, number][] = [
    [x, y + h / 2, w + t, t],
    [x, y - h / 2, w + t, t],
    [x - w / 2, y, t, h + t],
    [x + w / 2, y, t, h + t],
    [x - w / 6, y, 0.05, h],
    [x + w / 6, y, 0.05, h],
    [x, y + h / 2 - 0.28, w, 0.05],
  ];
  return (
    <group>
      <mesh position={[x, y, z - 0.005]}>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial map={glass} toneMapped={false} />
      </mesh>
      {bars.map(([bx, by, bw, bh], i) => (
        <mesh key={i} position={[bx, by, z + 0.03]}>
          <boxGeometry args={[bw, bh, 0.07]} />
          <meshStandardMaterial color={C.cobalt} roughness={0.5} />
        </mesh>
      ))}
      <mesh position={[x, y - h / 2 - 0.08, z + 0.08]}>
        <boxGeometry args={[w + 0.25, 0.06, 0.2]} />
        <meshStandardMaterial color="#f7f5ef" roughness={0.8} />
      </mesh>
    </group>
  );
}

function Lantern({ x }: { x: number }) {
  return (
    <group position={[x, 2.05, 1.82]}>
      <mesh>
        <boxGeometry args={[0.16, 0.24, 0.16]} />
        <meshStandardMaterial color="#1b1b1b" />
      </mesh>
      <mesh>
        <boxGeometry args={[0.12, 0.18, 0.17]} />
        <meshBasicMaterial color="#ffd28a" toneMapped={false} />
      </mesh>
    </group>
  );
}

function HangingBasket({ x }: { x: number }) {
  return (
    <group position={[x, 2.18, 2.05]}>
      <mesh position={[0, 0.18, 0]}>
        <cylinderGeometry args={[0.006, 0.006, 0.36]} />
        <meshBasicMaterial color="#333" />
      </mesh>
      <mesh scale={[1, 0.75, 1]}>
        <icosahedronGeometry args={[0.2, 1]} />
        <meshStandardMaterial color={C.leaf} flatShading roughness={0.9} />
      </mesh>
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh key={i} position={[Math.cos(i * 1.3) * 0.17, -0.02 + (i % 2) * 0.06, Math.sin(i * 1.3) * 0.17]}>
          <sphereGeometry args={[0.045, 8, 8]} />
          <meshStandardMaterial color={i % 2 ? C.bloom : "#fff4e0"} emissive={i % 2 ? C.bloom : "#000"} emissiveIntensity={0.25} />
        </mesh>
      ))}
    </group>
  );
}

function StringLights() {
  const { tube, bulbs } = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const spans = 4;
    const from = -4.7;
    const to = 4.7;
    const segs = 60;
    for (let i = 0; i <= segs; i++) {
      const u = i / segs;
      const x = from + (to - from) * u;
      const local = (u * spans) % 1;
      const y = 2.38 - Math.sin(local * Math.PI) * 0.16;
      points.push(new THREE.Vector3(x, y, 2.38));
    }
    const curve = new THREE.CatmullRomCurve3(points);
    const bulbs = Array.from({ length: 26 }, (_, i) => curve.getPointAt((i + 0.5) / 26));
    return { tube: new THREE.TubeGeometry(curve, 120, 0.006, 4, false), bulbs };
  }, []);
  return (
    <group>
      <mesh geometry={tube}>
        <meshBasicMaterial color="#222" />
      </mesh>
      {bulbs.map((p, i) => (
        <mesh key={i} position={[p.x, p.y - 0.05, p.z]}>
          <sphereGeometry args={[0.045, 10, 10]} />
          <meshBasicMaterial color={i % 5 === 0 ? "#ffe9b8" : "#ffc76a"} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

function Roof() {
  const ribs = useRef<THREE.InstancedMesh>(null);
  const count = 44;
  useEffect(() => {
    const m = new THREE.Matrix4();
    for (let i = 0; i < count; i++) {
      m.setPosition(-4.85 + (i * 9.7) / (count - 1), 0.05, 0);
      ribs.current?.setMatrixAt(i, m);
    }
    if (ribs.current) ribs.current.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <group position={[0, 2.82, 0.15]} rotation={[0.12, 0, 0]}>
      <mesh>
        <boxGeometry args={[9.9, 0.08, 4.5]} />
        <meshStandardMaterial color={C.roof} roughness={0.7} metalness={0.2} />
      </mesh>
      <instancedMesh ref={ribs} args={[undefined, undefined, count]}>
        <boxGeometry args={[0.05, 0.04, 4.5]} />
        <meshStandardMaterial color="#5f6c68" roughness={0.6} metalness={0.25} />
      </instancedMesh>
    </group>
  );
}

function Building({ glass }: { glass: THREE.Texture }) {
  return (
    <group>
      <mesh position={[0, 1.3, 0]}>
        <boxGeometry args={[9, 2.6, 3.4]} />
        <meshStandardMaterial color={C.wall} roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.11, 0]}>
        <boxGeometry args={[9.04, 0.22, 3.44]} />
        <meshStandardMaterial color={C.cobalt} roughness={0.6} />
      </mesh>
      <mesh position={[0, 2.56, 0]}>
        <boxGeometry args={[9.04, 0.08, 3.44]} />
        <meshStandardMaterial color={C.cobalt} roughness={0.6} />
      </mesh>
      <Window x={-3.15} y={1.45} w={1.8} h={1.05} glass={glass} />
      <Window x={-1.05} y={1.45} w={1.6} h={1.05} glass={glass} />
      <Window x={3.05} y={1.45} w={1.9} h={1.05} glass={glass} />
      {/* door */}
      <group position={[1.0, 0, 1.71]}>
        <mesh position={[0, 1.13, 0.02]}>
          <boxGeometry args={[1.02, 1.86, 0.06]} />
          <meshStandardMaterial color={C.cobalt} roughness={0.5} />
        </mesh>
        <mesh position={[0, 1.42, 0.06]}>
          <planeGeometry args={[0.72, 0.95]} />
          <meshBasicMaterial map={glass} toneMapped={false} />
        </mesh>
      </group>
      <Lantern x={0.25} />
      <Lantern x={1.75} />
      <mesh position={[0, 2.47, 2.33]}>
        <boxGeometry args={[9.9, 0.18, 0.06]} />
        <meshStandardMaterial color="#f7f5ef" roughness={0.8} />
      </mesh>
      <Roof />
      <StringLights />
      {[-4.05, -2.1, 2.1, 4.1].map((x) => (
        <HangingBasket key={x} x={x} />
      ))}
    </group>
  );
}

/* ---------- Street furniture ---------- */

function useUmbrellaGeometry(palette: string[]) {
  return useMemo(() => {
    const g = new THREE.ConeGeometry(1.25, 0.5, 8, 1, true).toNonIndexed();
    const pos = g.attributes.position;
    const colors: number[] = [];
    const c = new THREE.Color();
    for (let i = 0; i < pos.count; i += 3) {
      const cx = (pos.getX(i) + pos.getX(i + 1) + pos.getX(i + 2)) / 3;
      const cz = (pos.getZ(i) + pos.getZ(i + 1) + pos.getZ(i + 2)) / 3;
      let a = Math.atan2(cz, cx);
      if (a < 0) a += Math.PI * 2;
      c.set(palette[Math.floor(a / (Math.PI / 4)) % 8]);
      for (let k = 0; k < 3; k++) colors.push(c.r, c.g, c.b);
    }
    g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    g.computeVertexNormals();
    return g;
  }, [palette]);
}

function Umbrella({
  position,
  palette,
  phase,
  scale = 1,
  stools,
  reducedMotion,
}: {
  position: [number, number, number];
  palette: string[];
  phase: number;
  scale?: number;
  stools: string[];
  reducedMotion: boolean;
}) {
  const geo = useUmbrellaGeometry(palette);
  const sway = useRef<THREE.Group>(null);
  const canopy = useRef<THREE.Mesh>(null);
  const spin = useRef(0);
  const { invalidate } = useThree();
  useFrame(({ clock }, dt) => {
    if (!sway.current || !canopy.current) return;
    const t = clock.elapsedTime;
    if (!reducedMotion) sway.current.rotation.z = Math.sin(t * 0.7 + phase) * 0.03;
    canopy.current.rotation.y += spin.current * dt;
    spin.current *= Math.pow(0.35, dt);
    if (spin.current > 0.01) invalidate();
  });
  const twirl = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    spin.current = Math.min(spin.current + 5, 9);
    invalidate();
  };
  return (
    <group position={position} scale={scale}>
      <group ref={sway}>
        <mesh position={[0, 1.25, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 2.5, 6]} />
          <meshStandardMaterial color="#e9e6dc" />
        </mesh>
        <mesh ref={canopy} geometry={geo} position={[0, 2.35, 0]} onPointerOver={twirl} onClick={twirl}>
          <meshStandardMaterial vertexColors side={THREE.DoubleSide} flatShading roughness={0.75} />
        </mesh>
        <mesh position={[0, 2.63, 0]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshStandardMaterial color="#e9e6dc" />
        </mesh>
      </group>
      <mesh position={[0, 0.72, 0]}>
        <cylinderGeometry args={[0.48, 0.48, 0.05, 20]} />
        <meshStandardMaterial color="#f2efe6" roughness={0.8} />
      </mesh>
      {stools.map((color, i) => {
        const a = (i / stools.length) * Math.PI * 2 + phase;
        return (
          <mesh key={i} position={[Math.cos(a) * 0.82, 0.22, Math.sin(a) * 0.82]}>
            <cylinderGeometry args={[0.17, 0.2, 0.44, 12]} />
            <meshStandardMaterial color={color} roughness={0.55} />
          </mesh>
        );
      })}
    </group>
  );
}

function Tree({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const blobs: [number, number, number, number][] = [
    [0, 4.3, 0, 1.2],
    [0.8, 4.0, 0.2, 0.9],
    [-0.75, 4.1, -0.1, 0.95],
    [0.2, 4.9, -0.3, 0.85],
  ];
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 2, 0]}>
        <cylinderGeometry args={[0.16, 0.24, 4, 8]} />
        <meshStandardMaterial color={C.trunk} roughness={1} />
      </mesh>
      {/* whitewashed base, a Guwahati street-tree detail from the photos */}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.235, 0.25, 1, 8]} />
        <meshStandardMaterial color="#f2f0ea" roughness={1} />
      </mesh>
      {blobs.map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]}>
          <icosahedronGeometry args={[r, 1]} />
          <meshStandardMaterial color={i % 2 ? C.leaf : C.leafDark} flatShading roughness={1} />
        </mesh>
      ))}
    </group>
  );
}

function Planter({ x, flowers }: { x: number; flowers?: boolean }) {
  return (
    <group position={[x, 0, 2.0]}>
      <mesh position={[0, 0.18, 0]}>
        <cylinderGeometry args={[0.2, 0.15, 0.36, 12]} />
        <meshStandardMaterial color={C.pot} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.58, 0]}>
        <icosahedronGeometry args={[0.32, 1]} />
        <meshStandardMaterial color={C.leaf} flatShading roughness={1} />
      </mesh>
      {flowers &&
        [0, 1, 2].map((i) => (
          <mesh key={i} position={[Math.cos(i * 2.1) * 0.22, 0.72, Math.sin(i * 2.1) * 0.22 + 0.08]}>
            <sphereGeometry args={[0.06, 8, 8]} />
            <meshStandardMaterial color={C.bloom} />
          </mesh>
        ))}
    </group>
  );
}

function StreetLamp({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 2.4, 0]}>
        <cylinderGeometry args={[0.05, 0.07, 4.8, 8]} />
        <meshStandardMaterial color="#2b2f3a" />
      </mesh>
      <mesh position={[-0.35, 4.8, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.035, 0.035, 0.7, 6]} />
        <meshStandardMaterial color="#2b2f3a" />
      </mesh>
      <mesh position={[-0.7, 4.72, 0]}>
        <sphereGeometry args={[0.12, 12, 12]} />
        <meshBasicMaterial color="#eef3ff" toneMapped={false} />
      </mesh>
      <pointLight position={[-0.7, 4.5, 0]} color="#bcd0ff" intensity={10} distance={9} decay={1.6} />
    </group>
  );
}

function Starfield() {
  const geo = useMemo(() => {
    const n = 420;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const theta = Math.random() * Math.PI * 2;
      const y = 6 + Math.random() * 22;
      const r = 30 + Math.random() * 10;
      arr[i * 3] = Math.cos(theta) * r;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = Math.sin(theta) * r - 8;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return g;
  }, []);
  return (
    <points geometry={geo}>
      <pointsMaterial size={0.14} color="#dfe6ff" transparent opacity={0.75} sizeAttenuation fog={false} />
    </points>
  );
}

/* ---------- Camera rig and scene ---------- */

function Diorama({
  drag,
  reducedMotion,
  onReady,
  band,
}: {
  drag: MutableRefObject<Drag>;
  reducedMotion: boolean;
  onReady?: () => void;
  band?: FreeBand;
}) {
  const group = useRef<THREE.Group>(null);
  const { camera, size } = useThree();
  const glass = useMemo(() => verticalGradientTexture(["#ffe4b0", "#ffc173", "#d9873a"]), []);

  // Frame the storefront for any screen. Portrait: fit it into the free band above the
  // headline (measured by the hero). Landscape: slide it to the right of the text.
  const frame = useMemo(() => {
    const aspect = size.width / size.height;
    const tanHalf = Math.tan((38 * Math.PI) / 360);
    const hfov = 2 * Math.atan(tanHalf * aspect);
    const portrait = aspect < 1.2 && !!band;
    const fitWidth = aspect < 0.8 ? 10.5 : aspect < 1.3 ? 14 : 17;
    let dist = fitWidth / 2 / Math.tan(hfov / 2);
    let shiftY = aspect < 1.6 ? 0.12 : 0.1;
    if (portrait && band) {
      const free = Math.max(0.18, band.bottom - band.top);
      // About 4.6 world units of storefront (ground to sign top) must fit the free band.
      dist = Math.max(dist * 0.9, 4.6 / free / (2 * tanHalf));
      const target = (band.top + band.bottom) / 2;
      shiftY = 0.5 - target;
    }
    const shiftX = aspect < 1.2 ? 0 : -(aspect > 1.9 ? 0.2 : aspect < 1.6 ? 0.2 : 0.12) * size.width;
    return { dist: THREE.MathUtils.clamp(dist, 11, 34), shiftX, shiftY };
  }, [size, band]);

  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    cam.setViewOffset(size.width, size.height, frame.shiftX, frame.shiftY * size.height, size.width, size.height);
    cam.updateProjectionMatrix();
  }, [camera, frame, size]);

  const lookAt = useMemo(() => new THREE.Vector3(0, 2.0, 0.8), []);
  useFrame(({ clock, pointer }) => {
    const g = group.current;
    if (!g) return;
    const t = clock.elapsedTime;
    const d = drag.current;
    d.current += (d.target - d.current) * 0.08;
    const idle = reducedMotion ? 0 : Math.sin(t * 0.16) * 0.09;
    g.rotation.y = d.current + idle;
    const scroll = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
    const px = reducedMotion ? 0 : pointer.x;
    const py = reducedMotion ? 0 : pointer.y;
    camera.position.x += (px * 0.9 - camera.position.x) * 0.05;
    camera.position.y += (2.6 + py * 0.35 + scroll * 1.4 - camera.position.y) * 0.05;
    camera.position.z += (frame.dist + scroll * 2.5 - camera.position.z) * 0.08;
    camera.lookAt(lookAt);
  });

  return (
    <group ref={group}>
      <Building glass={glass} />
      <Suspense fallback={null}>
        <Sign reducedMotion={reducedMotion} onReady={onReady} />
      </Suspense>
      <Planter x={-4.1} flowers />
      <Planter x={-2.15} />
      <Planter x={2.1} flowers />
      <Planter x={4.15} />
      <Umbrella position={[-5.1, 0, 4.3]} palette={UMBRELLA_PALETTES[0]} phase={0} stools={[C.cobalt, "#2a9fd6", C.cobalt]} reducedMotion={reducedMotion} />
      <Umbrella position={[5.3, 0, 4.4]} palette={UMBRELLA_PALETTES[2]} phase={1.7} stools={[C.cobalt, C.leaf]} reducedMotion={reducedMotion} />
      <Umbrella position={[8.6, 0, 2.4]} palette={UMBRELLA_PALETTES[1]} phase={3.1} scale={0.95} stools={[C.cobalt, "#2a9fd6", C.leaf]} reducedMotion={reducedMotion} />
      <Tree position={[-6.6, 0, 2.2]} />
      <Tree position={[7.4, 0, -0.6]} scale={1.15} />
      <StreetLamp position={[-7.6, 0, 5.4]} />
      {/* ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color={C.ground} roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 4.2]}>
        <planeGeometry args={[15, 5.6]} />
        <meshStandardMaterial color={C.paving} roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.06, 7.05]}>
        <boxGeometry args={[15, 0.12, 0.18]} />
        <meshStandardMaterial color="#8d8a84" roughness={1} />
      </mesh>
      <ContactShadows position={[0, 0.01, 2]} scale={22} blur={2.4} far={3.2} opacity={0.55} frames={1} resolution={512} />
    </group>
  );
}

export default function StorefrontScene({ active, reducedMotion, onReady, band }: Props) {
  const drag = useRef<Drag>({ target: 0, current: 0 });
  const pointerStart = useRef<{ x: number; rot: number } | null>(null);
  const [dpr, setDpr] = useState(1.5);

  const end = () => (pointerStart.current = null);
  return (
    <div
      className="absolute inset-0 cursor-grab active:cursor-grabbing"
      style={{ touchAction: "pan-y" }}
      onPointerDown={(e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        pointerStart.current = { x: e.clientX, rot: drag.current.target };
      }}
      onPointerMove={(e) => {
        const s = pointerStart.current;
        if (!s) return;
        drag.current.target = THREE.MathUtils.clamp(s.rot + (e.clientX - s.x) * 0.005, -0.85, 0.85);
      }}
      onPointerUp={end}
      onPointerCancel={end}
      onPointerLeave={end}
    >
      <Canvas
        dpr={dpr}
        frameloop={active ? (reducedMotion ? "demand" : "always") : "never"}
        camera={{ fov: 38, position: [0, 2.35, 14], near: 0.1, far: 90 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        aria-hidden
      >
        <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(Math.min(window.devicePixelRatio, 1.75))} />
        <color attach="background" args={[C.night]} />
        <fog attach="fog" args={[C.night, 20, 46]} />
        <hemisphereLight args={["#5d71c4", "#1d140a", 0.7]} />
        <directionalLight position={[-6, 10, 8]} intensity={0.55} color="#a9b8ff" />
        <pointLight position={[0, 1.5, 3.4]} color="#ffb565" intensity={9} distance={8} decay={1.6} />
        <Starfield />
        <Diorama drag={drag} reducedMotion={reducedMotion} onReady={onReady} band={band} />
      </Canvas>
    </div>
  );
}
