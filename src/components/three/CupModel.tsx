"use client";

import { useThree, useFrame } from "@react-three/fiber";
import { forwardRef, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { Layer } from "@/data/menu";
import { drawBand, layeredLiquidTexture } from "./textures";

export const H = 2.2;
const R0 = 0.58;
export const R1 = 0.84;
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

type CupModelProps = {
  name: string;
  note: string;
  layers: Layer[];
  /** Animate the liquid filling up whenever the drink changes. */
  pour?: boolean;
  onReady?: () => void;
};

/** The takeaway cup: liquid, handwritten band, clear shell, dome lid, straw and two flowers. Base at y=0. */
export const CupModel = forwardRef<THREE.Group, CupModelProps>(function CupModel(
  { name, note, layers, pour = false, onReady },
  ref,
) {
  const liquid = useRef<THREE.Mesh>(null);
  const fill = useRef(1);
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
    const liquidGeo = lathe(liquidPts, 0.04, top);
    const b0 = 0.92;
    const b1 = 1.47;
    const bandPts = [new THREE.Vector2(radiusAt(b0) + 0.012, b0), new THREE.Vector2(radiusAt(b1) + 0.012, b1)];
    const bandGeo = lathe(bandPts, b0, b1, -Math.PI);
    return { shell, liquid: liquidGeo, band: bandGeo };
  }, []);

  const liquidTex = useMemo(() => layeredLiquidTexture(layers), [layers]);
  useEffect(() => {
    fill.current = pour ? 0 : 1;
    invalidate();
    return () => liquidTex.dispose();
  }, [liquidTex, pour, invalidate]);

  useFrame((_, dt) => {
    const l = liquid.current;
    if (!l) return;
    if (fill.current < 1) {
      fill.current = Math.min(1, fill.current + dt * 1.8);
      l.scale.y = 0.08 + 0.92 * (1 - Math.pow(1 - fill.current, 3));
      invalidate();
    } else l.scale.y = 1;
  });

  return (
    <group ref={ref}>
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
  );
});
