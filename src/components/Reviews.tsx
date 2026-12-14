"use client";

import { ArrowUpRight, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { reviews } from "@/data/reviews";
import { site } from "@/data/site";
import { Reveal } from "./Reveal";
import { Stars } from "./Stars";

const CARD_TINTS = ["bg-chalk", "bg-sign", "bg-chalk", "bg-[#ffd6e4]", "bg-chalk", "bg-cobalt-soft"];

export function Reviews() {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      const card = el.firstElementChild as HTMLElement | null;
      const step = card ? card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0") : el.clientWidth;
      setActive(Math.min(reviews.length - 1, Math.round(el.scrollLeft / step)));
      setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const scrollTo = (i: number) => {
    const el = track.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (!el || !card) return;
    el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };
  const by = (dir: number) => scrollTo(Math.max(0, Math.min(reviews.length - 1, active + dir)));

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="section-y relative overflow-hidden bg-cobalt text-chalk">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background:radial-gradient(circle_at_1px_1px,#fff_1px,transparent_0)_0_0/22px_22px]"
        aria-hidden
      />
      <div className="container-x relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-sign">Reviews</p>
            <h2 id="reviews-title" className="h2 mt-3">
              People write back, too.
            </h2>
            <p className="mt-4 max-w-lg text-chalk/80">
              What guests say about the drinks, the notes and the people behind the counter.
            </p>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-5 lg:justify-self-end">
            <a
              href={site.google.reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-5 rounded-3xl bg-night/25 p-5 ring-1 ring-white/15 transition hover:bg-night/35"
            >
              <span className="font-display text-6xl leading-none font-semibold text-sign sm:text-7xl">
                {site.google.rating}
              </span>
              <span>
                <span className="block text-sign">
                  <Stars rating={site.google.rating} className="h-5 w-5" />
                </span>
                <span className="mt-1 block text-sm text-chalk/85">
                  on Google from {site.google.reviewCount} reviews
                </span>
                <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold underline decoration-sign underline-offset-4">
                  Read all reviews <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
                </span>
              </span>
            </a>
          </Reveal>
        </div>
      </div>

      <div className="relative mt-10" role="region" aria-roledescription="carousel" aria-label="Guest reviews">
        <ul
          ref={track}
          className="carousel-edge no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-4 sm:gap-5"
          tabIndex={0}
          aria-label="Reviews, scroll sideways for more"
        >
          {reviews.map((r, i) => (
            <li
              key={r.name}
              className={`flex w-[84%] max-w-[23rem] shrink-0 snap-start flex-col rounded-[1.6rem] p-6 text-ink shadow-[0_24px_50px_-26px_rgba(0,0,0,0.6)] sm:w-[22rem] sm:p-7 ${CARD_TINTS[i % CARD_TINTS.length]}`}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${reviews.length}`}
            >
              <Quote className="h-7 w-7 text-ink/25" aria-hidden />
              <p className="mt-3 flex-1 text-[1.05rem] leading-relaxed">“{r.text}”</p>
              <div className="mt-6 flex items-end justify-between gap-3">
                <span className="font-hand text-3xl leading-none">{r.name}</span>
                <span className="text-right text-xs text-ink/60">
                  <span className="block text-sign-deep">
                    <Stars rating={r.rating} className="h-3.5 w-3.5" />
                  </span>
                  Google review
                </span>
              </div>
            </li>
          ))}
        </ul>

        <div className="container-x mt-4 flex items-center justify-between gap-4">
          <div className="flex gap-1.5" aria-hidden>
            {reviews.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all ${i === active ? "w-6 bg-sign" : "w-1.5 bg-white/35"}`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => by(-1)}
              disabled={edges.start}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/12 ring-1 ring-white/20 transition hover:bg-white/20 disabled:opacity-35"
              aria-label="Previous review"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => by(1)}
              disabled={edges.end}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/12 ring-1 ring-white/20 transition hover:bg-white/20 disabled:opacity-35"
              aria-label="Next review"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
