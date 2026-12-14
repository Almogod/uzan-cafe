import type { Metadata } from "next";
import { Navigation } from "lucide-react";
import { FloatingCall } from "@/components/FloatingCall";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MenuChips } from "@/components/MenuChips";
import { Picture } from "@/components/Picture";
import { fullMenu, fullMenuStats, type FullMenuCategory, type FullMenuItem } from "@/data/fullMenu";
import { SITE_URL, site } from "@/data/site";
import { hoursSummary } from "@/lib/hours";

const { count, min, max } = fullMenuStats;

export const metadata: Metadata = {
  title: "Menu & prices · Cafe Uzan, Uzan Bazar, Guwahati",
  description: `The full Cafe Uzan menu with prices: matcha, cold coffee, milkshakes, momos, noodles, sizzlers, combos and more. ${count} items from ₹${min} to ₹${max}.`,
  alternates: { canonical: "/menu/" },
  openGraph: { url: "/menu/", title: "Cafe Uzan menu & prices" },
};

function VegMark({ veg }: { veg: boolean }) {
  // The Indian food-label convention: a green dot for veg, a brown triangle for non-veg.
  return (
    <svg viewBox="0 0 14 14" className="h-3.5 w-3.5 shrink-0 translate-y-[1px]" role="img" aria-label={veg ? "Veg" : "Non-veg"}>
      <rect x="0.75" y="0.75" width="12.5" height="12.5" rx="2" fill="none" stroke={veg ? "#1c7a44" : "#a3361a"} strokeWidth="1.5" />
      {veg ? <circle cx="7" cy="7" r="3.4" fill="#1c7a44" /> : <path d="M7 3.4 10.6 10H3.4Z" fill="#a3361a" />}
    </svg>
  );
}

function Price({ value }: { value: number | null }) {
  return value === null ? (
    <span className="text-xs font-medium text-ink/45" title="Price not listed: ask at the counter">
      Ask
    </span>
  ) : (
    <span>₹{value}</span>
  );
}

// Width of one price column: narrower when there are three, so names keep room on phones.
const cell = (columns: number) => (columns > 2 ? "w-[3.4rem] sm:w-16" : "w-[4.1rem] sm:w-[4.5rem]");

function Item({ item, columns }: { item: FullMenuItem; columns: number }) {
  return (
    <li className="flex items-baseline gap-2 py-2.5">
      <div className="flex min-w-0 items-baseline gap-2">
        {item.veg !== undefined && <VegMark veg={item.veg} />}
        <div className="min-w-0">
          <span className="font-medium text-ink">{item.name}</span>
          {item.tag && (
            <span className="ml-2 inline-block -translate-y-px rounded-full bg-sign px-2 py-0.5 align-middle text-[0.65rem] font-bold tracking-wide text-ink uppercase">
              {item.tag}
            </span>
          )}
          {item.note && <span className="mt-0.5 block text-sm leading-snug text-ink/60">{item.note}</span>}
        </div>
      </div>
      <span className="min-w-4 flex-1 -translate-y-1 border-b border-dotted border-ink/30" aria-hidden />
      {columns > 1 ? (
        <span className="flex shrink-0 tabular-nums">
          {item.prices.map((p, i) => (
            <span key={i} className={`${cell(columns)} text-right font-semibold`}>
              <Price value={p} />
            </span>
          ))}
        </span>
      ) : (
        <span className="shrink-0 font-semibold tabular-nums">
          <Price value={item.prices[0]} />
        </span>
      )}
    </li>
  );
}

