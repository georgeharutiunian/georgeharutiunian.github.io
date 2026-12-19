import { cn } from "./cn";

type PhotoProps = {
  base: string;
  widths: readonly number[];
  width: number;
  height: number;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  /** Keeps the face centered when the frame isn't square (4:5, circle...). */
  objectPosition?: string;
};

const srcSet = (base: string, widths: readonly number[], full: number, ext: string) =>
  widths.map((w) => `${base}${w === full ? "" : `-${w}`}.${ext} ${w}w`).join(", ");

/**
 * Pre-converted AVIF + WebP photo (the static export serves images as-is).
 * Width/height are always set so the frame never shifts the layout.
 */
export function Photo({
  base,
  widths,
  width,
  height,
  alt,
  sizes,
  priority = false,
  className,
  imgClassName,
  objectPosition = "50% 40%",
}: PhotoProps) {
  return (
    <picture className={cn("block", className)}>
      <source type="image/avif" srcSet={srcSet(base, widths, width, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(base, widths, width, "webp")} sizes={sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element -- static export: <picture> with pre-built AVIF/WebP */}
      <img
        src={`${base}.webp`}
        width={width}
        height={height}
        alt={alt}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
        className={cn("photo-img", imgClassName)}
        style={{ objectPosition }}
      />
    </picture>
  );
}

/** Tasteful navy placeholder used if a photo file is missing. */
export function PhotoPlaceholder({ label = "GH", className }: { label?: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label="George Harutyunyan (photo coming soon)"
      className={cn(
        "grid h-full w-full place-items-center bg-[radial-gradient(circle_at_50%_35%,#1e3149,#0d1b2a_70%)]",
        className,
      )}
    >
      <span className="font-display text-[clamp(3rem,10vw,6rem)] tracking-tight text-[#e9b44c]">
        {label}
      </span>
    </div>
  );
}
