import { Fragment } from "react";
import { cn } from "./cn";

export function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
  id,
  className,
}: {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  id: string;
  className?: string;
}) {
  return (
    <header className={cn("mb-12 max-w-3xl md:mb-16", className)} data-reveal>
      <p className="flex items-center gap-3 eyebrow">
        <span className="mono-num">{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-gold" />
        {/* Long labels wrap at the "·" separators, never inside a phrase */}
        <span>
          {eyebrow.split(" · ").map((part, i, parts) => (
            <Fragment key={part}>
              {i > 0 ? " " : null}
              <span className="whitespace-nowrap">
                {part}
                {i < parts.length - 1 ? " ·" : null}
              </span>
            </Fragment>
          ))}
        </span>
      </p>
      <h2 id={id} className="mt-5 text-h2">
        {title}
      </h2>
      {intro ? <p className="mt-6 max-w-2xl text-lead text-muted">{intro}</p> : null}
    </header>
  );
}