function Category({ c, first }: { c: FullMenuCategory; first: boolean }) {
  const columns = c.columns?.length ?? 1;
  return (
    <section id={c.id} aria-labelledby={`${c.id}-title`} className="mb-14 scroll-mt-36 break-inside-avoid sm:scroll-mt-40">
      {c.photo && (
        <Picture
          photo={c.photo.key}
          alt={c.photo.alt}
          sizes="(min-width: 1024px) 40vw, 100vw"
          priority={first}
          className="mb-5 aspect-[16/7] overflow-hidden rounded-2xl shadow-[0_18px_40px_-24px_rgba(10,15,31,0.6)]"
          imgClassName="h-full w-full object-cover"
          imgStyle={c.photo.position ? { objectPosition: c.photo.position } : undefined}
        />
      )}
      <div className="flex items-end justify-between gap-4 border-b-2 border-ink pb-2">
        <h2 id={`${c.id}-title`} className="font-display text-[1.9rem] leading-none font-semibold sm:text-4xl">
          {c.title}
        </h2>
        {c.columns && (
          <span className="flex shrink-0 items-end text-[0.72rem] font-semibold text-ink/65" aria-hidden>
            {c.columns.map((col) => (
              <span key={col} className={`${cell(columns)} pl-1 text-right leading-tight`}>
                {col}
              </span>
            ))}
          </span>
        )}
      </div>
      {c.blurb && <p className="mt-3 font-hand text-[1.35rem] leading-snug text-cobalt">{c.blurb}</p>}
      {c.columns && (
        <p className="sr-only">
          Prices are listed for: {c.columns.join(", ")}.
        </p>
      )}
      {c.groups.map((g, gi) => (
        <div key={gi} className={g.title ? "mt-5" : "mt-2"}>
          {g.title && (
            <h3 className="flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-ink/55 uppercase">
              <VegMark veg={g.title === "Veg"} /> {g.title}
            </h3>
          )}
          <ul className="divide-y divide-ink/8">
            {g.items.map((item) => (
              <Item key={item.name} item={item} columns={columns} />
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

const menuJsonLd = {
  "@context": "https://schema.org",
  "@type": "Menu",
  "@id": `${SITE_URL}/menu/#menu`,
  name: `${site.name} menu`,
  url: `${SITE_URL}/menu/`,
  inLanguage: "en-IN",
  hasMenuSection: fullMenu.map((c) => ({
    "@type": "MenuSection",
    name: c.title,
    hasMenuItem: c.groups.flatMap((g) =>
      g.items.map((item) => ({
        "@type": "MenuItem",
        name: c.dish ? `${item.name} ${c.dish}` : item.name,
        ...(item.note ? { description: item.note } : {}),
        ...(item.veg ? { suitableForDiet: "https://schema.org/VegetarianDiet" } : {}),
        offers: item.prices.flatMap((p, i) =>
          p === null
            ? []
            : [
                {
                  "@type": "Offer",
                  ...(c.columns ? { name: c.columns[i] } : {}),
                  price: p,
                  priceCurrency: "INR",
                },
              ],
        ),
      })),
    ),
  })),
};

const HERO_PHOTOS = [
  { key: "three-cups", alt: "Three iced drinks named Neevs, Eloni and Urmi", position: "62% 50%", rotate: "-rotate-3" },
  { key: "momos-noodles", alt: "Fried momos and chicken noodles with two drinks", position: "50% 35%", rotate: "rotate-2" },
  { key: "table-spread", alt: "Burger, fries, American chopsuey and chicken strips", position: "40% 50%", rotate: "-rotate-1" },
];

export default function MenuPage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-sign focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <section className="relative overflow-hidden bg-night pt-[calc(6.5rem+env(safe-area-inset-top))] pb-12 text-chalk sm:pb-16">
          <div className="pointer-events-none absolute -top-40 -left-40 h-[30rem] w-[30rem] rounded-full bg-cobalt/30 blur-[120px]" aria-hidden />
          <div className="container-x relative grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="eyebrow text-sign">Uzan Bazar, Guwahati</p>
              <h1 className="mt-3 font-display text-[2.9rem] leading-[1.02] font-semibold tracking-tight sm:text-6xl lg:text-7xl">
                The menu.
              </h1>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-chalk/75">
                {count} drinks and dishes, from ₹{min} to ₹{max}. Every cup leaves the counter with your name and a
                flower.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-chalk/70">
                <span className="inline-flex items-center gap-2">
                  <span className="rounded-sm bg-chalk p-0.5">
                    <VegMark veg />
                  </span>
                  Veg
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="rounded-sm bg-chalk p-0.5">
                    <VegMark veg={false} />
                  </span>
                  Non-veg
                </span>
                <span>{hoursSummary().join(" · ")}</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2.5 sm:gap-4 lg:col-span-6" aria-hidden>
              {HERO_PHOTOS.map((p, i) => (
                <div key={p.key} className={`rounded-lg bg-chalk p-1.5 pb-5 shadow-[0_20px_40px_-18px_rgba(0,0,0,0.8)] sm:p-2 sm:pb-8 ${p.rotate} ${i === 1 ? "translate-y-3 sm:translate-y-6" : ""}`}>
                  <Picture
                    photo={p.key}
                    alt=""
                    sizes="(min-width: 1024px) 15vw, 30vw"
                    priority
                    className="aspect-[4/5] overflow-hidden rounded-sm"
                    imgClassName="h-full w-full object-cover"
                    imgStyle={{ objectPosition: p.position }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <MenuChips chips={fullMenu.map((c) => ({ id: c.id, label: c.short }))} />

        <div className="paper text-ink">
          <div className="container-x py-12 sm:py-16 lg:columns-2 lg:gap-16 xl:gap-24">
            {fullMenu.map((c, i) => (
              <Category key={c.id} c={c} first={i === 0} />
            ))}
          </div>
          <div className="container-x pb-16 sm:pb-24">
            <div className="flex flex-col gap-5 rounded-3xl bg-night p-6 text-chalk sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div>
                <p className="font-hand text-3xl text-sign">Hungry yet?</p>
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-chalk/70">
                  Prices are from the cafe&rsquo;s menu card and may change. The full coffee list and the day&rsquo;s
                  specials are on the board at the counter.
                </p>
              </div>
              <a href={site.google.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-sign shrink-0">
                <Navigation className="h-4 w-4" aria-hidden /> Get directions
              </a>
            </div>
          </div>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(menuJsonLd) }} />
      </main>
      <Footer />
      <FloatingCall />
    </>
  );
}
