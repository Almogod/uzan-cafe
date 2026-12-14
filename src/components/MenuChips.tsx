"use client";

import { useEffect, useRef, useState } from "react";

type Chip = { id: string; label: string };

/** Sticky category chips for the full menu: tap to jump, and the chip for the section in view lights up. */
export function MenuChips({ chips }: { chips: Chip[] }) {
  const [active, setActive] = useState(chips[0]?.id);
  const track = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const sections = chips
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => !!el);
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.3;
      let best: HTMLElement | null = null;
      let bestTop = -Infinity;
      for (const s of sections) {
        const r = s.getBoundingClientRect();
        // The section that most recently crossed the reading line, wherever its column is.
        if (r.top <= line && r.bottom > 120 && r.top > bestTop) {
          best = s;
          bestTop = r.top;
        }
      }
      if (best) setActive(best.id);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [chips]);

  // Keep the active chip visible in the scrolling row without moving the page.
  useEffect(() => {
    const el = track.current?.querySelector<HTMLElement>(`[data-chip="${active}"]`);
    const row = track.current;
    if (!el || !row) return;
    const left = el.offsetLeft - row.clientWidth / 2 + el.clientWidth / 2;
    row.scrollTo({ left, behavior: "smooth" });
  }, [active]);

  return (
    <nav
      aria-label="Menu categories"
      className="sticky top-[calc(4rem+env(safe-area-inset-top))] z-40 border-y border-white/8 bg-night/92 backdrop-blur-lg sm:top-[calc(4.5rem+env(safe-area-inset-top))]"
    >
      <ul ref={track} className="carousel-edge no-scrollbar flex gap-2 overflow-x-auto py-3">
        {chips.map((c) => (
          <li key={c.id} className="shrink-0">
            <a
              href={`#${c.id}`}
              data-chip={c.id}
              aria-current={active === c.id ? "true" : undefined}
              className={`inline-flex min-h-10 items-center rounded-full px-4 text-sm font-semibold transition ${
                active === c.id ? "bg-sign text-ink" : "bg-white/6 text-chalk/80 ring-1 ring-white/10 hover:text-chalk"
              }`}
            >
              {c.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
