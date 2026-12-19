import type { CSSProperties } from "react";
import { tools, type ToolId } from "@/content/profile";
import { cn } from "./cn";
import { toolLogos } from "./logos";

type Size = "xs" | "sm" | "md" | "lg";

const HEIGHT: Record<Size, number> = { xs: 14, sm: 18, md: 26, lg: 34 };
const LABEL: Record<Size, string> = {
  xs: "text-[0.75rem]",
  sm: "text-[0.8125rem]",
  md: "text-[1.0625rem]",
  lg: "text-[1.3rem]",
};

/**
 * A sales tool's real logo, in one consistent style: monochrome (ivory in dark
 * mode, navy in light mode, via currentColor) and full color on hover when it
 * sits inside a `.logo-host` element.
 */
export function ToolLogo({
  id,
  size = "sm",
  showLabel,
  className,
  decorative = false,
  withFormerName = false,
}: {
  id: ToolId;
  size?: Size;
  /** Override: force the text label on/off. */
  showLabel?: boolean;
  className?: string;
  /** Hide the name from screen readers (when it's already announced nearby). */
  decorative?: boolean;
  /** Add the tool's former name, e.g. "Brevo (Sendinblue)". */
  withFormerName?: boolean;
}) {
  const asset = toolLogos[id];
  const name = withFormerName ? toolName(id) : tools[id].name;
  const label = showLabel ?? asset.label;
  // Wordmarks without a text label get a little more height at chip size.
  const boost = asset.kind === "file" && !asset.label && size === "xs" ? 1.25 : 1;
  const h = Math.round(HEIGHT[size] * (asset.scale ?? 1) * boost);

  let mark: React.ReactNode;
  if (asset.kind === "si") {
    mark = (
      <svg
        viewBox="0 0 24 24"
        width={h}
        height={h}
        aria-hidden="true"
        focusable="false"
        className="si-logo shrink-0 transition-colors duration-300"
        style={{ "--brand": `#${asset.hex}` } as CSSProperties}
      >
        <path d={asset.path} fill="currentColor" />
      </svg>
    );
  } else {
    const w = Math.round(h * asset.ratio);
    mark = (
      <span className="logo-swap shrink-0" style={{ width: w, height: h }} aria-hidden="true">
        <span
          className="logo-mono"
          style={{ width: w, height: h, "--logo": `url(${asset.mono})` } as CSSProperties}
        />
        {/* eslint-disable-next-line @next/next/no-img-element -- original brand file, shown on hover */}
        <img
          src={asset.color}
          alt=""
          width={w}
          height={h}
          loading="lazy"
          decoding="async"
          className="logo-color"
          style={{ width: w, height: h }}
        />
      </span>
    );
  }

  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      {mark}
      {label ? (
        <span
          className={cn("logo-label font-medium tracking-tight", LABEL[size])}
          aria-hidden={decorative || undefined}
        >
          {name}
        </span>
      ) : decorative ? null : (
        <span className="sr-only">{name}</span>
      )}
    </span>
  );
}

/** A tool's name with its former name, if it has one: "Brevo (Sendinblue)". */
export function toolName(id: ToolId) {
  const t = tools[id];
  return t.formerly ? `${t.name} (${t.formerly})` : t.name;
}
