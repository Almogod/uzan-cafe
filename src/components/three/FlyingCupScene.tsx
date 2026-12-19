"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useCallback, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { Layer } from "@/data/menu";
import { CupModel } from "./CupModel";

type Props = {
  name: string;
  note: string;
  layers: Layer[];
  active: boolean;
  reducedMotion: boolean;
  onReady?: () => void;
};

const FOV = 18;
const DIST = 30;
/** Model height from base to straw tip: an anchor box this tall holds the whole cup. */
const MODEL_H = 3.9;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
function easeOutBounce(t: number) {
  const n = 7.5625;
  const d = 2.75;
  if (t < 1 / d) return n * t * t;
  if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75;
  if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375;
  return n * (t -= 2.625 / d) * t + 0.984375;
}

function shadowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(0,0,0,0.55)");
  g.addColorStop(0.5, "rgba(0,0,0,0.22)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

type Box = { x: number; bottom: number; h: number };

function readAnchor(name: string): Box | null {
  const el = document.querySelector<HTMLElement>(`[data-cup-anchor="${name}"]`);
  if (!el) return null;
  const r = el.getBoundingClientRect();
  if (r.height < 2) return null;
  return { x: r.left + r.width / 2, bottom: r.bottom, h: r.height };
}

/**
 * Places the cup over the page. It stands on the hero's anchor; as the visitor scrolls it hops,
 * spins once and lands on the story section's anchor, then scrolls away with that section.
 */
function Rig({ name, note, layers, reducedMotion, onReady }: Omit<Props, "active">) {
  const cup = useRef<THREE.Group>(null);
  const holder = useRef<THREE.Group>(null);
  const shadow = useRef<THREE.Mesh>(null);
  const shadowMat = useRef<THREE.MeshBasicMaterial>(null);
  const progress = useRef<number | null>(null);
  const intro = useRef(reducedMotion ? 1 : 0);
  const pointer = useRef({ x: 0, y: 0, sx: 0, sy: 0 });
  // Stay hidden until the band's handwriting font is in, then make the entrance.
  const ready = useRef(false);
  const handleReady = useCallback(() => {
    ready.current = true;
    onReady?.();
  }, [onReady]);
  const { size } = useThree();
  const shadowTex = useMemo(shadowTexture, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.current.x = e.clientX / window.innerWidth - 0.5;
      pointer.current.y = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      shadowTex.dispose();
    };
  }, [shadowTex]);

  useFrame(({ clock }, rawDt) => {
    // A long frame (tab switch, slow device) shouldn't skip the motion.
    const dt = Math.min(rawDt, 1 / 30);
    const c = cup.current;
    const hold = holder.current;
    const sh = shadow.current;
    if (!c || !hold || !sh) return;
    const hero = readAnchor("hero");
    const story = readAnchor("story");
    const vh = size.height;
    const vw = size.width;
    if ((!hero && !story) || !ready.current) {
      hold.visible = sh.visible = false;
      return;
    }
    hold.visible = sh.visible = true;
    const a = hero ?? story!;
    const b = story ?? hero!;

    // Scroll progress: 0 at the top of the page, 1 once the story anchor reaches mid-screen.
    const storyCenterDoc = b.bottom - b.h / 2 + window.scrollY;
    const travel = storyCenterDoc - vh * 0.55;
    const target = travel > 1 ? clamp01(window.scrollY / travel) : 1;
    if (progress.current === null || reducedMotion) progress.current = target;
    else progress.current += (target - progress.current) * (1 - Math.exp(-dt * 7));
    const p = progress.current;

    // Where the cup's base sits, in screen pixels.
    let e: number;
    let lift = 0;
    let spin = 0;
    let lean = 0;
    let stretch = 1;
    if (reducedMotion) {
      e = p < 0.5 ? 0 : 1;
    } else {
      e = easeInOut(p);
      const arc = Math.sin(Math.PI * p);
      lift = arc * Math.min(vh * 0.16, 150);
      spin = Math.PI * 2 * e;
      lean = arc * 0.28 * Math.sign(b.x - a.x || 1);
      stretch = 1 + arc * 0.07;
    }
    const x = a.x + (b.x - a.x) * e;
    const bottom = a.bottom + (b.bottom - a.bottom) * e;
    const h = a.h + (b.h - a.h) * e;

    // Entrance: the cup drops in from above and bounces onto its spot.
    let drop = 0;
    if (intro.current < 1) {
      if (p > 0.05) intro.current = 1;
      else {
        intro.current = Math.min(1, intro.current + dt / 1.15);
        drop = (1 - easeOutBounce(intro.current)) * (bottom + 40);
      }
    }

    const k = (2 * DIST * Math.tan(THREE.MathUtils.degToRad(FOV / 2))) / vh; // world units per pixel
    const scale = (h * k) / MODEL_H;
    const wx = (x - vw / 2) * k;
    const wy = (vh / 2 - bottom) * k;

    const ptr = pointer.current;
    ptr.sx += (ptr.x - ptr.sx) * Math.min(1, dt * 4);
    ptr.sy += (ptr.y - ptr.sy) * Math.min(1, dt * 4);
    const t = clock.elapsedTime;
    const rest = reducedMotion ? 0 : 1 - Math.sin(Math.PI * p);

    hold.position.set(wx, wy + (lift + drop) * k, 0);
    hold.scale.set(scale / Math.sqrt(stretch), scale * stretch, scale / Math.sqrt(stretch));
    hold.rotation.set(0.1 + ptr.sy * 0.12 * rest, 0, -lean);
    c.rotation.y = -0.3 + spin + rest * (Math.sin(t * 0.6) * 0.22 + ptr.sx * 0.7) + (1 - intro.current) * 3;
    c.position.y = rest * Math.sin(t * 1.3) * 0.04;

    // Soft contact shadow stays on the ground and fades while the cup is in the air.
    const air = Math.min(1, (lift + drop) / 140);
    sh.position.set(wx, wy, -0.5);
    sh.scale.set(scale * 2.3 * (1 - air * 0.35), scale * 0.42 * (1 - air * 0.35), 1);
    if (shadowMat.current) shadowMat.current.opacity = 0.7 * (1 - air) * (hero && e < 0.5 ? 0.6 : 1);
  });

  return (
    <>
      <mesh ref={shadow} renderOrder={-1}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial ref={shadowMat} map={shadowTex} transparent depthWrite={false} />
      </mesh>
      <group ref={holder}>
        <group ref={cup}>
          <CupModel name={name} note={note} layers={layers} onReady={handleReady} />
        </group>
      </group>
    </>
  );
}

