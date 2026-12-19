"use client";

import { useEffect } from "react";
import { isMotionActive, subscribeMotion } from "@/lib/motion-pref";

type IdleWindow = Window & {
  __ghMotion?: boolean;
  requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

/**
 * Loads the scroll-motion runtime (GSAP, ScrollTrigger, Lenis) after first paint,
 * in its own chunk, and only when motion is allowed. Tears it down when the
 * visitor turns on reduced motion, and brings it back when they turn it off.
 */
export function MotionRuntime() {
  useEffect(() => {
    const win = window as IdleWindow;
    const root = document.documentElement;
    win.__ghMotion = true; // tells the boot script's safety net that JS is running

    let cleanup: (() => void) | undefined;
    let loading = false;

    // Safety net: if the runtime chunk can't load, show every final state.
    const fallback = window.setTimeout(() => {
      if (!cleanup) root.classList.remove("motion");
    }, 6000);

    const start = () => {
      if (cleanup || loading || !isMotionActive()) return;
      loading = true;
      import("./runtime")
        .then(({ initMotion }) => {
          loading = false;
          if (!cleanup && isMotionActive()) cleanup = initMotion();
        })
        .catch(() => {
          loading = false;
          root.classList.remove("motion");
        });
    };
    const stop = () => {
      cleanup?.();
      cleanup = undefined;
    };

    let idleId = 0;
    const raf = requestAnimationFrame(() => {
      idleId = win.requestIdleCallback
        ? win.requestIdleCallback(start, { timeout: 1200 })
        : window.setTimeout(start, 120);
    });

    const unsubscribe = subscribeMotion(() => (isMotionActive() ? start() : stop()));
    return () => {
      cancelAnimationFrame(raf);
      if (win.cancelIdleCallback) win.cancelIdleCallback(idleId);
      else window.clearTimeout(idleId);
      window.clearTimeout(fallback);
      unsubscribe();
      stop();
    };
  }, []);

  return null;
}
