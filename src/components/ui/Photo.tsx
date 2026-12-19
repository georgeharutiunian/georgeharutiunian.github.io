import { cn } from "./cn";

type PhotoProps = {
  base: string;
  widths: readonly number[];
  width: number;
  height: number;
  alt: string;
  sizes: string;
  priority?: boolean;
  /** Overrides the fetch priority that `priority` implies. */
  fetchPriority?: "high" | "low" | "auto";
  className?: string;
  imgClassName?: string;
  /** Keeps the face centered when the frame isn't square (4:5, circle...). */
  objectPosition?: string;
};

export const photoSrcSet = (base: string, widths: readonly number[], full: number, ext: string) =>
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
  fetchPriority,
  className,
  imgClassName,
  objectPosition = "50% 40%",
}: PhotoProps) {
  return (
    <picture className={cn("block", className)}>
      <source type="image/avif" srcSet={photoSrcSet(base, widths, width, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={photoSrcSet(base, widths, width, "webp")} sizes={sizes} />
      {/* Static export: <picture> with pre-built AVIF/WebP instead of next/image */}
      <img
        src={`${base}.webp`}
        width={width}
        height={height}
        alt={alt}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={fetchPriority ?? (priority ? "high" : "auto")}
        decoding="async"
        className={cn("photo-img", imgClassName)}
        style={{ objectPosition }}
      />
    </picture>
  );
}

/** Tasteful navy placeholder used if a photo file is missing. */
export function PhotoPlaceholder({
  label = "GH",
  className,
}: {
  label?: string;
  className?: string;
}) {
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