export default function FlyingCupScene({ active, ...props }: Props) {
  return (
    <div className="pointer-events-none fixed inset-0 z-30" aria-hidden>
    <Canvas
      // The canvas covers the page: it must never catch taps or clicks meant for the content below.
      style={{ pointerEvents: "none" }}
      events={undefined}
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ fov: FOV, position: [0, 0, DIST], near: 1, far: 100 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.55} />
      {/* Warm key from above right, the sign's yellow as a rim from behind, a cool fill from the left. */}
      <directionalLight position={[4, 6, 6]} intensity={1.9} color="#ffe2b8" />
      <directionalLight position={[0, 5, -6]} intensity={1.6} color="#ffd23f" />
      <directionalLight position={[-6, 1, 3]} intensity={0.55} color="#b9c8ff" />
      <Environment resolution={64}>
        <Lightformer intensity={2.4} position={[0, 4, 5]} scale={[8, 1.5, 1]} />
        <Lightformer intensity={1.4} position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[4, 3, 1]} color="#dbe5ff" />
        <Lightformer intensity={1.4} position={[5, 2, -3]} rotation-y={-Math.PI / 2} scale={[4, 3, 1]} color="#ffd23f" />
      </Environment>
      <Rig {...props} />
    </Canvas>
    </div>
  );
}
