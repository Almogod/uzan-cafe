import {MapPin, Phone } from "lucide-react";
import { Instagram } from "./InstagramIcon";
import { nav, site } from "@/data/site";
import { hoursSummary } from "@/lib/hours";
import { Logo } from "./Logo";

export function Footer() {
  const year = 2026;
  return (
    <footer className="bg-night text-chalk/75">
      <div className="umbrella-stripe h-1.5" aria-hidden />
      <div className="container-x grid gap-10 pt-14 pb-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo className="text-4xl" />
          <p className="mt-4 font-hand text-2xl text-chalk/80">{site.tagline}.</p>
        </div>
        <div>
          <h2 className="text-xs font-semibold tracking-[0.18em] text-chalk/50 uppercase">Find us</h2>
          <p className="mt-3 flex gap-2 leading-relaxed">
            <MapPin className="mt-1 h-4 w-4 shrink-0 text-sign" aria-hidden />
            <span>
              {site.address.street}, {site.address.locality}, {site.address.region} {site.address.postalCode}
            </span>
          </p>
          <a href={site.google.directionsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm text-sign underline-offset-4 hover:underline">
            Directions →
          </a>
        </div>
        <div>
          <h2 className="text-xs font-semibold tracking-[0.18em] text-chalk/50 uppercase">Hours</h2>
          <ul className="mt-3 space-y-1">
            {hoursSummary().map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-semibold tracking-[0.18em] text-chalk/50 uppercase">Say hello</h2>
          <ul className="mt-3 space-y-2">
            <li>
              <a href={`tel:${site.phone}`} className="inline-flex items-center gap-2 hover:text-chalk">
                <Phone className="h-4 w-4 text-sign" aria-hidden /> {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-chalk">
                <Instagram className="h-4 w-4 text-sign" aria-hidden /> {site.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container-x flex flex-col gap-3 border-t border-white/8 pt-6 pb-24 text-xs text-chalk/65 sm:flex-row sm:items-center sm:justify-between sm:pb-8">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-4 gap-y-1">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="hover:text-chalk">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p>
          © {year} {site.name} · Website by{" "}
          <a href={site.credit.url} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:text-chalk hover:underline">
            {site.credit.name}
          </a>
        </p>
      </div>
    </footer>
  );
}
