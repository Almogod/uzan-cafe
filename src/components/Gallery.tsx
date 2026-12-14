"use client";

import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { gallery } from "@/data/gallery";
import { site } from "@/data/site";
import { Picture, imageMeta, imageSrc } from "./Picture";
import { Reveal } from "./Reveal";

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<number | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);

  const go = useCallback((dir: number) => {
    setIndex((i) => (i === null ? i : (i + dir + gallery.length) % gallery.length));
  }, []);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (index !== null && !d.open) d.showModal();
    if (index === null && d.open) d.close();
  }, [index]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, go]);

  const current = index === null ? null : gallery[index];
  const meta = current ? imageMeta(current.photo) : null;

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section-y bg-night-2 text-chalk">
      <div className="container-x">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <p className="eyebrow text-bloom">Gallery</p>
            <h2 id="gallery-title" className="h2 mt-3">
              Evenings at Uzan.
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-chalk/70 underline decoration-sign/60 underline-offset-4 hover:text-chalk"
            >
              More on Instagram {site.instagramHandle}
            </a>
          </Reveal>
        </div>

        <ul className="mt-10 columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4">
          {gallery.map((g, i) => (
            <li key={g.photo} className="mb-3 break-inside-avoid sm:mb-4">
              <Reveal delay={(i % 4) * 60}>
                <button
                  type="button"
                  onClick={(e) => {
                    opener.current = e.currentTarget;
                    setIndex(i);
                  }}
                  className="group relative block w-full overflow-hidden rounded-2xl text-left"
                  aria-label={`Open photo: ${g.caption}`}
                >
                  <Picture
                    photo={g.photo}
                    alt={g.alt}
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                    className="w-full"
                    imgClassName="h-auto w-full transition duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/70 to-transparent p-2.5 pt-8 sm:p-3 sm:pt-10">
                    <span className="font-hand text-base leading-tight text-chalk sm:text-xl">{g.caption}</span>
                    <Expand className="h-4 w-4 shrink-0 text-chalk/80 opacity-0 transition group-hover:opacity-100" aria-hidden />
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialog}
        onClose={() => {
          setIndex(null);
          opener.current?.focus();
        }}
        onClick={(e) => e.target === dialog.current && setIndex(null)}
        aria-label="Photo viewer"
        className="m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-black/90 backdrop:backdrop-blur-sm"
      >
        {current && meta && (
          <div
            className="flex h-full w-full flex-col items-center justify-center gap-4 p-4 sm:p-10"
            onClick={(e) => e.target === e.currentTarget && setIndex(null)}
            onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touch.current === null) return;
              const dx = e.changedTouches[0].clientX - touch.current;
              if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
              touch.current = null;
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={current.photo}
              src={imageSrc(current.photo, 1600)}
              width={meta.width}
              height={meta.height}
              alt={current.alt}
              className="max-h-[80svh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
            />
            <p className="text-center font-hand text-2xl text-chalk">
              {current.caption}
              <span className="ml-3 font-sans text-sm text-chalk/50">
                {(index ?? 0) + 1} / {gallery.length}
              </span>
              {current.credit && (
                <span className="mt-1 block font-sans text-xs text-chalk/55">
                  Photo by {current.credit}, shared on Google Maps
                </span>
              )}
            </p>
            <button
              type="button"
              onClick={() => setIndex(null)}
              className="absolute top-[max(1rem,env(safe-area-inset-top))] right-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-chalk hover:bg-white/20"
              aria-label="Close"
            >
              <X className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={() => go(-1)}
              className="absolute top-1/2 left-2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-chalk hover:bg-white/20 sm:left-6"
              aria-label="Previous photo"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="absolute top-1/2 right-2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-chalk hover:bg-white/20 sm:right-6"
              aria-label="Next photo"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}
