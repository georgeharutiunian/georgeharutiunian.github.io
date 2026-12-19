import { ChevronDown } from "lucide-react";
import { experience, experienceNote, sectionCopy } from "@/content/profile";
import { EmployerLogo } from "@/components/ui/EmployerLogo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ToolLogo, toolName } from "@/components/ui/ToolLogo";

const VISIBLE_BULLETS = 3;

export function Experience({ index }: { index: string }) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="relative z-10 section-pad"
    >
      <div className="container-site">
        <SectionHeading
          id="experience-title"
          index={index}
          eyebrow={sectionCopy.experience.eyebrow}
          title={sectionCopy.experience.title}
          intro={sectionCopy.experience.intro}
        />

        <div className="timeline relative" data-timeline>
          {/* The gold line draws down as you scroll */}
          <svg
            aria-hidden="true"
            className="absolute top-2 left-[15px] h-[calc(100%-1rem)] w-[2px] overflow-visible md:left-[23px]"
            preserveAspectRatio="none"
            viewBox="0 0 2 100"
          >
            <line
              x1="1"
              y1="0"
              x2="1"
              y2="100"
              stroke="var(--border-strong)"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="1"
              y1="0"
              x2="1"
              y2="100"
              stroke="var(--gold)"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              className="timeline-progress origin-top [transform-box:fill-box]"
            />
          </svg>

          <ol className="space-y-14 md:space-y-20">
            {experience.map((company) => (
              <li key={company.id} className="relative pl-12 md:pl-20">
                <div data-reveal className="flex flex-wrap items-center gap-x-5 gap-y-3">
                  <span className="flex h-9 items-center text-text">
                    <EmployerLogo id={company.id} name={company.name} height={24} />
                  </span>
                  <p className="text-sm text-muted">{company.oneLiner}</p>
                </div>

                <ol className="mt-6 space-y-6">
                  {company.roles.map((role) => {
                    const shown = role.bullets.slice(0, VISIBLE_BULLETS);
                    const hidden = role.bullets.slice(VISIBLE_BULLETS);
                    return (
                      <li key={role.id} className="timeline-role relative" data-timeline-node>
                        <span
                          aria-hidden="true"
                          className="timeline-node absolute top-7 -left-12 grid size-[32px] place-items-center md:-left-20 md:size-[48px]"
                        >
                          <span className="node-glow absolute inset-0 rounded-full" />
                          <span className="node-dot relative grid size-[32px] place-items-center rounded-full border border-line-strong bg-bg font-mono text-[0.5625rem] font-semibold tracking-wider text-muted md:size-[40px] md:text-[0.625rem]">
                            {role.level}
                          </span>
                        </span>
                        <article data-reveal className="card card-hairline p-6 sm:p-8">
                          <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                            <div>
                              <h3 className="font-display text-[1.35rem] leading-tight sm:text-[1.55rem]">
                                {role.title}
                                <span className="sr-only">, {company.name}</span>
                              </h3>
                              {role.badge ? (
                                <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-success/40 px-2.5 py-0.5 font-mono text-[0.6875rem] tracking-wide text-success">
                                  ▲ {role.badge}
                                </span>
                              ) : null}
                            </div>
                            <p className="font-mono text-[0.8125rem] whitespace-nowrap text-gold-text">
                              <time dateTime={role.startISO}>{role.start}</time> –{" "}
                              {role.endISO ? (
                                <time dateTime={role.endISO}>{role.end}</time>
                              ) : (
                                role.end
                              )}
                            </p>
                          </div>
                          <p className="mt-3 text-sm text-muted">
                            {[role.employment, `${role.location} (${role.workType.toLowerCase()})`]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                          {role.quota ? (
                            <p className="mt-4 inline-flex flex-wrap items-baseline gap-2 rounded-lg border border-line bg-surface-2/50 px-3 py-2 text-sm">
                              <span className="font-mono text-[0.6875rem] tracking-[0.14em] text-gold-text uppercase">
                                Quota
                              </span>
                              <span>{role.quota}</span>
                            </p>
                          ) : null}
                          <ul className="mt-5 space-y-2.5 text-[0.975rem] leading-relaxed">
                            {shown.map((b) => (
                              <li
                                key={b}
                                className="relative pl-5 before:absolute before:top-[0.7em] before:left-0 before:h-px before:w-2.5 before:bg-gold"
                              >
                                {b}
                              </li>
                            ))}
                          </ul>
                          {hidden.length ? (
                            <details className="group mt-2.5">
                              <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 rounded-full py-1 text-sm font-medium text-gold-text [&::-webkit-details-marker]:hidden">
                                <span className="group-open:hidden">Show {hidden.length} more</span>
                                <span className="hidden group-open:inline">Show less</span>
                                <ChevronDown
                                  aria-hidden="true"
                                  className="size-4 transition-transform group-open:rotate-180"
                                />
                              </summary>
                              <ul className="mt-2.5 space-y-2.5 text-[0.975rem] leading-relaxed">
                                {hidden.map((b) => (
                                  <li
                                    key={b}
                                    className="relative pl-5 before:absolute before:top-[0.7em] before:left-0 before:h-px before:w-2.5 before:bg-gold"
                                  >
                                    {b}
                                  </li>
                                ))}
                              </ul>
                            </details>
                          ) : null}
                          {role === company.roles[company.roles.length - 1] ? (
                            <div className="mt-6 border-t border-line pt-5">
                              <ul
                                className="flex flex-wrap gap-2"
                                aria-label={`Stack at ${company.name}`}
                              >
                                {company.stack.map((t) => (
                                  <li key={t} className="logo-host chip" title={toolName(t)}>
                                    <ToolLogo id={t} size="xs" withFormerName />
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ) : null}
                        </article>
                      </li>
                    );
                  })}
                </ol>
              </li>
            ))}
          </ol>
          <p
            data-reveal
            className="mt-14 max-w-2xl pl-12 text-sm leading-relaxed text-muted md:pl-20"
          >
            {experienceNote}
          </p>
        </div>
      </div>
    </section>
  );
}
