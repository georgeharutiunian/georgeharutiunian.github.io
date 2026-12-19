import { ArrowUpRight, Download, MapPin, Timer } from "lucide-react";
import { preload } from "react-dom";
import { cvPath, headlineMetrics, headshot, identity, links } from "@/content/profile";
import { Counter } from "@/components/ui/Counter";
import { Photo, PhotoPlaceholder, photoSrcSet } from "@/components/ui/Photo";
import { Magnetic } from "@/components/motion/Magnetic";

const HEADSHOT_SIZES =
  "(min-width: 1280px) 440px, (min-width: 1024px) 36vw, (min-width: 640px) 400px, 88vw";

export function Hero({ hasCv, hasHeadshot }: { hasCv: boolean; hasHeadshot: boolean }) {
  const heroMetrics = headlineMetrics.filter((m) => m.hero);
  if (hasHeadshot) {
    // Desktop: the headshot is the biggest thing on screen, so fetch it first.
    // Phones: it sits below the fold, so it waits behind the text and fonts.
    preload(`${headshot.base}.avif`, {
      as: "image",
      type: "image/avif",
      imageSrcSet: photoSrcSet(headshot.base, headshot.widths, headshot.width, "avif"),
      imageSizes: HEADSHOT_SIZES,
      fetchPriority: "high",
      media: "(min-width: 1024px)",
    });
  }
  return (
    <section id="top" aria-labelledby="hero-title" className="relative z-10 pt-28 md:pt-36">
      <div className="container-site grid items-center gap-x-10 gap-y-14 lg:grid-cols-12">
        <div className="relative z-10 lg:col-span-7">
          <p
            className="intro-fade inline-flex items-center gap-3 rounded-full border border-line bg-surface/50 py-2 pr-4 pl-3 text-[0.8125rem] leading-snug text-text"
            style={{ "--intro-delay": "0.2s" } as React.CSSProperties}
          >
            <span className="pulse-dot" aria-hidden="true" />
            {identity.availability}
          </p>

          <h1
            id="hero-title"
            className="mt-8 font-display text-display font-[420] tracking-[-0.035em] [font-variation-settings:'opsz'_144]"
          >
            <span className="reveal-line">
              <span>{identity.firstName}</span>
            </span>
            <span className="reveal-line">
              <span>{identity.lastName}</span>
            </span>
          </h1>

          {/* Headline fades in; the pitch below is visible from the first frame (it's the LCP) */}
          <div className="intro-fade" style={{ "--intro-delay": "0.35s" } as React.CSSProperties}>
            <p className="mt-7 font-display text-h3 text-gold-text">{identity.title}</p>
            <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[0.78rem] tracking-wide text-muted uppercase">
              {identity.focusAreas.map((area, i) => (
                <span key={area} className="inline-flex items-center gap-3">
                  {i > 0 ? (
                    <span aria-hidden="true" className="text-gold-text">
                      ·
                    </span>
                  ) : null}
                  {area}
                </span>
              ))}
            </p>
          </div>
          <p className="intro-settle mt-6 max-w-xl text-lead text-text">{identity.pitch}</p>

          <div
            className="intro-fade mt-9 flex flex-wrap items-center gap-3"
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

        {/* Headshot: thin gold frame, Boardroom photo treatment, slow parallax.
            The photo and its gold frame move together; only the faint outline stays. */}
        <div className="relative lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[22rem] sm:max-w-[25rem] lg:ml-auto lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -inset-2.5 translate-x-2 translate-y-2 rounded-[28px] border border-line sm:-inset-4 sm:translate-x-4 sm:translate-y-4 sm:rounded-[30px]"
            />
            <div data-parallax="0.03" className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-2.5 rounded-[28px] border border-gold/55 sm:-inset-4 sm:rounded-[30px]"
              />
              <figure className="photo-frame relative aspect-[4/5] overflow-hidden rounded-[22px] bg-surface shadow-[var(--shadow-card)]">
                {hasHeadshot ? (
                  <Photo
                    {...headshot}
                    priority
                    fetchPriority="auto"
                    sizes={HEADSHOT_SIZES}
                    objectPosition="50% 50%"
                    className="h-full w-full"
                  />
                ) : (
                  <PhotoPlaceholder />
                )}
                <span className="photo-vignette" aria-hidden="true" />
                <span className="photo-grain" aria-hidden="true" />
              </figure>
            </div>
          </div>
        </div>
      </div>

      {/* Headline metrics */}
      <div className="relative z-10 container-site mt-16 md:mt-24">
        <dl
          className="intro-fade grid grid-cols-2 gap-px border-y border-line bg-line sm:grid-cols-3 lg:grid-cols-5"
          style={{ "--intro-delay": "0.5s" } as React.CSSProperties}
        >
          {heroMetrics.map((metric, i) => (
            <div
              key={metric.id}
              className={[
                "flex flex-col gap-2 bg-bg px-4 py-7 sm:px-5 md:py-9",
                i === 0 ? "col-span-2 sm:col-span-3 lg:col-span-2" : "",
                i === heroMetrics.length - 1 ? "col-span-2 sm:col-span-1" : "",
              ].join(" ")}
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
                <Counter parts={metric.parts} separator={metric.separator} delay={i * 90} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
