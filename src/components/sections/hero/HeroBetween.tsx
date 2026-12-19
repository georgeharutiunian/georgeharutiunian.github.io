import { identity } from "@/content/profile";
import {
  Availability,
  FocusAreas,
  HeadshotCircle,
  HeroCtas,
  HeroMetricsRow,
  Location,
  preloadHeadshot,
} from "./parts";

const SIZES = "(min-width: 1024px) 192px, (min-width: 640px) 176px, 128px";

/**
 * "Between": the round photo sits inside the name, between George and Harutyunyan,
 * like a letter of it. Phones stack the three: first name, photo, last name.
 */
export function HeroBetween({ hasCv, hasHeadshot }: { hasCv: boolean; hasHeadshot: boolean }) {
  if (hasHeadshot) preloadHeadshot(SIZES);
  return (
    <section id="top" aria-labelledby="hero-title" className="relative z-10 pt-28 md:pt-32">
      <div className="container-site flex flex-col items-center text-center">
        <Availability />

        <h1
          id="hero-title"
          className="between mt-10 flex flex-col items-center gap-y-4 font-display text-between lg:mt-14 lg:flex-row lg:gap-x-[0.32em]"
        >
          <span className="intro-rise">{identity.firstName}</span>{" "}
          <HeadshotCircle
            hasHeadshot={hasHeadshot}
            sizes={SIZES}
            decorative
            className="size-[8rem] sm:size-[11rem] lg:size-[2em] lg:max-h-[12rem] lg:max-w-[12rem]"
          />{" "}
          <span className="intro-rise" style={{ "--intro-delay": "0.08s" } as React.CSSProperties}>
            {identity.lastName}
          </span>
        </h1>

        <p
          className="intro-fade mt-8 font-display text-h3 text-gold-text"
          style={{ "--intro-delay": "0.35s" } as React.CSSProperties}
        >
          {identity.title}
        </p>
        <FocusAreas className="mt-3 justify-center" stackOnPhones />
        <p className="intro-settle mt-6 max-w-xl text-lead text-text">{identity.pitch}</p>
        <HeroCtas hasCv={hasCv} className="mt-9 justify-center" />
        <Location className="mt-7" />
      </div>

      <HeroMetricsRow />
    </section>
  );
}
