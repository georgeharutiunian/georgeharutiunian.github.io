/**
 * Motion preference: the OS "reduce motion" setting, overridable with the
 * footer switch (stored in localStorage). The inline boot script in layout.tsx
 * applies the same logic before first paint.
 */
const KEY = "gh-reduce-motion";
const EVENT = "gh:motion-change";

export function isReducedMotion(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.classList.contains("reduce-motion");
}

export function isMotionActive(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.classList.contains("motion");
}

export function setReducedMotion(reduce: boolean) {
  const root = document.documentElement;
  try {
    localStorage.setItem(KEY, reduce ? "1" : "0");
  } catch {
    // storage unavailable: still apply for this page view
  }
  if (reduce) {
    root.classList.add("reduce-motion");
    root.classList.remove("motion", "intro");
  } else {
    // Everything already on screen stays in its final state; only continuous
    // effects (smooth scroll, pinning, parallax, tilt, marquee) come back.
    document
      .querySelectorAll("[data-reveal], .counter, .quota-fill, .quota-tick, .timeline-progress")
      .forEach((el) => el.classList.add("is-revealed", "is-done"));
    root.classList.remove("reduce-motion");
    root.classList.add("motion");
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: { reduce } }));
}

export function subscribeMotion(callback: () => void) {
  window.addEventListener(EVENT, callback);
  return () => window.removeEventListener(EVENT, callback);
}

/** For useSyncExternalStore. */
export const getReducedSnapshot = () => isReducedMotion();
export const getReducedServerSnapshot = () => false;
