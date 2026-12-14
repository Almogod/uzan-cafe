import images from "@/data/images.generated.json";

type ImageKey = keyof typeof images;

type Props = {
  photo: string;
  alt: string;
  /** The `sizes` attribute: how wide the image renders at each breakpoint. */
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  style?: React.CSSProperties;
  /** Inline style for the <img> itself, e.g. objectPosition. */
  imgStyle?: React.CSSProperties;
};

export function imageSrc(photo: string, width = 960) {
  const meta = images[photo as ImageKey];
  const w = meta.widths.reduce((best, cur) => (Math.abs(cur - width) < Math.abs(best - width) ? cur : best));
  return `/media/${photo}-${w}.webp`;
}

export function imageMeta(photo: string) {
  return images[photo as ImageKey];
}

/** Responsive WebP image with intrinsic size, so the layout never jumps. */
export function Picture({ photo, alt, sizes, className, imgClassName, priority, style, imgStyle }: Props) {
  const meta = images[photo as ImageKey];
  if (!meta) throw new Error(`Unknown photo "${photo}". Run npm run images.`);
  const srcSet = meta.widths.map((w) => `/media/${photo}-${w}.webp ${w}w`).join(", ");
  const fallback = `/media/${photo}-${meta.widths[Math.min(1, meta.widths.length - 1)]}.webp`;
  return (
    <div className={className} style={{ backgroundColor: meta.color, ...style }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={fallback}
        srcSet={srcSet}
        sizes={sizes}
        width={meta.width}
        height={meta.height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        className={imgClassName ?? "h-full w-full object-cover"}
        style={imgStyle}
      />
    </div>
  );
}
