"use client";

import { useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

/** Reads a class on <html> (theme, reduce-motion) without hydration mismatches. */
export function useHtmlClass(name: string, serverValue = false) {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.classList.contains(name),
    () => serverValue,
  );
}
