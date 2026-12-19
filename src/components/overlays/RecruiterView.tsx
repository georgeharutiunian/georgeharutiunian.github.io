"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ArrowUpRight, Copy, Download, Mail, Phone, Printer, X } from "lucide-react";
import {
  cvPath,
  headlineMetrics,
  headshot,
  identity,
  links,
  topSkills,
  topTools,
} from "@/content/profile";
import { track } from "@/lib/analytics";
import { copyEmail } from "@/lib/clipboard";
import { RECRUITER_HASH } from "@/lib/ui-events";
import { formatParts } from "@/components/ui/Counter";
import { LinkedInIcon, TelegramIcon, WhatsAppIcon } from "@/components/ui/BrandIcon";
import { Photo, PhotoPlaceholder } from "@/components/ui/Photo";
import { ToolLogo } from "@/components/ui/ToolLogo";
import { cn } from "@/components/ui/cn";

/** "https://wa.me/123/" → "wa.me/123", for the printed page. */
const bareUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/**
 * 30-second recruiter view. A native modal <dialog> (focus trap, Esc to close),
 * opened by the URL hash #recruiter so it can be linked to directly. Printable.
 * Its content renders on first open, so it adds nothing to the initial page load.
 */
export function RecruiterView({ hasCv, hasHeadshot }: { hasCv: boolean; hasHeadshot: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [ready, setReady] = useState(false);

  const open = useCallback(() => {
    const dialog = ref.current;
    if (!dialog || dialog.open) return;
    flushSync(() => setReady(true)); // render the panel before the dialog takes focus
    dialog.showModal();
    document.documentElement.classList.add("dialog-open");
    track("recruiter-view-open");
  }, []);

  const close = useCallback(() => {
    ref.current?.close();
  }, []);

  useEffect(() => {
    const sync = () => {
      if (window.location.hash === RECRUITER_HASH) open();
      else if (ref.current?.open) ref.current.close(); // Back button
    };
    const first = requestAnimationFrame(sync); // a shared #recruiter link opens it on load
    window.addEventListener("hashchange", sync);
    const beforePrint = () => {
      if (ref.current?.open) document.documentElement.classList.add("printing-recruiter");
    };
    const afterPrint = () => document.documentElement.classList.remove("printing-recruiter");
    window.addEventListener("beforeprint", beforePrint);
    window.addEventListener("afterprint", afterPrint);
    return () => {
      cancelAnimationFrame(first);
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("beforeprint", beforePrint);
      window.removeEventListener("afterprint", afterPrint);
    };
  }, [open]);

  const onClose = () => {
    document.documentElement.classList.remove("dialog-open");
    if (window.location.hash === RECRUITER_HASH) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  };

  const print = () => {
    document.documentElement.classList.add("printing-recruiter");
    window.print();
  };

  return (
    <dialog
      ref={ref}
      id="recruiter"
      aria-labelledby={ready ? "recruiter-title" : undefined}
      className="sheet"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      {ready ? (
        <div
          className="pointer-events-none flex h-full w-full items-end justify-center sm:items-center sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div
            className="sheet-panel pointer-events-auto relative max-h-[92dvh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-line-strong bg-bg shadow-[0_40px_120px_-40px_rgba(0,0,0,0.8)] sm:rounded-3xl"
            data-lenis-prevent
          >
            <div className="no-print sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-bg/90 px-6 py-3 backdrop-blur sm:px-8">
              <p className="eyebrow">30-second recruiter view</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={print}
                  className="inline-flex h-9 items-center gap-2 rounded-full border border-line px-3 text-[0.8125rem] text-muted hover:border-gold hover:text-text"
                >
                  <Printer aria-hidden="true" className="size-4" /> Print
                </button>
                <button
                  type="button"
                  onClick={close}
                  className="grid size-9 place-items-center rounded-full border border-line hover:border-gold"
                  aria-label="Close recruiter view"
                >
                  <X aria-hidden="true" className="size-4" />
                </button>
              </div>
            </div>

            <div className="px-6 pt-7 pb-8 sm:px-8">
              <div className="flex items-center gap-5">
                <span className="photo-frame relative block size-20 shrink-0 overflow-hidden rounded-full border border-gold/60 p-1 sm:size-24">
                  <span className="relative block size-full overflow-hidden rounded-full">
                    {hasHeadshot ? (
                      <Photo
                        {...headshot}
                        alt={headshot.alt}
                        sizes="96px"
                        className="h-full w-full"
                        objectPosition="50% 45%"
                      />
                    ) : (
                      <PhotoPlaceholder />
                    )}
                    <span className="photo-vignette" aria-hidden="true" />
                  </span>
                </span>
                <div>
                  <h2
                    id="recruiter-title"
                    className="font-display text-[1.9rem] leading-tight sm:text-[2.2rem]"
                  >
                    {identity.name}
                  </h2>
                  <p className="mt-1 font-display text-lg text-gold-text">{identity.title}</p>
                </div>
              </div>

              <p className="mt-6 flex items-start gap-2.5 text-[0.95rem]">
                <span className="pulse-dot mt-2" aria-hidden="true" />
                {identity.openTo}
              </p>
              <p className="mt-1.5 pl-[1.125rem] font-mono text-[0.75rem] text-muted">
                {identity.timezoneNote}
              </p>

              <h3 className="mt-8 eyebrow">Headline metrics</h3>
              <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {headlineMetrics.map((m) => (
                  <div
                    key={m.id}
                    className={cn(
                      "rounded-2xl border border-line bg-surface p-4",
                      m.id === "quota" && "col-span-2",
                    )}
                  >
                    <dd className="font-mono text-[1.35rem] leading-none font-medium text-gold-text">
                      {formatParts(
                        m.parts,
                        m.parts.map((p) => p.value),
                        m.separator,
                      )}
                    </dd>
                    <dt className="mt-2 text-[0.8125rem] leading-snug text-muted">
                      {m.label}
                      {m.detail ? (
                        <span className="block font-mono text-[0.6875rem]">{m.detail}</span>
                      ) : null}
                    </dt>
                  </div>
                ))}
              </dl>

              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="eyebrow">Target roles</h3>
                  <ul className="mt-3 space-y-1.5">
                    {identity.targetRoles.map((r) => (
                      <li key={r} className="flex items-center gap-2.5 font-medium">
                        <span aria-hidden="true" className="size-1.5 rotate-45 bg-gold" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="eyebrow">Top skills</h3>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {topSkills.map((s) => (
                      <li key={s} className="chip text-[0.75rem]">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <h3 className="mt-8 eyebrow">Top tools</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {topTools.map((t) => (
                  <li key={t} className="logo-host chip">
                    <ToolLogo id={t} size="xs" />
                  </li>
                ))}
              </ul>

              <h3 className="mt-8 eyebrow">Contact</h3>
              <div className="no-print mt-4 flex flex-wrap gap-2.5">
                <a
                  href={links.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="calendly-click"
                  className="btn btn-primary btn-sm"
                >
                  Book a 30-min call <ArrowUpRight aria-hidden="true" className="size-4" />
                  <span className="sr-only"> (opens Calendly in a new tab)</span>
                </a>
                {hasCv ? (
                  <a
                    href={cvPath}
                    download
                    data-track="cv-download"
                    className="btn btn-outline btn-sm"
                  >
                    <Download aria-hidden="true" className="size-4" /> Download CV
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={() => copyEmail(links.email)}
                  className="btn btn-outline btn-sm"
                >
                  <Copy aria-hidden="true" className="size-4" /> Copy email
                </button>
              </div>
              <ul className="mt-5 grid gap-2 text-sm sm:grid-cols-2">
                <li>
                  <a
                    href={`mailto:${links.email}`}
                    data-print={links.email}
                    className="link-sweep inline-flex items-center gap-2"
                  >
                    <Mail aria-hidden="true" className="size-4 text-gold-text" /> {links.email}
                  </a>
                </li>
                <li>
                  <a href={links.tel} className="link-sweep inline-flex items-center gap-2">
                    <Phone aria-hidden="true" className="size-4 text-gold-text" />{" "}
                    {links.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={links.whatsapp}
                    data-print={bareUrl(links.whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-sweep inline-flex items-center gap-2"
                  >
                    <WhatsAppIcon className="size-4 text-gold-text" /> WhatsApp
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
                <li>
                  <a
                    href={links.telegram}
                    data-print={bareUrl(links.telegram)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-sweep inline-flex items-center gap-2"
                  >
                    <TelegramIcon className="size-4 text-gold-text" /> Telegram
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
                <li className="sm:col-span-2">
                  <a
                    href={links.linkedin}
                    data-print={bareUrl(links.linkedin)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-sweep inline-flex items-center gap-2 text-gold-text"
                  >
                    <LinkedInIcon size={13} /> <span className="text-text">LinkedIn</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
