"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer } from "@react-three/drei";
import { useRef, type MutableRefObject } from "react";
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

function Cup({
  name,
  note,
  layers,
  drag,
  reducedMotion,
  onReady,
}: Omit<Props, "active"> & { drag: MutableRefObject<{ target: number; current: number }> }) {
  const group = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const g = group.current;
    if (!g) return;
    const d = drag.current;
    d.current += (d.target - d.current) * 0.1;
    const idle = reducedMotion ? 0 : Math.sin(clock.elapsedTime * 0.5) * 0.35;
    g.rotation.y = d.current + idle;
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.4} rotationIntensity={0.15} floatIntensity={0.35} floatingRange={[0, 0.12]}>
      <CupModel ref={group} name={name} note={note} layers={layers} pour={!reducedMotion} onReady={onReady} />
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
