"use client";

import { useHtmlClass } from "@/lib/use-html-class";
import { setReducedMotion } from "@/lib/motion-pref";

/** Footer switch: same effect as the OS "reduce motion" setting. */
export function ReduceMotionSwitch() {
  const reduced = useHtmlClass("reduce-motion");
  return (
    <button
      type="button"
      role="switch"
      aria-checked={reduced}
      onClick={() => setReducedMotion(!reduced)}
      className="group inline-flex items-center gap-3 rounded-full py-1 text-sm text-muted transition-colors hover:text-text"
    >
      <span
        aria-hidden="true"
        className="relative h-6 w-10 rounded-full border border-line-strong bg-surface-2 transition-colors group-aria-checked:border-gold group-aria-checked:bg-gold/25"
      >
        <span className="absolute top-1/2 left-[3px] size-4 -translate-y-1/2 rounded-full bg-muted transition-transform duration-300 group-aria-checked:translate-x-4 group-aria-checked:bg-gold" />
      </span>
      Reduce motion
    </button>
  );
}
