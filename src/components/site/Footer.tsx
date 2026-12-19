import { ArrowUp } from "lucide-react";
import { identity, links } from "@/content/profile";
import { ReduceMotionSwitch } from "./ReduceMotionSwitch";

export function Footer() {
  const year = 2026;
  return (
    <footer className="relative z-10 border-t border-line">
      <div className="container-site flex flex-col gap-8 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-2xl tracking-tight">{identity.name}</p>
          <p className="mt-2 text-sm text-muted">
            {identity.title} · {identity.location}
          </p>
          <p className="mt-4 font-mono text-xs text-muted">
            Built with Next.js · Designed and built with Claude Code
          </p>
        </div>
        <div className="flex flex-col items-start gap-4 md:items-end">
          <div className="no-print flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="link-sweep text-sm"
            >
              LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href="#top" className="link-sweep inline-flex items-center gap-1.5 text-sm">
              <ArrowUp aria-hidden="true" className="size-3.5" /> Back to top
            </a>
          </div>
          <div className="no-print">
            <ReduceMotionSwitch />
          </div>
          <p className="font-mono text-[0.6875rem] text-muted">
            © {year} {identity.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
