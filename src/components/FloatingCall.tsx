import { Phone } from "lucide-react";
import { site } from "@/data/site";

/** The only call button on the page. */
export function FloatingCall() {
  return (
    <a
      href={`tel:${site.phone}`}
      className="group fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 inline-flex h-14 items-center gap-2 rounded-full bg-sign pr-4 pl-4 text-ink shadow-[0_12px_32px_-8px_rgba(0,0,0,0.6),0_0_0_4px_rgba(255,210,63,0.18)] transition hover:scale-[1.03] active:scale-95 sm:pr-5"
      aria-label={`Call Cafe Uzan on ${site.phoneDisplay}`}
    >
      <Phone className="h-5 w-5" aria-hidden />
      <span className="hidden text-sm font-semibold sm:inline">Call</span>
    </a>
  );
}
