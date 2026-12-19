"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { menu } from "@/data/menu";
import { useIdle, usePrefersReducedMotion, useWebGL } from "@/lib/hooks";

const FlyingCupScene = dynamic(() => import("./three/FlyingCupScene"), { ssr: false });

const coffee = menu.find((m) => m.id === "cold-coffee")!;

/**
 * The 3D cup that stands in front of the sign in the hero and hops into the story section on scroll.
 * It positions itself on elements marked `data-cup-anchor="hero"` and `data-cup-anchor="story"`.
 * Without WebGL those anchors show a photo instead (see `.no-webgl` in globals.css).
 */
export function FlyingCup() {
  const webgl = useWebGL();
  const reduced = usePrefersReducedMotion();
  const idle = useIdle(1200);
  const [active, setActive] = useState(true);
  const onReady = useCallback(() => document.documentElement.classList.add("cup-ready"), []);

  // Only draw while the hero or the story section is on screen.
  useEffect(() => {
    const els = ["top", "story"].map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const seen = new Map<Element, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(e.target, e.isIntersecting);
        setActive([...seen.values()].some(Boolean));
      },
      { rootMargin: "100px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  if (!webgl || !idle) return null;
  return (
    <FlyingCupScene
      name="you"
      note="made with love"
      layers={coffee.layers!}
      active={active}
      reducedMotion={reduced}
      onReady={onReady}
    />
  );
}
