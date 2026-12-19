import type { CSSProperties } from "react";
import { cn } from "./cn";
import { employerLogos } from "./logos";

/** Employer logo in the site's monochrome style, or a wordmark placeholder. */
export function EmployerLogo({
  id,
  name,
  height = 22,
  className,
}: {
  id: string;
  name: string;
  height?: number;
  className?: string;
}) {
  const logo = employerLogos[id];
  if (!logo) {
    return (
      <span
        className={cn("font-display leading-none font-semibold tracking-tight", className)}
        style={{ fontSize: height * 1.05 }}
        aria-label={name}
        role="img"
      >
        {name}
      </span>
    );
  }
  const h = Math.round(height * (logo.scale ?? 1));
  const w = Math.round(h * logo.ratio);
  return (
    <span
      role="img"
      aria-label={name}
      className={cn("logo-mono", className)}
      style={{ width: w, height: h, "--logo": `url(${logo.src})` } as CSSProperties}
    />
  );
}
