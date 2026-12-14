"use client";

import {MapPin, Menu, X } from "lucide-react";
import { Instagram } from "./InstagramIcon";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/data/site";
import { hoursSummary } from "@/lib/hours";
import { Logo } from "./Logo";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // With trailing slashes on, the path may come back as "/menu" or "/menu/".
  const current = usePathname().replace(/\/?$/, "/");
  const panel = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const solid = scrolled || open;
  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "bg-night/85 shadow-[0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-lg" : "bg-gradient-to-b from-night/70 to-transparent"
      }`}
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <div className="container-x flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
        <a href="/#top" className="text-[1.7rem] sm:text-[1.9rem]" aria-label="Cafe Uzan home">
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={current === item.href ? "page" : undefined}
                  className="rounded-full px-4 py-2 aria-[current=page]:text-sign text-[0.95rem] font-medium text-chalk/80 transition hover:bg-white/8 hover:text-chalk"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-11 w-11 items-center justify-center rounded-full text-chalk/80 transition hover:bg-white/10 hover:text-chalk sm:inline-flex"
            aria-label={`Cafe Uzan on Instagram (${site.instagramHandle})`}
          >
            <Instagram className="h-5 w-5" />
          </a>
          <a href="/#visit" className="btn-sign hidden min-h-11 px-5 text-sm lg:inline-flex">
            <MapPin className="h-4 w-4" aria-hidden /> Find us
          </a>
          <button
            ref={button}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-chalk lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </header>

      {/* Outside <header>: its backdrop-filter would otherwise trap this fixed panel. */}
      <div
        id="mobile-menu"
        ref={panel}
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[calc(4rem+env(safe-area-inset-top))] z-50 overflow-y-auto bg-night sm:top-[calc(4.5rem+env(safe-area-inset-top))] lg:hidden"
      >
        <div className="umbrella-stripe h-1" aria-hidden />
        <nav aria-label="Mobile" className="container-x flex min-h-full flex-col py-8">
          <ul className="space-y-1">
            {nav.map((item, i) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={current === item.href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className="group flex items-baseline gap-4 rounded-2xl py-3 font-display text-[2.1rem] leading-none text-chalk sm:text-5xl"
                >
                  <span className="w-7 font-hand text-xl text-sign/80">{String(i + 1).padStart(2, "0")}</span>
                  <span className="transition group-hover:text-sign">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-auto space-y-4 border-t border-white/10 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-chalk/75">
            <p className="text-sm">
              {site.address.short}
              <br />
              {hoursSummary().join(" · ")}
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={site.google.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-sign">
                <MapPin className="h-4 w-4" aria-hidden /> Directions
              </a>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <Instagram className="h-4 w-4" aria-hidden /> {site.instagramHandle}
              </a>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}
