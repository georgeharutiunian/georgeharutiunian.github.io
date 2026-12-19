import { identity, sectionCopy } from "@/content/profile";
import { HeadshotCircle, HeroCtas, HeroMetricsRow, preloadHeadshot } from "./parts";

const SIZES = "(min-width: 1024px) 336px, (min-width: 640px) 256px, 160px";
const labels = sectionCopy.hero.record;

/**
 * "Record": the hero reads like a clean deal record. Name and pitch on the left,
 * a ruled list of the facts a recruiter scans for, the round photo on the right.
 */
export function HeroRecord({ hasCv, hasHeadshot }: { hasCv: boolean; hasHeadshot: boolean }) {
  if (hasHeadshot) preloadHeadshot(SIZES);
  const rows = [
    { label: labels.role, value: identity.title },
    { label: labels.focus, value: identity.focusAreas.join(" · ") },
    { label: labels.basedIn, value: identity.timezoneNote },
  ];
  return (
    <section id="top" aria-labelledby="hero-title" className="relative z-10 pt-28 md:pt-36">
      <div className="container-site grid items-center gap-x-12 gap-y-10 lg:grid-cols-12">
        <div className="relative z-10 lg:col-span-7">
          <h1 id="hero-title" className="intro-rise font-display text-name">
            <span className="block">{identity.firstName}</span>
            <span className="block">{identity.lastName}</span>
          </h1>
          <p className="intro-settle mt-7 max-w-xl text-lead text-text">{identity.pitch}</p>

          <dl
            className="record intro-fade mt-9"
            style={{ "--intro-delay": "0.4s" } as React.CSSProperties}
          >
            {rows.map((row) => (
              <div key={row.label} className="record-row">
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
            <div className="record-row">
              <dt>{labels.status}</dt>
              <dd className="flex items-center gap-2.5 text-gold-text">
                <span className="pulse-dot" aria-hidden="true" />
                {identity.openTo}
              </dd>
            </div>
          </dl>

          <HeroCtas hasCv={hasCv} className="mt-9" />
        </div>

        <div className="row-start-1 lg:col-span-5 lg:row-start-auto lg:flex lg:justify-end">
          <HeadshotCircle
            hasHeadshot={hasHeadshot}
            sizes={SIZES}
            className="size-[8.5rem] sm:size-[16rem] lg:size-[21rem]"
          />
        </div>
      </div>

      <HeroMetricsRow />
    </section>
  );
}
