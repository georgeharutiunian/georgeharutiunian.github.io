/**
 * GoatCounter custom events. Safe to call anywhere: if the script was blocked
 * (ad blocker) or analytics is off, this does nothing.
 */
export type TrackedEvent =
  | "cv-download"
  | "calendly-click"
  | "email-copy"
  | "form-submit"
  | "recruiter-view-open";

type GoatCounter = { count?: (opts: { path: string; title?: string; event?: boolean }) => void };

export function track(event: TrackedEvent | string) {
  if (typeof window === "undefined") return;
  try {
    const gc = (window as unknown as { goatcounter?: GoatCounter }).goatcounter;
    gc?.count?.({ path: event, title: event, event: true });
  } catch {
    // Never let analytics break the page.
  }
}
