import { dealStories } from "@/content/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/motion/TiltCard";

export function Deals({ index }: { index: string }) {
  return (
    <section id="deals" aria-labelledby="deals-title" className="relative z-10 section-pad">
      <div className="container-site">
        <SectionHeading
          id="deals-title"
          index={index}
          eyebrow="Deal stories · Closed-won"
          title="Four deals, start to finish."
          intro="Context, what I did, and the result. Real accounts, real numbers."
        />
      </div>
      {/* Mobile: horizontal snap carousel. Desktop: 2 × 2 grid. */}
      <div
        role="region"
        aria-label="Deal stories, scroll sideways on small screens"
        tabIndex={0}
        className="deals-scroller container-site flex snap-x snap-mandatory [scrollbar-width:thin] gap-4 overflow-x-auto pb-6 md:grid md:snap-none md:grid-cols-2 md:gap-6 md:overflow-visible md:pb-0"
      >
        {dealStories.map((deal) => (
          <div
            key={deal.id}
            data-reveal
            className="w-[86%] max-w-[26rem] shrink-0 snap-center md:w-auto md:max-w-none"
          >
            <TiltCard className="card card-hairline group flex h-full flex-col p-6 transition-shadow duration-500 hover:shadow-[var(--shadow-card)] sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <p className="pt-1 eyebrow">{deal.company}</p>
                <p className="text-right">
                  <span className="block font-mono text-[clamp(2rem,1.6rem+1.6vw,2.9rem)] leading-none font-medium text-gold-text">
                    {deal.metric.value}
                  </span>
                  <span className="mt-1.5 block max-w-[11rem] font-mono text-[0.6875rem] leading-snug tracking-wide text-muted uppercase">
                    {deal.metric.label}
                  </span>
                </p>
              </div>
              <h3 className="mt-6 font-display text-[1.45rem] leading-tight sm:text-[1.6rem]">
                {deal.title}
              </h3>
              <dl className="mt-6 grid gap-4 border-t border-line pt-6 text-[0.95rem] leading-relaxed">
                {(
                  [
                    ["Context", deal.context],
                    ["What I did", deal.action],
                    ["Result", deal.result],
                  ] as const
                ).map(([term, text]) => (
                  <div key={term} className="grid gap-1 sm:grid-cols-[6.5rem_1fr] sm:gap-4">
                    <dt className="font-mono text-[0.6875rem] tracking-[0.14em] text-gold-text uppercase sm:pt-1">
                      {term}
                    </dt>
                    <dd className={term === "Result" ? "text-text" : "text-muted"}>{text}</dd>
                  </div>
                ))}
              </dl>
            </TiltCard>
          </div>
        ))}
      </div>
    </section>
  );
}
