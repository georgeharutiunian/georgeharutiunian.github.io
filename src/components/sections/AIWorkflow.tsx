import { ArrowRight } from "lucide-react";
import { aiWorkflow, aiWorkflowCertNote } from "@/content/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TodoBadge } from "@/components/ui/TodoBadge";
import { ToolLogo } from "@/components/ui/ToolLogo";

export function AIWorkflow({ index }: { index: string }) {
  return (
    <section id="ai-workflow" aria-labelledby="ai-title" className="relative z-10 section-pad">
      <div className="container-site">
        <SectionHeading
          id="ai-title"
          index={index}
          eyebrow="AI sales workflow · Claude"
          title="My AI-assisted sales workflow."
          intro="Four steps from first research to a clean CRM, with Claude and the tools I sell with every day."
        />

        <ol className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {aiWorkflow.map((step, i) => (
            <li key={step.id} data-reveal className="relative flex">
              <div className="card card-hairline flex w-full flex-col p-6">
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-full border border-gold/60 font-mono text-[0.8125rem] text-gold-text">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {step.needsReview ? <TodoBadge note="review" /> : null}
                </div>
                <h3 className="mt-5 font-display text-[1.25rem] leading-snug">{step.title}</h3>
                <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted">{step.body}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tools">
                  {step.tools.map((t) => (
                    <li key={t} className="logo-host chip">
                      <ToolLogo id={t} size="xs" />
                    </li>
                  ))}
                </ul>
              </div>
              {i < aiWorkflow.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 -right-[26px] z-10 hidden size-7 -translate-y-1/2 place-items-center rounded-full border border-line bg-bg text-gold-text lg:grid"
                >
                  <ArrowRight className="size-3.5" />
                </span>
              ) : null}
            </li>
          ))}
        </ol>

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
