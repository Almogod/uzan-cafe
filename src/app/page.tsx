import { About } from "@/components/About";
import { FloatingCall } from "@/components/FloatingCall";
import { FlyingCup } from "@/components/FlyingCup";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MenuSection } from "@/components/MenuSection";
import { Moments } from "@/components/Moments";
import { Reviews } from "@/components/Reviews";
import { Visit } from "@/components/Visit";

export default function Home() {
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
        <Hero />
        <About />
        <MenuSection />
        <Moments />
        <Gallery />
        <Reviews />
        <Visit />
      </main>
      <Footer />
      <FloatingCall />
      <FlyingCup />
    </>
  );
}
