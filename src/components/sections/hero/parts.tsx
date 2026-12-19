import { ArrowUpRight, Download, MapPin, Timer } from "lucide-react";
import { preload } from "react-dom";
import { cvPath, headlineMetrics, headshot, identity, links } from "@/content/profile";
import { Counter } from "@/components/ui/Counter";
import { Photo, PhotoPlaceholder, photoSrcSet } from "@/components/ui/Photo";
import { Magnetic } from "@/components/motion/Magnetic";
import { cn } from "@/components/ui/cn";

export const heroMetrics = headlineMetrics.filter((m) => m.hero);

/** Desktop only: the photo is large there, so fetch it early. Phones keep text first. */
export function preloadHeadshot(sizes: string) {
  preload(`${headshot.base}.avif`, {
    as: "image",
    type: "image/avif",
    imageSrcSet: photoSrcSet(headshot.base, headshot.widths, headshot.width, "avif"),
    imageSizes: sizes,
    fetchPriority: "high",
    media: "(min-width: 1024px)",
  });
}

export function Availability({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        "intro-fade inline-flex items-center gap-3 rounded-full border border-line bg-surface/50 py-2 pr-4 pl-3 text-[0.8125rem] leading-snug text-text",
        className,
      )}
      style={{ "--intro-delay": "0.2s" } as React.CSSProperties}
    >
      <span className="pulse-dot" aria-hidden="true" />
      {identity.availability}
    </p>
  );
}

export function FocusAreas({
  className,
  stackOnPhones = false,
}: {
  className?: string;
  /** Centered layouts: one area per line on phones (no dot starting a wrapped line). */
  stackOnPhones?: boolean;
}) {
  return (
    <p
      className={cn(
        "flex flex-wrap gap-x-3 gap-y-1 font-mono text-[0.78rem] tracking-wide text-muted uppercase",
        stackOnPhones && "flex-col items-center sm:flex-row",
        className,
      )}
    >
      {identity.focusAreas.map((area, i) => (
        <span key={area} className="inline-flex items-center gap-3">
          {i > 0 ? (
            <span
              aria-hidden="true"
              className={cn("text-gold-text", stackOnPhones && "hidden sm:inline")}
            >
              ·
            </span>
          ) : null}
          {area}
        </span>
      ))}
    </p>
  );
}

export function HeroCtas({ hasCv, className }: { hasCv: boolean; className?: string }) {
  return (
    <div
      className={cn("intro-fade flex flex-wrap items-center gap-3", className)}
      style={{ "--intro-delay": "0.55s" } as React.CSSProperties}
    >
      <Magnetic>
        <a
          href={links.calendly}
          target="_blank"
          rel="noopener noreferrer"
          data-track="calendly-click"
          className="btn btn-primary"
        >
          Book a 30-min call
          <ArrowUpRight aria-hidden="true" className="size-4" />
          <span className="sr-only"> (opens Calendly in a new tab)</span>
        </a>
      </Magnetic>
      {hasCv ? (
        <a href={cvPath} download data-track="cv-download" className="btn btn-outline">
          <Download aria-hidden="true" className="size-4" />
          Download CV
        </a>
      ) : null}
      <a href="#recruiter" className="btn btn-ghost">
        <Timer aria-hidden="true" className="size-4 text-gold-text" />
        30-second recruiter view
      </a>
    </div>
  );
}

export function Location({ className }: { className?: string }) {
  return (
    <p
      className={cn("intro-fade flex items-center gap-2 text-sm text-muted", className)}
      style={{ "--intro-delay": "0.65s" } as React.CSSProperties}
    >
      <MapPin aria-hidden="true" className="size-4 text-gold-text" />
      {identity.location}
    </p>
  );
}

/** Round headshot: thin gold ring, a faint offset ring, Boardroom photo treatment. */
export function HeadshotCircle({
  hasHeadshot,
  sizes,
  decorative = false,
  className,
}: {
  hasHeadshot: boolean;
  sizes: string;
  /** Inside the name heading the photo is decoration (the heading already names George). */
  decorative?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("intro-photo relative block shrink-0", className)}>
      <span
        aria-hidden="true"
        className="absolute -inset-2.5 translate-x-1.5 translate-y-1.5 rounded-full border border-line sm:-inset-3.5 sm:translate-x-2.5 sm:translate-y-2.5"
      />
      <span
        aria-hidden="true"
        className="absolute -inset-2.5 rounded-full border border-gold/60 sm:-inset-3.5"
      />
      <span className="photo-frame relative block size-full overflow-hidden rounded-full bg-surface shadow-[var(--shadow-card)]">
        {hasHeadshot ? (
          <Photo
            {...headshot}
            alt={decorative ? "" : headshot.alt}
            priority
            fetchPriority="auto"
            sizes={sizes}
            objectPosition="50% 45%"
            className="h-full w-full"
          />
        ) : (
          <PhotoPlaceholder />
        )}
        <span className="photo-vignette" aria-hidden="true" />
        <span className="photo-grain" aria-hidden="true" />
      </span>
    </span>
  );
}

function MetricValue({ i }: { i: number }) {
  const metric = heroMetrics[i];
  return <Counter parts={metric.parts} separator={metric.separator} delay={i * 90} />;
}

/** The four headline numbers in a ruled row (the layout used below most heroes). */
export function HeroMetricsRow({ className }: { className?: string }) {
  return (
    <div className={cn("relative z-10 container-site mt-16 md:mt-24", className)}>
      <dl
        className="intro-fade grid grid-cols-2 gap-px border-y border-line bg-line sm:grid-cols-3 lg:grid-cols-5"
        style={{ "--intro-delay": "0.5s" } as React.CSSProperties}
      >
        {heroMetrics.map((metric, i) => (
          <div
            key={metric.id}
            className={cn(
              "flex flex-col gap-2 bg-bg px-4 py-7 sm:px-5 md:py-9",
              i === 0 && "col-span-2 sm:col-span-3 lg:col-span-2",
              i === heroMetrics.length - 1 && "col-span-2 sm:col-span-1",
            )}
          >
            <dt className="order-2 text-sm leading-snug text-muted">
              {metric.label}
              {metric.detail ? (
                <span className="mt-1 block font-mono text-[0.6875rem] tracking-wide text-muted/80 uppercase">
                  {metric.detail}
                </span>
              ) : null}
            </dt>
            <dd className="order-1 font-mono text-[clamp(1.6rem,1.05rem+1.45vw,2.3rem)] leading-none font-medium tracking-tight text-gold-text">
              <MetricValue i={i} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** One headline number set like a magazine cover line (used around the photo). */
export function CoverLine({ i, align }: { i: number; align: "left" | "right" }) {
  const metric = heroMetrics[i];
  return (
    <div
      className={cn(
        "cover-line flex flex-col",
        align === "left" ? "items-end text-right" : "items-start text-left",
      )}
    >
      <dt className="order-2 mt-2 max-w-[15rem] text-sm leading-snug text-muted">
        {metric.label}
        {metric.detail ? (
          <span className="mt-1 block font-mono text-[0.6875rem] tracking-wide text-muted/80 uppercase">
            {metric.detail}
          </span>
        ) : null}
      </dt>
      <dd className="order-1 font-mono text-[clamp(1.5rem,0.9rem+1.2vw,2.1rem)] leading-none font-medium tracking-tight text-gold-text">
        <MetricValue i={i} />
      </dd>
    </div>
  );
}
