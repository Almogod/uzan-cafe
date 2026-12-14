"use client";

import dynamic from "next/dynamic";
import { Hand, RefreshCw } from "lucide-react";
import { useCallback, useId, useRef, useState } from "react";
import { cupDrinks } from "@/data/menu";
import { useInView, usePrefersReducedMotion, useWebGL } from "@/lib/hooks";
import { Picture } from "./Picture";
import { Reveal } from "./Reveal";

const CupScene = dynamic(() => import("./three/CupScene"), { ssr: false });

const NOTES = ["you look gorgeous", "pretty you", "stay sweet", "made with love", "you're the best part", "smile, it suits you"];

const PRINTS = [
  { photo: "cup-mousumi", caption: "Mousumi", rotate: "-4deg" },
  { photo: "cup-joy", caption: "Joy", rotate: "3deg" },
  { photo: "cup-gorgeous", caption: "hello gorgeous", rotate: "2deg" },
  { photo: "cup-palash", caption: "Palash · pretty you", rotate: "-3deg" },
];

export function Moments() {
  const stage = useRef<HTMLDivElement>(null);
  const near = useInView(stage, "400px");
  const visible = useInView(stage, "0px");
  const webgl = useWebGL();
  const reduced = usePrefersReducedMotion();
  const [name, setName] = useState("");
  const [noteIndex, setNoteIndex] = useState(0);
  const [drink, setDrink] = useState(cupDrinks[0].id);
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const inputId = useId();
  const layers = cupDrinks.find((d) => d.id === drink)!.layers!;

  return (
    <section id="moments" aria-labelledby="moments-title" className="paper section-y relative overflow-hidden text-ink">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:col-span-6">
            <Reveal>
              <p className="eyebrow text-bloom-deep">Special moments</p>
              <h2 id="moments-title" className="h2 mt-3 max-w-xl">
                A name, a note, a cup worth keeping.
              </h2>
              <p className="mt-5 max-w-lg text-[1.05rem] leading-relaxed text-ink/75">
                Before your drink leaves the counter, someone writes your name on a strip of tape, adds a line just for
                you and tucks in a fresh flower. Try it here, then come and get the real one.
              </p>
            </Reveal>

            <Reveal delay={100} className="mt-8">
              <div className="overflow-hidden rounded-[1.75rem] bg-[radial-gradient(circle_at_50%_30%,#fffaf0,#efe0c2)] shadow-[0_30px_60px_-34px_rgba(60,40,10,0.55)] ring-1 ring-ink/5">
                <div ref={stage} className="relative aspect-[5/4] w-full sm:aspect-[16/11]">
                  {webgl && near && (
                    <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
                      <CupScene
                        name={name}
                        note={NOTES[noteIndex]}
                        layers={layers}
                        active={visible}
                        reducedMotion={reduced}
                        onReady={onReady}
                      />
                    </div>
                  )}
                  {(webgl === false || !ready) && (
                    <Picture
                      photo="cup-gorgeous"
                      alt="A mango matcha with 'hello gorgeous' handwritten on its band"
                      sizes="(min-width: 1024px) 45vw, 100vw"
                      className={`absolute inset-0 transition-opacity duration-700 ${webgl && near ? "opacity-0" : "opacity-100"}`}
                      imgClassName="h-full w-full object-cover object-[50%_45%]"
                    />
                  )}
                  {webgl && ready && (
                    <span className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1.5 text-xs text-ink/70 backdrop-blur">
                      <Hand className="h-3.5 w-3.5" aria-hidden /> Drag to turn
                    </span>
                  )}
                </div>

                <div className="space-y-4 border-t border-ink/8 bg-white/60 p-4 sm:p-5">
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <label htmlFor={inputId} className="sr-only">
                      Your name
                    </label>
                    <input
                      id={inputId}
                      value={name}
                      onChange={(e) => setName(e.target.value.slice(0, 14))}
                      placeholder="Write your name"
                      autoComplete="given-name"
                      maxLength={14}
                      className="min-h-12 w-full flex-1 rounded-full border border-ink/15 bg-white px-5 font-hand text-2xl text-ink placeholder:text-ink/40 focus:border-cobalt focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setNoteIndex((i) => (i + 1) % NOTES.length)}
                      className="btn-outline-ink shrink-0"
                    >
                      <RefreshCw className="h-4 w-4" aria-hidden /> New note
                    </button>
                  </div>
                  <fieldset className="min-w-0">
                    <legend className="sr-only">Pick a drink</legend>
                    <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
                      {cupDrinks.map((d) => (
                        <label
                          key={d.id}
                          className={`flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-medium transition has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-sign ${
                            drink === d.id ? "border-ink bg-ink text-chalk" : "border-ink/15 bg-white text-ink/80 hover:border-ink/40"
                          }`}
                        >
                          <input
                            type="radio"
                            name="drink"
                            value={d.id}
                            checked={drink === d.id}
                            onChange={() => setDrink(d.id)}
                            className="sr-only"
                          />
                          <span
                            className="h-4 w-4 rounded-full ring-1 ring-black/10"
                            style={{
                              background: `linear-gradient(to top, ${d.layers![0].color} 50%, ${d.layers![d.layers!.length - 1].color} 50%)`,
                            }}
                            aria-hidden
                          />
                          {d.name}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <p className="text-sm text-ink/60" aria-live="polite">
                    {name ? (
                      <>
                        Your cup says <span className="font-hand text-lg text-ink">“{name}, {NOTES[noteIndex]}”</span>
                      </>
                    ) : (
                      "Type a name to see it on the cup."
                    )}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Photo-booth prints of real cups */}
          <div className="min-w-0 lg:col-span-6 lg:pt-4">
            <Reveal delay={150}>
              <p className="font-hand text-2xl text-ink/70 lg:text-right">Real cups, real names ↓</p>
            </Reveal>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-8 sm:gap-y-10 lg:mt-8">
              {PRINTS.map((p, i) => (
                <Reveal
                  as="li"
                  key={p.photo}
                  delay={i * 90}
                  className={i % 2 ? "sm:mt-10" : ""}
                >
                  <figure
                    className="relative rounded-[3px] bg-white p-2 pb-10 shadow-[0_18px_36px_-16px_rgba(60,40,10,0.6)] transition duration-500 hover:rotate-0 sm:p-3 sm:pb-12"
                    style={{ rotate: p.rotate }}
                  >
                    <span className="tape -top-3" aria-hidden />
                    <Picture
                      photo={p.photo}
                      alt={`A Cafe Uzan cup with "${p.caption}" handwritten on its band`}
                      sizes="(min-width: 1024px) 22vw, 45vw"
                      className="aspect-[3/4] overflow-hidden"
                      imgClassName="h-full w-full object-cover object-[50%_40%]"
                    />
                    <figcaption className="absolute inset-x-0 bottom-2 text-center font-hand text-xl text-ink/85 sm:bottom-3 sm:text-2xl">
                      {p.caption}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
