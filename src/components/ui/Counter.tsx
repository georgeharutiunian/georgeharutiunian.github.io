"use client";

import { useEffect, useRef } from "react";
import type { CounterPart } from "@/content/profile";
import { isMotionActive, subscribeMotion } from "@/lib/motion-pref";
import { cn } from "./cn";

const fmt = (p: CounterPart, v: number) =>
  `${p.prefix ?? ""}${p.decimals ? v.toFixed(p.decimals) : Math.round(v).toString()}${p.suffix ?? ""}`;

export const formatParts = (parts: CounterPart[], values: number[], separator = "") =>
  parts.map((p, i) => fmt(p, values[i])).join(separator);

/**
 * Counts up with easing when it scrolls into view.
 * - The final value is always in the DOM for screen readers (sr-only), the moving
 *   number is aria-hidden.
 * - The final value also reserves the space, so counting never shifts layout.
 * - With reduced motion (or no JS) it simply shows the final value.
 */
export function Counter({
  parts,
  separator = "",
  delay = 0,
  duration = 1700,
  className,
}: {
  parts: CounterPart[];
  separator?: string;
  delay?: number;
  duration?: number;
  className?: string;
}) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const liveRef = useRef<HTMLSpanElement>(null);
  const finalText = formatParts(
    parts,
    parts.map((p) => p.value),
    separator,
  );
  const startText = formatParts(
    parts,
    parts.map(() => 0),
    separator,
  );

  useEffect(() => {
    const root = rootRef.current;
    const live = liveRef.current;
    if (!root || !live) return;
    const finish = () => root.classList.add("is-done");
    if (!isMotionActive()) {
      finish();
      return;
    }

    let raf = 0;
    let started = false;
    const run = () => {
      started = true;
      const t0 = performance.now() + delay;
      const tick = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - t0) / duration));
        const eased = 1 - Math.pow(1 - t, 4);
        live.textContent = formatParts(
          parts,
          parts.map((p) => p.value * eased),
          separator,
        );
        if (t < 1) raf = requestAnimationFrame(tick);
        else finish();
      };
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (!started && entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          run();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(root);

    const unsubscribe = subscribeMotion(() => {
      if (!isMotionActive()) {
        cancelAnimationFrame(raf);
        io.disconnect();
        finish();
      }
    });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      unsubscribe();
    };
  }, [parts, separator, delay, duration]);

  return (
    <span
      ref={rootRef}
      className={cn("counter relative inline-block whitespace-nowrap", className)}
    >
      <span className="sr-only">{finalText}</span>
      <span aria-hidden="true" className="counter-final">
        {finalText}
      </span>
      <span ref={liveRef} aria-hidden="true" className="counter-start absolute inset-y-0 left-0">
        {startText}
      </span>
    </span>
  );
}
