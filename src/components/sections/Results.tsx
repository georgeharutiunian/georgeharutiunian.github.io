import { quotaResults } from "@/content/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Bars run from 0% to 120%; the 100% line sits at 83.3%. */
const SCALE_MAX = 120;

export function Results({ index }: { index: string }) {
  return (
    <section id="results" aria-labelledby="results-title" className="relative z-10 section-pad">
      <div className="container-site">
        <SectionHeading
          id="results-title"
          index={index}
          eyebrow="Results · Quota attainment"
          title="I beat quota in every AE role, and the results grew each time."
          intro="112% at 10Web, 107% at Solicy, 102% at Zocdoc. Each bar fills to quota, then past it."
        />

        <ul className="space-y-12 md:space-y-14" data-quota-bars>
          {quotaResults.map((r) => {
            const fill = r.attainment / SCALE_MAX;
            const over = r.attainment - 100;
            return (
              <li key={r.company} data-reveal className="quota-row">
                <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
                  <h3 className="font-display text-h3">{r.company}</h3>
                  <p className="flex items-baseline gap-3">
                    <span className="sr-only">
                      {r.attainment}% of quota, {over}% above target
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-mono text-[clamp(1.75rem,1.3rem+1.6vw,2.75rem)] leading-none font-medium text-gold-text"
                    >
                      <span className="quota-pct" data-to={r.attainment}>
                        {r.attainment}
                      </span>
                      %
                    </span>
                    <span
                      aria-hidden="true"
                      className="rounded-full border border-success/40 px-2 py-0.5 font-mono text-[0.6875rem] tracking-wide text-success"
                    >
                      ▲ {over}% above quota
                    </span>
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="relative mt-10 h-3.5 rounded-full bg-[var(--bar-track)]"
                >
                  <div
                    className="quota-fill absolute inset-0 origin-left rounded-full bg-gold light:shadow-[inset_0_0_0_1px_rgba(138,94,15,0.55)]"
                    style={{ "--fill": fill } as React.CSSProperties}
                    data-fill={fill}
                    data-quota={100 / SCALE_MAX}
                  />
                  {/* Marked 100% quota line */}
                  <div
                    className="absolute -top-2.5 -bottom-2.5 w-px bg-text/70"
                    style={{ left: `${(100 / SCALE_MAX) * 100}%` }}
                  >
                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 font-mono text-[0.625rem] tracking-widest whitespace-nowrap text-muted uppercase">
                      100% quota
                    </span>
                  </div>
                  {/* Gold overshoot tick */}
                  <div
                    className="quota-tick absolute top-1/2 h-7 w-[3px] -translate-y-1/2 rounded-full bg-gold shadow-[0_0_0_3px_var(--bg),0_0_18px_var(--gold-glow)]"
                    style={{ left: `calc(${fill * 100}% - 1.5px)` }}
                  />
                </div>

                <p className="mt-4 font-mono text-[0.75rem] tracking-wide text-muted">
                  {r.actual} {r.period} <span className="text-muted/60">vs</span> {r.quota}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
