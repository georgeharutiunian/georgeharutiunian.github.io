import { identity } from "@/content/profile";
import {
  Availability,
  CoverLine,
  FocusAreas,
  HeadshotCircle,
  HeroCtas,
  HeroMetricsRow,
  Location,
  preloadHeadshot,
} from "./parts";

const SIZES = "(min-width: 1024px) 304px, (min-width: 640px) 240px, 208px";

/**
 * "Cover": a centered, magazine-cover composition. The round photo sits in the middle,
 * the headline numbers are its cover lines, the name runs underneath on one line.
 */
export function HeroCover({ hasCv, hasHeadshot }: { hasCv: boolean; hasHeadshot: boolean }) {
  if (hasHeadshot) preloadHeadshot(SIZES);
  return (
    <section id="top" aria-labelledby="hero-title" className="relative z-10 pt-28 md:pt-32">
      <div className="container-site flex flex-col items-center text-center">
        <Availability />

        <div className="cover-stage mt-12 lg:mt-14">
          <dl className="cover-col hidden lg:flex">
            <CoverLine i={0} align="left" />
            <CoverLine i={1} align="left" />
          </dl>
          <HeadshotCircle
            hasHeadshot={hasHeadshot}
            sizes={SIZES}
            className="size-[13rem] sm:size-[15rem] lg:size-[19rem]"
          />
          <dl className="cover-col hidden lg:flex">
            <CoverLine i={2} align="right" />
            <CoverLine i={3} align="right" />
          </dl>
        </div>

        <h1 id="hero-title" className="intro-rise mt-12 font-display text-name lg:mt-14">
          {identity.firstName} {identity.lastName}
        </h1>
        <p
          className="intro-fade mt-5 font-display text-h3 text-gold-text"
          style={{ "--intro-delay": "0.35s" } as React.CSSProperties}
        >
          {identity.title}
        </p>
        <FocusAreas className="mt-3 justify-center" stackOnPhones />
        <p className="intro-settle mt-6 max-w-xl text-lead text-text">{identity.pitch}</p>
        <HeroCtas hasCv={hasCv} className="mt-9 justify-center" />
        <Location className="mt-7" />
      </div>

      {/* Phones and tablets: the numbers sit in a row below instead of around the photo */}
      <HeroMetricsRow className="lg:hidden" />
    </section>
  );
}
