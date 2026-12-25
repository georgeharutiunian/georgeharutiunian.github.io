import { ArrowUpRight, Award, GraduationCap, Languages as LanguagesIcon } from "lucide-react";
import { certifications, education, languages, sectionCopy } from "@/content/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Education({ index }: { index: string }) {
  return (
    <section id="education" aria-labelledby="education-title" className="relative z-10 section-pad">
      <div className="container-site">
        <SectionHeading
          id="education-title"
          index={index}
          eyebrow={sectionCopy.education.eyebrow}
          title={sectionCopy.education.title}
        />
        <div className="grid gap-4 lg:grid-cols-3">
          <div data-reveal className="card card-hairline p-6 sm:p-7">
            <h3 className="flex items-center gap-2 eyebrow">
              <GraduationCap aria-hidden="true" className="size-4" /> Education
            </h3>
            <ul className="mt-6 space-y-6">
              {education.map((e) => (
                <li key={e.school}>
                  <p className="font-display text-lg leading-snug">{e.degree}</p>
                  <p className="mt-1 text-[0.95rem] text-text">{e.field}</p>
                  <p className="mt-1 text-sm text-muted">
                    {e.school}
                    {e.location ? `, ${e.location}` : ""}
                  </p>
                  <p className="mt-2 font-mono text-[0.75rem] text-gold-text">{e.dates}</p>
                  <p className="mt-1 text-[0.8125rem] text-muted">{e.note}</p>
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal className="card card-hairline p-6 sm:p-7">
            <h3 className="flex items-center gap-2 eyebrow">
              <Award aria-hidden="true" className="size-4" /> Certifications
            </h3>
            <ul className="mt-6 space-y-5">
              {certifications.map((c) => {
                const meta = [c.issuer, c.year].filter(Boolean).join(" · ");
                return (
                  <li key={c.name} className="flex items-start gap-3">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rotate-45 bg-gold" />
                    <div>
                      <p className="font-medium">{c.name}</p>
                      {meta ? (
                        <p className="mt-0.5 font-mono text-[0.75rem] text-muted">{meta}</p>
                      ) : null}
                      {c.credentialUrl ? (
                        <a
                          href={c.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-[0.8125rem] font-medium text-text transition-colors hover:border-gold hover:text-gold-text"
                        >
                          Show credential
                          <ArrowUpRight aria-hidden="true" className="size-3.5" />
                          <span className="sr-only"> for {c.name} (opens in a new tab)</span>
                        </a>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div data-reveal className="card card-hairline p-6 sm:p-7">
            <h3 className="flex items-center gap-2 eyebrow">
              <LanguagesIcon aria-hidden="true" className="size-4" /> Languages
            </h3>
            <ul className="mt-6 space-y-5">
              {languages.map((l) => (
                <li
                  key={l.name}
                  className="flex items-baseline justify-between gap-4 border-b border-line pb-4 last:border-0 last:pb-0"
                >
                  <span className="font-display text-lg">{l.name}</span>
                  <span className="text-right text-sm text-muted">{l.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
