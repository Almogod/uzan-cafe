"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";
import type { Layer } from "@/data/menu";
import { drawBand, layeredLiquidTexture } from "./textures";

type Props = {
  name: string;
  note: string;
  layers: Layer[];
  active: boolean;
  reducedMotion: boolean;
  onReady?: () => void;
};

const H = 2.2;
const R0 = 0.58;
const R1 = 0.84;
const radiusAt = (y: number) => R0 + (R1 - R0) * (y / H);

/** Lathe with v mapped to height, so gradients follow the liquid level. */
function lathe(points: THREE.Vector2[], y0: number, y1: number, phiStart = 0) {
  const g = new THREE.LatheGeometry(points, 64, phiStart, Math.PI * 2);
  const pos = g.attributes.position;
  const uv = g.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setY(i, (pos.getY(i) - y0) / (y1 - y0));
  uv.needsUpdate = true;
  return g;
}

function useBandTexture(name: string, note: string) {
  const [family, setFamily] = useState<string | null>(null);
  const { invalidate } = useThree();
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 2048;
    c.height = 300;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, []);

  useEffect(() => {
    const css = getComputedStyle(document.documentElement).getPropertyValue("--font-caveat").trim() || "cursive";
    document.fonts
      .load(`700 120px ${css}`)
      .catch(() => undefined)
      .then(() => setFamily(css));
  }, []);

  useEffect(() => {
    if (!family) return;
    drawBand((tex.image as HTMLCanvasElement).getContext("2d")!, name, note, family);
    tex.needsUpdate = true;
    invalidate();
  }, [family, name, note, tex, invalidate]);

  return { tex, ready: family !== null };
}

function Flower({ angle, color, y = 1.62, tilt = 0.25 }: { angle: number; color: string; y?: number; tilt?: number }) {
  const r = radiusAt(y) + 0.06;
  return (
    <group position={[Math.sin(angle) * r, 0, Math.cos(angle) * r]} rotation={[0, angle, tilt]}>
      <mesh position={[0, y - 0.55, 0]}>
        <cylinderGeometry args={[0.018, 0.018, 1.25, 6]} />
        <meshStandardMaterial color="#3f7d3a" />
      </mesh>
      <group position={[0, y + 0.1, 0.05]} rotation={[0.5, 0, 0]}>
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 0.12, Math.sin(a) * 0.12, 0]} rotation={[0, 0, a]} scale={[1.6, 0.6, 0.35]}>
              <sphereGeometry args={[0.07, 10, 8]} />
              <meshStandardMaterial color={color} roughness={0.6} />
            </mesh>
          );
        })}
        <mesh>
          <sphereGeometry args={[0.06, 12, 10]} />
          <meshStandardMaterial color="#ffd23f" roughness={0.6} />
        </mesh>
      </group>
    </group>
  );
}

