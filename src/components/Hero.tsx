"use client";

import dynamic from "next/dynamic";
import { ArrowRight, Hand, MapPin, Star } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { useIdle, useInView, usePrefersReducedMotion, useWebGL } from "@/lib/hooks";
import { Picture } from "./Picture";

const StorefrontScene = dynamic(() => import("./three/StorefrontScene"), { ssr: false });

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const webgl = useWebGL();
  const reduced = usePrefersReducedMotion();
  const inView = useInView(ref, "0px");
  const idle = useIdle();
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setTimeout(() => setReady(true), 120), []);
  const content = useRef<HTMLDivElement>(null);
  const [band, setBand] = useState<{ top: number; bottom: number }>();

  // Tell the 3D camera how much room there is above the headline.
  useEffect(() => {
    const section = ref.current;
    const text = content.current;
    if (!section || !text) return;
    const measure = () => {
      const s = section.getBoundingClientRect();
      const t = text.getBoundingClientRect();
      const header = window.innerWidth < 640 ? 64 : 72;
      const next = { top: header / s.height, bottom: (t.top - s.top - 8) / s.height };
      setBand((b) => (b && Math.abs(b.top - next.top) < 0.005 && Math.abs(b.bottom - next.bottom) < 0.005 ? b : next));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(section);
    ro.observe(text);
    return () => ro.disconnect();
  }, []);

  return (
    <section
      id="top"
      ref={ref}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-night"
    >
      {/* Photo: shown when 3D isn't available, and while the scene loads on slow connections. */}
      <div
        className={`absolute inset-0 -z-20 transition-opacity duration-1000 ${ready ? "opacity-0" : "opacity-100"}`}
        aria-hidden={webgl !== false}
      >
        <Picture
          photo="golden-evening"
          alt="Cafe Uzan's storefront at dusk with the glowing yellow UZAN sign"
          sizes="100vw"
          priority
          className="h-full w-full"
          imgClassName="h-full w-full object-cover object-[50%_18%]"
        />
        <div className="absolute inset-0 bg-night/35" />
      </div>

      {webgl && idle && (
        <div className={`absolute inset-0 -z-10 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
          <StorefrontScene active={inView} reducedMotion={reduced} onReady={onReady} band={band} />
        </div>
      )}

      {/* Bottom gradient that carries the headline; the sign stays clear above it. */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-0 h-[62%] bg-gradient-to-t from-night via-night/85 to-transparent sm:h-[55%]"
        aria-hidden
      />

      <div
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-[62%] bg-gradient-to-r from-night/85 via-night/45 to-transparent lg:block"
        aria-hidden
      />

      <div className="container-x pointer-events-none relative pt-28 pb-8 sm:pb-16 lg:pb-20 [@media(max-height:520px)]:pt-20 [@media(max-height:520px)]:pb-6">
        <div ref={content} className="max-w-2xl [@media(max-height:520px)]:max-w-md">
          <p className="eyebrow pointer-events-auto flex items-center gap-2 text-sign">
            <span className="inline-block h-2 w-2 rounded-full bg-bloom shadow-[0_0_10px_#ff5c93]" aria-hidden />
            Uzan Bazar, Guwahati
          </p>
          <h1
            id="hero-title"
            className="mt-3 font-display text-[2.4rem] leading-[1.02] font-semibold tracking-tight text-balance text-chalk min-[400px]:text-5xl sm:text-6xl lg:text-7xl [@media(max-height:520px)]:text-4xl"
          >
            Where every cup begins <em className="text-sign not-italic sm:italic">a story.</em>
          </h1>
          <p className="mt-3 max-w-lg text-[0.98rem] leading-relaxed text-chalk/80 sm:mt-4 sm:text-lg [@media(max-height:520px)]:hidden">
            Matcha, coffee and shakes with your name and a little note on the cup, plus momos and comfort food, a
            short walk from the Brahmaputra.
          </p>
          <div className="pointer-events-auto mt-6 flex flex-wrap items-center gap-2.5 sm:mt-7 sm:gap-3 [@media(max-height:520px)]:mt-4">
            <a href="#menu" className="btn-sign max-[400px]:px-4 max-[400px]:text-sm">
              See the menu <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <a href={site.google.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost max-[400px]:px-4 max-[400px]:text-sm">
              <MapPin className="h-4 w-4" aria-hidden /> Directions
            </a>
          </div>
          <a
            href={site.google.reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto mt-5 inline-flex items-center gap-2 text-sm text-chalk/70 transition hover:text-chalk sm:mt-6 [@media(max-height:520px)]:mt-3"
          >
            <Star className="h-4 w-4 fill-sign text-sign" aria-hidden />
            <span>
              <strong className="font-semibold text-chalk">{site.google.rating}</strong> on Google ·{" "}
              {site.google.reviewCount} reviews
            </span>
          </a>
        </div>
      </div>

      {webgl && ready && (
        <p
          className="pointer-events-none absolute top-[5.25rem] right-5 hidden items-center gap-2 rounded-full border border-white/10 bg-night/50 px-4 py-2 text-xs text-chalk/70 backdrop-blur sm:flex lg:right-10 [@media(max-height:620px)]:hidden"
          aria-hidden
        >
          <Hand className="h-4 w-4" /> Drag to look around · tap the sign or an umbrella
        </p>
      )}
      <div className="umbrella-stripe absolute inset-x-0 bottom-0 h-1" aria-hidden />
    </section>
  );
}
