"use client";

import { useEffect, useRef, useState } from "react";
import { Command } from "cmdk";
import {
  ArrowUpRight,
  Contrast,
  Copy,
  CornerDownLeft,
  Download,
  Hash,
  Pause,
  Search,
  Timer,
} from "lucide-react";
import { useTheme } from "next-themes";
import { allSections, cvPath, links } from "@/content/profile";
import { track } from "@/lib/analytics";
import { copyEmail } from "@/lib/clipboard";
import { setReducedMotion } from "@/lib/motion-pref";
import { scrollToSection } from "@/lib/scroll";
import { openRecruiterView } from "@/lib/ui-events";
import { LinkedInIcon } from "@/components/ui/BrandIcon";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  hasCv: boolean;
  showVideo: boolean;
};

const itemClass =
  "group flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-[0.9375rem] text-muted outline-none select-none";

function Item({
  onSelect,
  children,
  value,
  keywords,
}: {
  onSelect: () => void;
  children: React.ReactNode;
  value: string;
  keywords?: string[];
}) {
  return (
    <Command.Item value={value} keywords={keywords} onSelect={onSelect} className={itemClass}>
      {children}
      <CornerDownLeft
        aria-hidden="true"
        className="cmdk-arrow ml-auto size-3.5 -translate-x-1 text-gold-text opacity-0 transition-all"
      />
    </Command.Item>
  );
}

export default function CommandMenuDialog({ open, onOpenChange, hasCv, showVideo }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [search, setSearch] = useState("");
  const { setTheme } = useTheme();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      // The dialog would focus cmdk's list container; typing should go to the search box.
      dialog.querySelector<HTMLInputElement>("[cmdk-input]")?.focus();
      document.documentElement.classList.add("dialog-open");
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  /** Close first, then act, so focus returns to the page before we move it. */
  const run = (action: () => void) => () => {
    onOpenChange(false);
    ref.current?.close();
    requestAnimationFrame(action);
  };

  const sections = allSections.filter((s) => s.id !== "video" || showVideo);

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-label="Command menu"
      onClose={() => {
        onOpenChange(false);
        setSearch("");
        document.documentElement.classList.remove("dialog-open");
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onOpenChange(false);
      }}
    >
      <div
        className="flex h-full w-full items-start justify-center px-4 pt-[12vh]"
        onClick={(e) => {
          if (e.target === e.currentTarget) onOpenChange(false);
        }}
      >
        <div
          className="sheet-panel w-full max-w-xl overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-[0_40px_120px_-40px_rgba(0,0,0,0.8)]"
          data-lenis-prevent
        >
          <Command label="Command menu" loop>
            <div className="flex items-center gap-3 border-b border-line px-4 transition-colors focus-within:border-gold">
              <Search aria-hidden="true" className="size-4 text-gold-text" />
              <Command.Input
                value={search}
                onValueChange={setSearch}
                placeholder="Jump to a section or run a command…"
                className="h-14 w-full bg-transparent text-[1rem] text-text outline-none placeholder:text-muted"
              />
              <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[0.6875rem] text-muted">
                esc
              </kbd>
            </div>
            <Command.List className="max-h-[min(60vh,26rem)] overflow-y-auto p-2">
              <Command.Empty className="px-3 py-6 text-center text-sm text-muted">
                No results.
              </Command.Empty>
              <Command.Group heading="Actions">
                <Item
                  value="Book a 30-min call"
                  keywords={["calendly", "meeting", "schedule"]}
                  onSelect={run(() => {
                    track("calendly-click");
                    window.open(links.calendly, "_blank", "noopener,noreferrer");
                  })}
                >
                  <ArrowUpRight aria-hidden="true" className="size-4 text-gold-text" /> Book a
                  30-min call
                </Item>
                <Item
                  value="Copy email"
                  keywords={["mail", "contact"]}
                  onSelect={run(() => void copyEmail(links.email))}
                >
                  <Copy aria-hidden="true" className="size-4 text-gold-text" /> Copy email
                </Item>
                {hasCv ? (
                  <Item
                    value="Download CV"
                    keywords={["resume", "pdf"]}
                    onSelect={run(() => {
                      track("cv-download");
                      const a = document.createElement("a");
                      a.href = cvPath;
                      a.download = "";
                      document.body.appendChild(a);
                      a.click();
                      a.remove();
                    })}
                  >
                    <Download aria-hidden="true" className="size-4 text-gold-text" /> Download CV
                  </Item>
                ) : null}
                <Item
                  value="Open LinkedIn"
                  keywords={["profile", "social"]}
                  onSelect={run(() => window.open(links.linkedin, "_blank", "noopener,noreferrer"))}
                >
                  <span className="grid size-4 place-items-center text-gold-text">
                    <LinkedInIcon size={12} />
                  </span>
                  Open LinkedIn
                </Item>
                <Item
                  value="Open 30-second recruiter view"
                  keywords={["summary", "recruiter", "print"]}
                  onSelect={run(openRecruiterView)}
                >
                  <Timer aria-hidden="true" className="size-4 text-gold-text" /> Open 30-second
                  recruiter view
                </Item>
                <Item
                  value="Toggle theme"
                  keywords={["dark", "light", "mode"]}
                  onSelect={run(() => {
                    const isLight = document.documentElement.classList.contains("light");
                    setTheme(isLight ? "dark" : "light");
                  })}
                >
                  <Contrast aria-hidden="true" className="size-4 text-gold-text" /> Toggle theme
                </Item>
                <Item
                  value="Toggle reduced motion"
                  keywords={["animation", "accessibility"]}
                  onSelect={run(() =>
                    setReducedMotion(!document.documentElement.classList.contains("reduce-motion")),
                  )}
                >
                  <Pause aria-hidden="true" className="size-4 text-gold-text" /> Toggle reduced
                  motion
                </Item>
              </Command.Group>
              <Command.Group heading="Jump to">
                {sections.map((s) => (
                  <Item
                    key={s.id}
                    value={`Go to ${s.label}`}
                    onSelect={run(() => scrollToSection(s.id))}
                  >
                    <Hash aria-hidden="true" className="size-4 text-gold-text" /> {s.label}
                  </Item>
                ))}
              </Command.Group>
            </Command.List>
          </Command>
        </div>
      </div>
    </dialog>
  );
}