function Cup({
  name,
  note,
  layers,
  drag,
  reducedMotion,
  onReady,
}: Omit<Props, "active"> & { drag: MutableRefObject<{ target: number; current: number }> }) {
  const group = useRef<THREE.Group>(null);
  const liquid = useRef<THREE.Mesh>(null);
  const pour = useRef(1);
  const { invalidate } = useThree();
  const { tex: band, ready } = useBandTexture(name, note);

  useEffect(() => {
    if (ready) onReady?.();
  }, [ready, onReady]);

  const geos = useMemo(() => {
    const shell = lathe(
      [new THREE.Vector2(0, 0), new THREE.Vector2(R0, 0), new THREE.Vector2(R0 + 0.01, 0.03), new THREE.Vector2(R1, H)],
      0,
      H,
    );
    const top = 1.95;
    const ins = 0.03;
    const liquidPts = [new THREE.Vector2(0, 0.04), new THREE.Vector2(radiusAt(0.04) - ins, 0.04)];
    for (let i = 1; i <= 12; i++) {
      const y = 0.04 + ((top - 0.04) * i) / 12;
      liquidPts.push(new THREE.Vector2(radiusAt(y) - ins, y));
    }
    liquidPts.push(new THREE.Vector2(0, top));
    const liquid = lathe(liquidPts, 0.04, top);
    const b0 = 0.92;
    const b1 = 1.47;
    const bandPts = [new THREE.Vector2(radiusAt(b0) + 0.012, b0), new THREE.Vector2(radiusAt(b1) + 0.012, b1)];
    const bandGeo = lathe(bandPts, b0, b1, -Math.PI);
    return { shell, liquid, band: bandGeo };
  }, []);

  const liquidTex = useMemo(() => layeredLiquidTexture(layers), [layers]);
  useEffect(() => {
    pour.current = reducedMotion ? 1 : 0;
    invalidate();
    return () => liquidTex.dispose();
  }, [liquidTex, reducedMotion, invalidate]);

  useFrame(({ clock }, dt) => {
    const g = group.current;
    if (!g) return;
    const d = drag.current;
    d.current += (d.target - d.current) * 0.1;
    const idle = reducedMotion ? 0 : Math.sin(clock.elapsedTime * 0.5) * 0.35;
    g.rotation.y = d.current + idle;
    if (pour.current < 1 && liquid.current) {
      pour.current = Math.min(1, pour.current + dt * 1.8);
      const e = 1 - Math.pow(1 - pour.current, 3);
      liquid.current.scale.y = 0.08 + 0.92 * e;
      invalidate();
    } else if (liquid.current) liquid.current.scale.y = 1;
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.4} rotationIntensity={0.15} floatIntensity={0.35} floatingRange={[0, 0.12]}>
      <group ref={group}>
        <mesh ref={liquid} geometry={geos.liquid}>
          <meshStandardMaterial map={liquidTex} roughness={0.35} />
        </mesh>
        <mesh geometry={geos.band}>
          <meshStandardMaterial map={band} roughness={0.95} side={THREE.DoubleSide} />
        </mesh>
        <mesh geometry={geos.shell} renderOrder={2}>
          <meshPhysicalMaterial
            color="#ffffff"
            transparent
            opacity={0.22}
            roughness={0.04}
            metalness={0}
            clearcoat={1}
            clearcoatRoughness={0.05}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
        {/* dome lid */}
        <mesh position={[0, H + 0.03, 0]} scale={[1, 0.72, 1]} renderOrder={3}>
          <sphereGeometry args={[R1 + 0.03, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshPhysicalMaterial color="#ffffff" transparent opacity={0.16} roughness={0.03} clearcoat={1} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
        <mesh position={[0, H + 0.03, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[R1 + 0.04, 0.03, 10, 64]} />
          <meshPhysicalMaterial color="#ffffff" transparent opacity={0.5} roughness={0.1} />
        </mesh>
        <mesh position={[0.14, 2.35, -0.05]} rotation={[0.05, 0, -0.07]}>
          <cylinderGeometry args={[0.055, 0.055, 3.1, 14]} />
          <meshStandardMaterial color="#121212" roughness={0.4} />
        </mesh>
        <Flower angle={1.5} color="#ff5c93" />
        <Flower angle={1.68} color="#f7a6c4" y={1.45} tilt={0.4} />
      </group>
    </Float>
  );
}

export default function CupScene({ name, note, layers, active, reducedMotion, onReady }: Props) {
  const drag = useRef({ target: 0, current: 0 });
  const start = useRef<{ x: number; rot: number } | null>(null);
  const end = () => (start.current = null);
  return (
    <div
      className="absolute inset-0 cursor-grab active:cursor-grabbing"
      style={{ touchAction: "pan-y" }}
      onPointerDown={(e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        start.current = { x: e.clientX, rot: drag.current.target };
      }}
      onPointerMove={(e) => {
        if (start.current) drag.current.target = start.current.rot + (e.clientX - start.current.x) * 0.012;
      }}
      onPointerUp={end}
      onPointerCancel={end}
      onPointerLeave={end}
    >
      <Canvas
        dpr={[1, 1.75]}
        frameloop={active ? (reducedMotion ? "demand" : "always") : "never"}
        camera={{ fov: 30, position: [0, 1.85, 6.4], near: 0.1, far: 50 }}
        gl={{ antialias: true, alpha: true }}
        onCreated={({ camera }) => camera.lookAt(0, 1.5, 0)}
        aria-hidden
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 5, 4]} intensity={1.6} color="#fff4e0" />
        <directionalLight position={[-4, 2, -3]} intensity={0.8} color="#ff9cc0" />
        <Environment resolution={64}>
          <Lightformer intensity={2.2} position={[0, 4, 4]} scale={[6, 1.5, 1]} />
          <Lightformer intensity={1.2} position={[-4, 1, 2]} rotation-y={Math.PI / 2} scale={[4, 3, 1]} color="#dbe5ff" />
          <Lightformer intensity={1} position={[4, 1, -2]} rotation-y={-Math.PI / 2} scale={[4, 3, 1]} color="#ffd23f" />
        </Environment>
        <Cup name={name} note={note} layers={layers} drag={drag} reducedMotion={reducedMotion} onReady={onReady} />
        <mesh position={[0, -0.06, 0]}>
          <cylinderGeometry args={[1.75, 1.75, 0.1, 64]} />
          <meshStandardMaterial color="#2b7bb9" roughness={0.55} />
        </mesh>
        <ContactShadows position={[0, 0.0, 0]} scale={4} blur={2.2} far={2.5} opacity={0.45} frames={1} />
      </Canvas>
    </div>
  );
}
