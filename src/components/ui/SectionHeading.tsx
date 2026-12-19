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
      <p className="eyebrow flex items-center gap-3">
        <span className="mono-num">{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-gold" />
        <span>{eyebrow}</span>
      </p>
      <h2 id={id} className="mt-5 text-h2">
        {title}
      </h2>
      {intro ? <p className="mt-6 max-w-2xl text-lead text-muted">{intro}</p> : null}
    </header>
  );
}
