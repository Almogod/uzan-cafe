"use client";

import {Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { Instagram } from "./InstagramIcon";
import { useEffect, useState } from "react";
import { hours, site, whatsappUrl } from "@/data/site";
import { formatTime, openStatus, type OpenStatus } from "@/lib/hours";
import { Reveal } from "./Reveal";

function useOpenStatus() {
  const [status, setStatus] = useState<OpenStatus | null>(null);
  useEffect(() => {
    const tick = () => setStatus(openStatus());
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  return status;
}

export function OpenBadge({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const status = useOpenStatus();
  if (!status) return <span className={`inline-block h-7 w-36 ${className}`} aria-hidden />;
  const colors =
    tone === "dark"
      ? "bg-white/8 text-chalk/80 ring-1 ring-white/12"
      : status.open
        ? "bg-leaf/15 text-[#1c7a44]"
        : "bg-brick/12 text-[#b23d1a]";
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold ${colors} ${className}`}>
      <span className="relative flex h-2.5 w-2.5" aria-hidden>
        {status.open && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-60" />}
        <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${status.open ? "bg-leaf" : "bg-brick"}`} />
      </span>
      {status.label}
    </span>
  );
}

function MapCard() {
  const [live, setLive] = useState(false);
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] bg-night shadow-[0_30px_60px_-30px_rgba(10,15,31,0.7)] sm:aspect-[4/3]">
      {live ? (
        <iframe
          title="Map showing Cafe Uzan on MG Road, Uzan Bazar"
          src={site.google.embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0 [filter:invert(0.9)_hue-rotate(185deg)_saturate(0.75)_brightness(0.95)]"
        />
      ) : (
        <>
          <svg viewBox="0 0 600 440" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" role="img" aria-label="Sketch map: Cafe Uzan on MG Road, between the Brahmaputra and Uzan Bazar">
            <rect width="600" height="440" fill="#0f1730" />
            {/* city blocks */}
            {Array.from({ length: 6 }).map((_, r) =>
              Array.from({ length: 8 }).map((__, c) => (
                <rect key={`${r}-${c}`} x={c * 80 - 20 + (r % 2) * 18} y={205 + r * 48} width="62" height="34" rx="5" fill="#16204a" />
              )),
            )}
            {/* river */}
            <path d="M0 40 C120 80 220 20 340 60 S520 110 600 70 L600 0 L0 0 Z" fill="#183a7a" />
            <path d="M0 40 C120 80 220 20 340 60 S520 110 600 70" stroke="#2b5cc4" strokeWidth="3" fill="none" />
            <text x="150" y="34" fill="#8fb0ff" fontSize="16" fontStyle="italic" fontFamily="Georgia, serif">Brahmaputra</text>
            {/* riverside park */}
            <path d="M80 112 C180 130 260 96 360 118 L360 160 L80 160 Z" fill="#17402f" />
            <text x="190" y="145" fill="#6fd39a" fontSize="13" fontFamily="system-ui">park</text>
            {/* MG Road */}
            <path d="M-10 184 C150 176 300 192 610 170" stroke="#2a3566" strokeWidth="22" fill="none" strokeLinecap="round" />
            <path d="M-10 184 C150 176 300 192 610 170" stroke="#3a4a8c" strokeWidth="2" strokeDasharray="10 10" fill="none" />
            <text x="350" y="222" fill="#aab6e6" fontSize="13" fontWeight="600" fontFamily="system-ui">MG ROAD</text>
            <text x="200" y="300" fill="#56649b" fontSize="14" fontFamily="system-ui">UZAN BAZAR</text>
            {/* pin */}
            <g transform="translate(300 190)">
              <circle r="34" fill="#ffd23f" opacity=".12">
                <animate attributeName="r" values="18;40;18" dur="2.6s" repeatCount="indefinite" />
                <animate attributeName="opacity" values=".3;0;.3" dur="2.6s" repeatCount="indefinite" />
              </circle>
              <path d="M0 0 C-14 -18 -20 -28 -20 -38 A20 20 0 0 1 20 -38 C20 -28 14 -18 0 0 Z" fill="#ffd23f" />
              <circle cy="-38" r="7" fill="#0f1730" />
              <rect x="-44" y="-86" width="88" height="28" rx="6" fill="#0a0f1f" stroke="#ffd23f" />
              <text y="-66" textAnchor="middle" fill="#ffd23f" fontSize="15" fontWeight="700" letterSpacing="1.5" fontFamily="'Uzan Sign', 'Arial Narrow', sans-serif">CAFE UZAN</text>
            </g>
          </svg>
          <div className="absolute inset-x-0 bottom-0 flex flex-wrap gap-2 bg-gradient-to-t from-night via-night/80 to-transparent p-4 pt-16 sm:p-5 sm:pt-16">
            <a href={site.google.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-sign min-h-11 px-5 text-sm">
              <MapPin className="h-4 w-4" aria-hidden /> Open in Google Maps
            </a>
            <button type="button" onClick={() => setLive(true)} className="btn-ghost min-h-11 px-5 text-sm">
              Load live map
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export function Visit() {
  const status = useOpenStatus();
  const wa = whatsappUrl("Hi Cafe Uzan! I'd like to reserve a table for ");
  return (
    <section id="visit" aria-labelledby="visit-title" className="section-y bg-chalk text-ink">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-14">
        <Reveal className="min-w-0 lg:col-span-5">
          <p className="eyebrow text-cobalt">Visit</p>
          <h2 id="visit-title" className="h2 mt-3">
            Look for the yellow sign on MG Road.
          </h2>
          <OpenBadge className="mt-6" />

          <dl className="mt-8 space-y-5">
            <div className="flex gap-4">
              <dt>
                <MapPin className="mt-0.5 h-5 w-5 text-cobalt" aria-label="Address" />
              </dt>
              <dd>
                <address className="not-italic leading-relaxed">
                  {site.address.street},
                  <br />
                  {site.address.locality}, {site.address.region} {site.address.postalCode}
                </address>
                <p className="mt-1 font-hand text-xl text-ink/70">{site.address.landmark}</p>
              </dd>
            </div>
            <div className="flex gap-4">
              <dt>
                <Clock className="mt-0.5 h-5 w-5 text-cobalt" aria-label="Opening hours" />
              </dt>
              <dd className="w-full max-w-xs">
                <table className="w-full text-[0.95rem]">
                  <caption className="sr-only">Opening hours</caption>
                  <tbody>
                    {hours.map((h) => {
                      const today = status?.today === h.day;
                      return (
                        <tr key={h.day} className={today ? "font-semibold text-ink" : "text-ink/70"}>
                          <th scope="row" className="py-0.5 pr-4 text-left font-[inherit]">
                            {h.label}
                            {today && <span className="ml-2 rounded bg-sign px-1.5 py-0.5 text-[0.7rem] text-ink">Today</span>}
                          </th>
                          <td className="py-0.5 text-right tabular-nums">
                            {formatTime(h.open)} – {formatTime(h.close)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </dd>
            </div>
            <div className="flex gap-4">
              <dt>
                <Phone className="mt-0.5 h-5 w-5 text-cobalt" aria-label="Phone" />
              </dt>
              <dd>
                <a href={`tel:${site.phone}`} className="font-medium underline decoration-cobalt/40 underline-offset-4 hover:decoration-cobalt">
                  {site.phoneDisplay}
                </a>
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={site.google.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-ink">
              <Navigation className="h-4 w-4" aria-hidden /> Get directions
            </a>
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn bg-[#25d366] text-ink hover:bg-[#3ee07a]">
                <MessageCircle className="h-4 w-4" aria-hidden /> Reserve on WhatsApp
              </a>
            )}
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn-outline-ink">
              <Instagram className="h-4 w-4" aria-hidden /> {site.instagramHandle}
            </a>
          </div>
          <p className="mt-5 text-sm text-ink/60">
            Weekends get busy. If every table is full, there are stools under the umbrellas outside.
          </p>
        </Reveal>

        <Reveal delay={120} className="min-w-0 lg:col-span-7 lg:self-center">
          <MapCard />
        </Reveal>
      </div>
    </section>
  );
}
