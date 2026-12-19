"use client";

import { useEffect } from "react";
import { isMotionActive, subscribeMotion } from "@/lib/motion-pref";
import { initScrollMotion } from "./scroll-lite";

type IdleWindow = Window & {
  __ghMotion?: boolean;
  requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

/** Screens that get Lenis and the pinned pipeline story (GSAP's own chunk). */
const DESKTOP_QUERY = "(min-width: 1024px)";

/**
 * Starts scroll motion after first paint, only when motion is allowed:
 * - everywhere: reveals, quota bars, timeline and parallax (./scroll-lite, no library);
 * - desktop-size screens: GSAP, ScrollTrigger and Lenis, lazily, in their own chunk.
 * Tears everything down when the visitor turns on reduced motion, and brings it
 * back when they turn it off.
 */
export function MotionRuntime() {
  useEffect(() => {
    const win = window as IdleWindow;
    const root = document.documentElement;
    const desktop = window.matchMedia(DESKTOP_QUERY);
    win.__ghMotion = true; // tells the boot script's safety net that JS is running

    let stopLite: (() => void) | undefined;
    let stopDesktop: (() => void) | undefined;
    let loading = false;

    // Safety net: if motion never started, show every final state.
    const fallback = window.setTimeout(() => {
      if (!stopLite) root.classList.remove("motion");
    }, 6000);

    const loadDesktop = () => {
      if (stopDesktop || loading || !desktop.matches || !isMotionActive()) return;
      loading = true;
      import("./runtime")
        .then(({ initMotion }) => {
          loading = false;
          if (!stopDesktop && isMotionActive()) stopDesktop = initMotion();
        })
        .catch(() => {
          // Native scrolling and the stepper layout still work without it.
          loading = false;
        });
    };
    const start = () => {
      if (!isMotionActive()) return;
      stopLite ??= initScrollMotion();
      loadDesktop();
    };
    const stop = () => {
      stopDesktop?.();
      stopDesktop = undefined;
      stopLite?.();
      stopLite = undefined;
    };

    let idleId = 0;
    const raf = requestAnimationFrame(() => {
      idleId = win.requestIdleCallback
        ? win.requestIdleCallback(start, { timeout: 1200 })
        : window.setTimeout(start, 120);
    });

    const unsubscribe = subscribeMotion(() => (isMotionActive() ? start() : stop()));
    desktop.addEventListener("change", loadDesktop);
    return () => {
      cancelAnimationFrame(raf);
      if (win.cancelIdleCallback) win.cancelIdleCallback(idleId);
      else window.clearTimeout(idleId);
      window.clearTimeout(fallback);
      desktop.removeEventListener("change", loadDesktop);
      unsubscribe();
      stop();
    };
  }, []);

  return null;
}
