export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-start gap-1 font-sign leading-none text-sign ${className}`} aria-label="Cafe Uzan">
      <span className="mt-[0.1em] border border-current px-[0.25em] py-[0.1em] text-[0.32em] tracking-[0.12em]">CAFE</span>
      <span className="text-[1em] tracking-[0.02em] drop-shadow-[0_0_14px_rgba(255,210,63,0.45)]">UZAN</span>
    </span>
  );
}
