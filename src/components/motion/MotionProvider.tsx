"use client";

import { LazyMotion, MotionConfig } from "motion/react";
import { useHtmlClass } from "@/lib/use-html-class";

const loadFeatures = () => import("./motion-features").then((mod) => mod.default);

/**
 * Motion (Framer Motion) for component micro-interactions. Features load lazily,
 * and everything turns off with reduced motion (OS setting or footer switch).
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const reduce = useHtmlClass("reduce-motion");
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion={reduce ? "always" : "never"}>{children}</MotionConfig>
    </LazyMotion>
  );
}
