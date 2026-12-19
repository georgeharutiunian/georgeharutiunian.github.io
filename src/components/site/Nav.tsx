"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { m } from "motion/react";
import { ArrowUpRight, Command, Download, Menu, Search, Timer, X } from "lucide-react";
import { cvPath, identity, links, navSections } from "@/content/profile";
import { openCommandMenu, openRecruiterView } from "@/lib/ui-events";
import { scrollToSection } from "@/lib/scroll";
import { cn } from "@/components/ui/cn";
import { Magnetic } from "@/components/motion/Magnetic";
import { ThemeToggle } from "./ThemeToggle";

const subscribeNoop = () => () => {};
const isMacClient = () => /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent);

export function Nav({ hasCv, showVideo }: { hasCv: boolean; showVideo: boolean }) {
  // The video link only appears once profile.videoUrl is set.
  const sections = useMemo(
    () =>
      showVideo
        ? [...navSections.slice(0, 6), { id: "video", label: "Video" }, navSections[6]]
        : [...navSections],
    [showVideo],
  );
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isMac = useSyncExternalStore(subscribeNoop, isMacClient, () => true);

  // Shrink + background once the page has scrolled a little.
  useEffect(() => {
    const sentinel = document.getElementById("scroll-sentinel");
    if (!sentinel) return;
    const io = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    io.observe(sentinel);
    return () => io.disconnect();
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    const ids = sections.map((s) => s.id);
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) =>
          visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0),
        );
        let best: string | null = null;
        let bestRatio = 0;
        for (const id of ids) {
          const r = visible.get(id) ?? 0;
          if (r > bestRatio) {
            best = id;
            bestRatio = r;
          }
        }
        setActive(best);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.01, 0.5, 1] },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);

  // Open/close the full-screen mobile menu (native modal dialog: focus trap + Esc).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (menuOpen && !dialog.open) {
      dialog.showModal();
      document.documentElement.classList.add("dialog-open");
    } else if (!menuOpen && dialog.open) {
      dialog.close();
    }
  }, [menuOpen]);

  const go = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (menuOpen) {
      setMenuOpen(false);
      // Let the dialog close (and restore focus) before scrolling.
      requestAnimationFrame(() => scrollToSection(id));
    } else {
      scrollToSection(id);
    }
  };

  return (
    <header className="no-print fixed inset-x-0 top-0 z-50" data-scrolled={scrolled || undefined}>
      {/* Background appears and tightens on scroll (transform/opacity only: no layout shift) */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-x-0 top-0 h-[72px] origin-top border-b border-line backdrop-blur-xl transition-[opacity,transform] duration-500 ease-[var(--ease-expo)]",
          scrolled ? "scale-y-[0.86] opacity-100" : "opacity-0",
        )}
        style={{ background: "var(--nav-bg)" }}
      />
      <nav
        aria-label="Main"
        className={cn(
          "relative container-site flex h-[72px] items-center gap-4 transition-transform duration-500 ease-[var(--ease-expo)]",
          scrolled && "-translate-y-[5px]",
        )}
      >
        <a
          href="#top"
          onClick={go("top")}
          className={cn(
            "grid size-10 shrink-0 place-items-center rounded-full border border-gold/70 font-display text-[0.95rem] font-semibold tracking-tight text-gold-text transition-transform duration-500",
            scrolled && "scale-90",
          )}
        >
          {identity.initials}
          <span className="sr-only">: {identity.name}, back to top</span>
        </a>

        <ul className="ml-4 hidden items-center gap-1 lg:flex">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                onClick={go(s.id)}
                aria-current={active === s.id ? "location" : undefined}
                className={cn(
                  "relative rounded-full px-3 py-2 text-[0.875rem] text-muted transition-colors hover:text-text aria-[current=location]:text-text",
                )}
              >
                {s.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-3 -bottom-0.5 h-px origin-left bg-gold transition-transform duration-500 ease-[var(--ease-expo)]",
                    active === s.id ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={openCommandMenu}
            className="hidden h-10 items-center gap-2 rounded-full border border-line px-3 text-[0.8125rem] text-muted transition-colors hover:border-gold hover:text-text md:inline-flex"
            aria-keyshortcuts={isMac ? "Meta+K" : "Control+K"}
          >
            <Search aria-hidden="true" className="size-4" strokeWidth={1.8} />
            <span className="sr-only">Open command menu, </span>
            <kbd className="flex items-center gap-0.5 font-mono text-[0.75rem]">
              {isMac ? (
                <>
                  <Command aria-hidden="true" className="size-3" />
                  <span className="sr-only">Command </span>
                </>
              ) : (
                "Ctrl "
              )}
              K
            </kbd>
          </button>
          <button
            type="button"
            onClick={openCommandMenu}
            className="grid size-10 place-items-center rounded-full border border-line text-text md:hidden"
            aria-label="Open command menu"
          >
            <Search aria-hidden="true" className="size-[18px]" strokeWidth={1.8} />
          </button>
          <ThemeToggle />
          <Magnetic className="hidden sm:block">
            <a
              href={links.calendly}
              target="_blank"
              rel="noopener noreferrer"
              data-track="calendly-click"
              className="btn btn-primary btn-sm"
            >
              Book a call
              <span className="sr-only"> (opens Calendly in a new tab)</span>
            </a>
          </Magnetic>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="grid size-10 place-items-center rounded-full border border-line text-text lg:hidden"
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
          >
            <Menu aria-hidden="true" className="size-[18px]" strokeWidth={1.8} />
          </button>
        </div>
      </nav>
      {/* Gold hairline under the nav (draws left to right in the intro) */}
      <div
        aria-hidden="true"
        className={cn(
          "nav-hairline absolute inset-x-0 top-[71px] hairline origin-left opacity-60 transition-transform duration-500 ease-[var(--ease-expo)]",
          scrolled && "-translate-y-[10px]",
        )}
      />

      <dialog
        ref={dialogRef}
        className="sheet lg:hidden"
        aria-label="Menu"
        onClose={() => {
          setMenuOpen(false);
          document.documentElement.classList.remove("dialog-open");
        }}
      >
        <div className="sheet-panel flex h-full flex-col bg-bg px-6 pt-5 pb-8" data-lenis-prevent>
          <div className="flex items-center justify-between">
            <span className="grid size-10 place-items-center rounded-full border border-gold/70 font-display text-[0.95rem] font-semibold text-gold-text">
              {identity.initials}
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="grid size-11 place-items-center rounded-full border border-line"
              aria-label="Close menu"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>
          {menuOpen ? (
            <nav aria-label="Mobile" className="mt-10 flex-1 overflow-y-auto">
              <ul className="space-y-1">
                {sections.map((s, i) => (
                  <m.li
                    key={s.id}
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 + i * 0.055, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <a
                      href={`#${s.id}`}
                      onClick={go(s.id)}
                      className="flex items-baseline gap-4 py-2 font-display text-[2.1rem] leading-tight tracking-tight"
                    >
                      <span className="mono-num text-xs text-gold-text">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {s.label}
                    </a>
                  </m.li>
                ))}
              </ul>
              <m.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="mt-10 flex flex-col gap-3"
              >
                <a
                  href={links.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="calendly-click"
                  className="btn btn-primary"
                >
                  Book a 30-min call <ArrowUpRight aria-hidden="true" className="size-4" />
                  <span className="sr-only"> (opens Calendly in a new tab)</span>
                </a>
                <a
                  href="#recruiter"
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    requestAnimationFrame(() => openRecruiterView());
                  }}
                  className="btn btn-outline"
                >
                  <Timer aria-hidden="true" className="size-4" /> 30-second recruiter view
                </a>
                {hasCv ? (
                  <a href={cvPath} download data-track="cv-download" className="btn btn-ghost">
                    <Download aria-hidden="true" className="size-4" /> Download CV (PDF)
                  </a>
                ) : null}
              </m.div>
            </nav>
          ) : null}
        </div>
      </dialog>
    </header>
  );
}
