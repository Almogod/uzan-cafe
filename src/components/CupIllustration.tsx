import type { Layer } from "@/data/menu";

/** Flat drawing of an Uzan cup with the drink's layers, for drinks without a photo. */
export function CupIllustration({ id, layers, className }: { id: string; layers: Layer[]; className?: string }) {
  const grad = `liq-${id}`;
  const clip = `cup-${id}`;
  return (
    <svg viewBox="0 0 120 160" className={className} aria-hidden>
      <defs>
        <linearGradient id={grad} x1="0" y1="1" x2="0" y2="0">
          {layers.map((l, i) => (
            <stop key={i} offset={l.stop} stopColor={l.color} />
          ))}
        </linearGradient>
        <clipPath id={clip}>
          <path d="M28 48 L92 48 L84 148 Q60 152 36 148 Z" />
        </clipPath>
      </defs>
      <ellipse cx="60" cy="152" rx="34" ry="5" fill="#000" opacity=".18" />
      {/* straw */}
      <rect x="62" y="6" width="6" height="90" rx="3" fill="#141414" transform="rotate(6 65 50)" />
      <g clipPath={`url(#${clip})`}>
        <rect x="20" y="56" width="80" height="100" fill={`url(#${grad})`} />
        <rect x="20" y="86" width="80" height="22" fill="#f6f0e1" />
        <path d="M34 97 q8-5 14 0 t14 0 t14 0" stroke="#151515" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M80 92 c-2-3-6-1-4 2 l4 4 4-4 c2-3-2-5-4-2z" fill="#e0336f" />
      </g>
      <path d="M28 48 L92 48 L84 148 Q60 152 36 148 Z" fill="#fff" opacity=".14" stroke="#fff" strokeOpacity=".55" strokeWidth="1.5" />
      <path d="M24 48 Q60 8 96 48 Z" fill="#fff" opacity=".18" stroke="#fff" strokeOpacity=".6" strokeWidth="1.5" />
      <rect x="22" y="45" width="76" height="5" rx="2.5" fill="#fff" opacity=".7" />
      {/* flower tucked in the band */}
      <path d="M92 70 L86 112" stroke="#3f7d3a" strokeWidth="2.2" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse key={a} cx="92" cy="62" rx="7" ry="3.4" fill="#ff5c93" transform={`rotate(${a} 92 70) translate(0 8)`} />
      ))}
      <circle cx="92" cy="70" r="3.6" fill="#ffd23f" />
    </svg>
  );
}
