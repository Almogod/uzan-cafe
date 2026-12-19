"use client";

import { ArrowRight, MapPin, Star } from "lucide-react";
import { useEffect, useRef } from "react";
import { menu } from "@/data/menu";
import { site } from "@/data/site";
import { Picture } from "./Picture";
import { OpenBadge } from "./Visit";

/**
 * The real storefront at dusk, with the 3D cup (see FlyingCup) standing in front of it.
 * The cup is drawn on its own layer and positioned on the `data-cup-anchor="hero"` box below.
 */
export function Hero() {
  const photo = useRef<HTMLDivElement>(null);

  // Gentle parallax: the photo drifts slower than the page, so the cup seems to stand in front of it.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      if (photo.current && y < window.innerHeight * 1.2) photo.current.style.transform = `translate3d(0, ${y * 0.35}px, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-night text-chalk wide:justify-end"
    >
      {/* Phones: the photo fills the top two thirds, small enough that the whole sign fits across. */}
      <div
        ref={photo}
        className="absolute inset-x-0 top-0 -z-20 h-[68svh] will-change-transform [mask-image:linear-gradient(to_bottom,black_72%,transparent)] wide:inset-0 wide:h-auto wide:[mask-image:none]"
        aria-hidden
      >
        <div className="hero-settle h-full w-full">
          <Picture
            photo="golden-evening"
            alt=""
            sizes="100vw"
            priority
            className="h-full w-full"
            imgClassName="h-full w-full object-cover object-[50%_30%] [filter:saturate(1.08)_contrast(1.06)] wide:object-[50%_88%]"
          />
        </div>
      </div>

      {/* Grade: a vignette, a deep fade for the words, and fine grain so the photo reads as print, not screen. */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(120%_85%_at_50%_30%,transparent_35%,rgba(10,15,31,0.7)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-night via-night/80 to-transparent wide:h-[58%]" />
        <div className="absolute inset-y-0 left-0 hidden w-[60%] bg-gradient-to-r from-night/80 via-night/35 to-transparent wide:block" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-night/70 to-transparent" />
        <div className="grain absolute inset-0 opacity-[0.07] mix-blend-overlay" />
      </div>

      {/* Phones and portrait tablets: the sign gets the top of the screen. */}
      <div className="min-h-[30svh] flex-1 wide:hidden" aria-hidden />

      {/* The signature cup, small, on its own card: a product shot rather than a centrepiece. */}
      <div className="container-x relative flex justify-end pb-7 wide:pointer-events-none wide:absolute wide:inset-0 wide:block wide:pb-0">
        <SignatureCard />
      </div>

      <div className="container-x relative pb-8 sm:pb-12 wide:pb-16 lg:pb-20">
        <div className="max-w-2xl wide:max-w-[min(40rem,56vw)] lg:max-w-[46rem]">
          <p
            className="rise flex items-center gap-3 text-[0.7rem] font-semibold tracking-[0.32em] text-chalk/75 uppercase"
            style={{ ["--rise-delay" as string]: "300ms" }}
          >
            <span className="h-px w-8 bg-sign" aria-hidden />
            Café · Uzan Bazar, Guwahati
          </p>
          <h1
            id="hero-title"
            className="rise mt-4 font-display text-[2.55rem] leading-[1] font-semibold tracking-tight text-balance min-[400px]:text-5xl sm:text-6xl lg:text-[4.6rem] xl:text-[5rem] [@media(max-height:520px)]:text-4xl"
            style={{ ["--rise-delay" as string]: "420ms" }}
          >
            Where every cup begins <em className="font-medium text-sign italic">a story.</em>
          </h1>
          <p
            className="rise mt-5 hidden max-w-md text-lg leading-relaxed text-chalk/75 sm:block [@media(max-height:620px)]:hidden [@media(min-aspect-ratio:5/4)_and_(max-aspect-ratio:3/2)]:hidden"
            style={{ ["--rise-delay" as string]: "540ms" }}
          >
            Matcha, coffee and shakes with your name and a little note on the cup. Momos and comfort food, a short
            walk from the Brahmaputra.
          </p>
          <div
            className="rise mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3 [@media(max-height:520px)]:mt-4"
            style={{ ["--rise-delay" as string]: "640ms" }}
          >
            <a href="#menu" className="btn-sign max-[400px]:px-4 max-[400px]:text-sm">
              See the menu <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
            <a
              href={site.google.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost max-[400px]:px-4 max-[400px]:text-sm"
            >
              <MapPin className="h-4 w-4" aria-hidden /> Directions
            </a>
          </div>
          <div
            className="rise mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 sm:mt-7 [@media(max-height:520px)]:mt-3"
            style={{ ["--rise-delay" as string]: "740ms" }}
          >
            <a
              href={site.google.reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-chalk/70 transition hover:text-chalk"
            >
              <Star className="h-4 w-4 fill-sign text-sign" aria-hidden />
              <span>
                <strong className="font-semibold text-chalk">{site.google.rating}</strong> on Google ·{" "}
                {site.google.reviewCount} reviews
              </span>
            </a>
            <OpenBadge tone="dark" className="!py-1 text-xs" />
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.62rem] font-semibold tracking-[0.3em] text-chalk/55 uppercase wide:flex [@media(max-height:620px)]:hidden"
        aria-hidden
      >
        Scroll
        <span className="relative block h-10 w-px overflow-hidden bg-chalk/20">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-sign motion-safe:animate-[scroll-cue_2.2s_cubic-bezier(.6,0,.2,1)_infinite]" />
        </span>
      </div>
      <div className="umbrella-stripe absolute inset-x-0 bottom-0 h-1" aria-hidden />
    </section>
  );
}

const coffee = menu.find((m) => m.id === "cold-coffee")!;

/** A frosted card for the best seller. The 3D cup stands in its left corner and rises out of the top edge. */
function SignatureCard() {
  return (
    <a
      href="/menu/#coffee"
      className="rise group pointer-events-auto relative flex w-[17.25rem] items-center gap-3 rounded-2xl bg-night/55 py-3 pr-3 pl-[5.6rem] ring-1 ring-white/12 backdrop-blur-md transition hover:bg-night/70 hover:ring-sign/40 sm:w-[18rem] sm:pl-[6.3rem] wide:absolute wide:right-28 wide:bottom-[13%] [@media(max-height:520px)]:hidden"
      style={{ ["--rise-delay" as string]: "900ms" }}
    >
      <span
        data-cup-anchor="hero"
        className="absolute bottom-2 left-2.5 h-[8.75rem] w-[4.75rem] sm:h-[10rem] sm:w-[5.4rem]"
        aria-hidden
      >
        {/* A coaster: the cup stands on it, and it stays behind when the cup hops away. */}
        <span className="absolute inset-x-0.5 -bottom-0.5 h-3 rounded-[50%] bg-white/10 ring-1 ring-white/20" />
        <CupStandIn variant="thumb" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[0.62rem] font-semibold tracking-[0.22em] text-sign uppercase">{coffee.tag}</span>
        <span className="mt-0.5 block font-display text-lg leading-tight text-chalk sm:text-xl">{coffee.name}</span>
        <span className="mt-0.5 block text-xs text-chalk/65">₹{coffee.price} · with your name</span>
      </span>
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/8 text-chalk/80 transition group-hover:translate-x-0.5 group-hover:bg-sign group-hover:text-ink">
        <ArrowRight className="h-4 w-4" aria-hidden />
      </span>
    </a>
  );
}

/** Shown in the cup's place only where the 3D cup can't run. */
export function CupStandIn({ variant = "print" }: { variant?: "print" | "thumb" }) {
  if (variant === "thumb")
    return (
      <span data-cup-fallback className="absolute inset-x-0 bottom-0 top-[38%] overflow-hidden rounded-xl ring-1 ring-white/15">
        <Picture
          photo="cold-coffee-cups"
          alt=""
          sizes="96px"
          className="h-full w-full"
          imgClassName="h-full w-full object-cover object-[28%_40%]"
        />
      </span>
    );
  return (
    <div data-cup-fallback className="absolute bottom-0 left-1/2 w-[clamp(8.5rem,38vw,12rem)] -translate-x-1/2">
      <figure className="relative mx-auto w-full rotate-3 rounded-md bg-white p-2 pb-8 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.7)]">
        <Picture
          photo="cup-gorgeous"
          alt="An iced drink with “hello gorgeous” written on its band"
          sizes="200px"
          className="aspect-[4/5] overflow-hidden"
          imgClassName="h-full w-full object-cover"
        />
        <figcaption className="absolute inset-x-0 bottom-1.5 text-center font-hand text-lg text-ink/80">hello gorgeous</figcaption>
      </figure>
    </div>
  );
}
