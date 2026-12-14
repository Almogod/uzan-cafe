"use client";

import { ArrowRight, Soup, UtensilsCrossed } from "lucide-react";
import { Instagram } from "./InstagramIcon";
import { useState } from "react";
import { fullMenuStats } from "@/data/fullMenu";
import { menu, type MenuItem } from "@/data/menu";
import { site } from "@/data/site";
import { CupIllustration } from "./CupIllustration";
import { Picture } from "./Picture";
import { Reveal } from "./Reveal";

const TABS = [
  { id: "drink", label: "Drinks" },
  { id: "food", label: "Food" },
] as const;

const FOOD_TINTS = ["#e4572e", "#2e9e5b", "#1d4ed8", "#ff5c93", "#f2b705"];

function Visual({ item, index, feature }: { item: MenuItem; index: number; feature: boolean }) {
  if (item.photo) {
    return (
      <Picture
        photo={item.photo}
        alt={`${item.name} at Cafe Uzan`}
        sizes={feature ? "(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 112px" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 112px"}
        className="absolute inset-0"
        imgClassName="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        imgStyle={item.photoPosition ? { objectPosition: item.photoPosition } : undefined}
      />
    );
  }
  if (item.layers) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_40%,#22306a,#121a33_70%)]">
        <CupIllustration id={item.id} layers={item.layers} className="h-[78%] w-auto transition duration-500 group-hover:-rotate-3" />
      </div>
    );
  }
  const tint = FOOD_TINTS[index % FOOD_TINTS.length];
  const Icon = index % 2 ? UtensilsCrossed : Soup;
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden" style={{ backgroundColor: tint }}>
      <div className="absolute inset-0 opacity-20 [background:repeating-linear-gradient(45deg,#fff_0_2px,transparent_2px_14px)]" />
      <span className="relative flex h-[58%] max-h-36 min-h-14 items-center justify-center rounded-full bg-chalk/95 p-[12%] shadow-lg aspect-square">
        <Icon className="h-full w-full" style={{ color: tint }} aria-hidden />
      </span>
    </div>
  );
}

function Card({ item, index }: { item: MenuItem; index: number }) {
  const feature = index === 0;
  return (
    <Reveal
      as="li"
      delay={index * 70}
      className={`group relative flex flex-col overflow-hidden rounded-3xl bg-night-2 ring-1 ring-white/8 ${
        feature ? "sm:col-span-2 lg:row-span-2" : ""
      }`}
    >
      <article className="flex flex-1 gap-4 p-3 sm:flex-col sm:gap-0 sm:p-0">
        <div
          className={`relative aspect-square w-28 shrink-0 overflow-hidden rounded-2xl sm:w-full sm:rounded-none ${
            feature ? "sm:aspect-[16/10] lg:aspect-auto lg:min-h-[18rem] lg:flex-1" : "sm:aspect-[4/3]"
          }`}
        >
          <Visual item={item} index={index} feature={feature} />
          {item.tag && (
            <span className="absolute top-2 left-2 rounded-full bg-sign px-2.5 py-1 text-[0.7rem] font-bold tracking-wide text-ink uppercase sm:top-3 sm:left-3">
              {item.tag}
            </span>
          )}
        </div>
        <div className={`flex min-w-0 flex-1 flex-col py-1 sm:p-5 ${feature ? "lg:flex-none" : ""}`}>
          <div className="flex items-start justify-between gap-3">
            <h3 className={`font-display font-semibold leading-tight ${feature ? "text-xl sm:text-3xl" : "text-xl"}`}>
              {item.name}
            </h3>
            {item.price !== null && (
              <span className="shrink-0 rounded-full bg-sign/15 px-2.5 py-0.5 text-sm font-semibold whitespace-nowrap text-sign">
                {item.priceFrom && <span className="font-normal text-sign/75">from </span>}₹{item.price}
              </span>
            )}
          </div>
          <p className="mt-1 text-sm leading-relaxed text-chalk/65">{item.description}</p>
          {item.quote && (
            <blockquote className="mt-auto pt-3 font-hand text-[1.2rem] leading-snug text-bloom/95">
              “{item.quote.text}”
              <footer className="mt-0.5 text-base text-chalk/50">{item.quote.name}, on Google</footer>
            </blockquote>
          )}
        </div>
      </article>
    </Reveal>
  );
}

export function MenuSection() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("drink");
  const items = menu.filter((m) => m.kind === tab);
  return (
    <section
      id="menu"
      aria-labelledby="menu-title"
      className="section-y relative overflow-hidden bg-night text-chalk"
    >
      <div
        className="pointer-events-none absolute -top-40 -right-40 h-[32rem] w-[32rem] rounded-full bg-cobalt/25 blur-[120px]"
        aria-hidden
      />
      <div className="container-x relative">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow text-sign">What to order</p>
            <h2 id="menu-title" className="h2 mt-3">
              The signatures.
            </h2>
            <p className="mt-4 text-chalk/70">
              The drinks and plates guests keep coming back for, in their own words.
            </p>
          </div>
          <div role="tablist" aria-label="Menu" className="inline-flex self-start rounded-full bg-white/6 p-1 ring-1 ring-white/10 md:self-auto">
            {TABS.map((t) => (
              <button
                key={t.id}
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={tab === t.id}
                aria-controls="menu-panel"
                onClick={() => setTab(t.id)}
                className={`min-h-11 rounded-full px-6 text-sm font-semibold transition ${
                  tab === t.id ? "bg-sign text-ink" : "text-chalk/75 hover:text-chalk"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div id="menu-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="mt-10">
          <ul key={tab} className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:grid-rows-[auto_auto]">
            {items.map((item, i) => (
              <Card key={item.id} item={item} index={i} />
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-4 rounded-3xl bg-white/5 p-5 ring-1 ring-white/10 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <p className="text-chalk/75">
            <span className="font-hand text-2xl text-sign">And plenty more:</span>{" "}
            {fullMenuStats.count} items in all, from sizzlers and combos to burgers, shakes and biryani.
          </p>
          <div className="flex flex-wrap gap-3">
            {site.fullMenuUrl && (
              <a href={site.fullMenuUrl} className="btn-sign">
                Full menu & prices <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            )}
            {site.zomatoUrl && (
              <a href={site.zomatoUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                Zomato
              </a>
            )}
            {site.swiggyUrl && (
              <a href={site.swiggyUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                Swiggy
              </a>
            )}
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <Instagram className="h-4 w-4" aria-hidden /> {site.instagramHandle}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
