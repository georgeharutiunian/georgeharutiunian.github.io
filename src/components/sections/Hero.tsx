import { ArrowUpRight, Download, MapPin, Timer } from "lucide-react";
import { preload } from "react-dom";
import { cvPath, headlineMetrics, headshot, identity, links } from "@/content/profile";
import { Counter } from "@/components/ui/Counter";
import { Photo, PhotoPlaceholder, photoSrcSet } from "@/components/ui/Photo";
import { Magnetic } from "@/components/motion/Magnetic";
import { cn } from "@/components/ui/cn";

const heroMetrics = headlineMetrics.filter((m) => m.hero);

/** Rendered photo widths, set by --cover-photo in globals.css (.cover). */
const HEADSHOT_SIZES =
  "(min-width: 1280px) 288px, (min-width: 1024px) 256px, (min-width: 640px) 240px, 208px";

/**
 * "Cover": a centered composition like a magazine cover. The round photo sits in the middle,
 * the headline numbers are its cover lines (desktop), and the name runs underneath.
 * Phones and tablets get the numbers in a ruled row below the buttons instead.
 */
export function Hero({ hasCv, hasHeadshot }: { hasCv: boolean; hasHeadshot: boolean }) {
  if (hasHeadshot) {
    // The photo is in the first screen on every device, so fetch it early.
    preload(`${headshot.base}.avif`, {
      as: "image",
      type: "image/avif",
      imageSrcSet: photoSrcSet(headshot.base, headshot.widths, headshot.width, "avif"),
      imageSizes: HEADSHOT_SIZES,
      fetchPriority: "high",
    });
  }
  return (
    <section id="top" aria-labelledby="hero-title" className="cover relative z-10 pt-28">
      <div className="container-site flex flex-col items-center text-center">
        <p
          className="intro-fade inline-flex items-center gap-3 rounded-full border border-line bg-surface/50 py-2 pr-4 pl-3 text-[0.8125rem] leading-snug text-text"
          style={{ "--intro-delay": "0.2s" } as React.CSSProperties}
        >
          <span className="pulse-dot" aria-hidden="true" />
          {identity.availability}
        </p>

        {/* Photo with its cover lines; they move together (slow parallax) */}
        <div className="cover-stage" data-parallax="0.03">
          <dl className="cover-col hidden lg:flex">
            <CoverLine i={0} side="left" />
            <CoverLine i={1} side="left" />
          </dl>
          <HeadshotCircle hasHeadshot={hasHeadshot} />
          <dl className="cover-col hidden lg:flex">
            <CoverLine i={2} side="right" />
            <CoverLine i={3} side="right" />
          </dl>
        </div>

        <h1 id="hero-title" className="cover-name intro-rise font-display text-name">
          {identity.firstName} {identity.lastName}
        </h1>
        {/* Headline fades in; the pitch below is visible from the first frame */}
        <div className="intro-fade" style={{ "--intro-delay": "0.35s" } as React.CSSProperties}>
          <p className="mt-4 font-display text-h3 text-gold-text">{identity.title}</p>
          <p className="mt-3 flex flex-col items-center gap-x-3 gap-y-1 font-mono text-[0.75rem] tracking-wide text-muted uppercase md:flex-row md:justify-center">
            {identity.focusAreas.map((area, i) => (
              <span key={area} className="inline-flex items-center gap-3">
                {i > 0 ? (
                  <span aria-hidden="true" className="hidden text-gold-text md:inline">
                    ·
                  </span>
                ) : null}
                {area}
              </span>
            ))}
          </p>
        </div>
        <p className="intro-settle mt-5 max-w-xl text-lead text-text lg:max-w-3xl">
          {identity.pitch}
        </p>

        <div
          className="intro-fade mt-8 flex flex-wrap items-center justify-center gap-3"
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

        <p
          className="intro-fade mt-7 flex items-center gap-2 text-sm text-muted"
          style={{ "--intro-delay": "0.65s" } as React.CSSProperties}
        >
          <MapPin aria-hidden="true" className="size-4 text-gold-text" />
          {identity.location}
        </p>
      </div>

      {/* Phones and tablets: the headline numbers in a ruled row */}
      <div className="relative z-10 container-site mt-16 md:mt-20 lg:hidden">
        <dl
          className="intro-fade grid grid-cols-2 gap-px border-y border-line bg-line sm:grid-cols-3"
          style={{ "--intro-delay": "0.5s" } as React.CSSProperties}
        >
          {heroMetrics.map((metric, i) => (
            <div
              key={metric.id}
              className={cn(
                "flex flex-col gap-2 bg-bg px-4 py-7 sm:px-5 md:py-9",
                i === 0 && "col-span-2 sm:col-span-3",
                i === heroMetrics.length - 1 && "col-span-2 sm:col-span-1",
              )}
            >
              <MetricLabel i={i} className="order-2 text-sm leading-snug text-muted" />
              <dd className="order-1 font-mono text-[clamp(1.25rem,0.55rem+3vw,2.1rem)] leading-none font-medium tracking-tight text-gold-text">
                <MetricValue i={i} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Round headshot: thin gold ring, a faint offset ring, Boardroom photo treatment. */
function HeadshotCircle({ hasHeadshot }: { hasHeadshot: boolean }) {
  return (
    <span className="cover-photo intro-photo relative block shrink-0">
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
            priority
            fetchPriority="high"
            sizes={HEADSHOT_SIZES}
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

function MetricLabel({ i, className }: { i: number; className?: string }) {
  const metric = heroMetrics[i];
  return (
    <dt className={className}>
      {metric.label}
      {metric.detail ? (
        <span className="mt-1 block font-mono text-[0.6875rem] tracking-wide text-muted/80 uppercase">
          {metric.detail}
        </span>
      ) : null}
    </dt>
  );
}

/** One headline number set like a magazine cover line, with a gold tick toward the photo. */
function CoverLine({ i, side }: { i: number; side: "left" | "right" }) {
  return (
    <div
      className={cn(
        "cover-line flex flex-col",
        side === "left" ? "cover-line-left items-end text-right" : "items-start text-left",
      )}
    >
      <MetricLabel i={i} className="order-2 mt-2 max-w-[15rem] text-sm leading-snug text-muted" />
      <dd className="cover-num order-1 font-mono leading-none font-medium tracking-tight text-gold-text">
        <MetricValue i={i} />
      </dd>
    </div>
  );
}
