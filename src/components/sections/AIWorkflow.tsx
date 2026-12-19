import { aiTools, aiWorkflow, aiWorkflowCertNote, sectionCopy } from "@/content/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TodoBadge } from "@/components/ui/TodoBadge";
import { ToolLogo } from "@/components/ui/ToolLogo";

const copy = sectionCopy.aiWorkflow;

export function AIWorkflow({ index }: { index: string }) {
  return (
    <section id="ai-workflow" aria-labelledby="ai-title" className="relative z-10 section-pad">
      <div className="container-site">
        <SectionHeading
          id="ai-title"
          index={index}
          eyebrow={copy.eyebrow}
          title={copy.title}
          intro={copy.intro}
        />

        <div className="flow relative">
          {/* Gold rail linking the steps (across on desktop, down on phones), with a slow pulse */}
          <div aria-hidden="true" className="flow-rail">
            <span className="flow-pulse" />
          </div>

          <ol className="grid gap-5 lg:grid-cols-4 lg:gap-6">
            {aiWorkflow.map((step, i) => {
              const ai = step.tools.filter((t) => aiTools.includes(t));
              const stack = step.tools.filter((t) => !aiTools.includes(t));
              return (
                <li key={step.id} data-reveal className="flow-step relative flex">
                  <span aria-hidden="true" className="flow-node">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="card card-hairline flex w-full flex-col p-6">
                    <h3 className="font-display text-[1.25rem] leading-snug">
                      {step.title}
                      {step.needsReview ? <TodoBadge note="review" /> : null}
                    </h3>
                    <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted">
                      {step.body}
                    </p>
                    {ai.length ? (
                      <div className="mt-6">
                        <p className="flow-label text-gold-text">{copy.aiLabel}</p>
                        <ul className="mt-2.5 flex flex-wrap gap-2" aria-label={copy.aiLabel}>
                          {ai.map((t) => (
                            <li key={t} className="logo-host chip chip-ai">
                              <ToolLogo id={t} size="xs" />
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                    {stack.length ? (
                      <div className={ai.length ? "mt-4" : "mt-6"}>
                        <p className="flow-label text-muted">{copy.toolsLabel}</p>
                        <ul className="mt-2.5 flex flex-wrap gap-2" aria-label={copy.toolsLabel}>
                          {stack.map((t) => (
                            <li key={t} className="logo-host chip">
                              <ToolLogo id={t} size="xs" />
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <p
          data-reveal
          className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.95rem] text-muted"
        >
          <span className="inline-block h-px w-8 bg-gold" aria-hidden="true" />
          {aiWorkflowCertNote}
          <a href="#education" className="link-sweep font-medium text-gold-text">
            See certifications
          </a>
        </p>
      </div>
    </section>
  );
}
