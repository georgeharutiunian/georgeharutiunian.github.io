"use client";

import { useRef } from "react";
import { m, useMotionValue, useSpring, useTransform } from "motion/react";
import { cn } from "@/components/ui/cn";

const MAX_TILT = 4; // degrees

/** Card that lifts and tilts (max 4°) toward the pointer on desktop. */
export function TiltCard({
  children,
  className,
  ...rest
}: React.HTMLAttributes<HTMLElement> & { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const lift = useMotionValue(0);
  const spring = { stiffness: 180, damping: 20, mass: 0.5 };
  const rotateX = useSpring(useTransform(py, [0, 1], [MAX_TILT, -MAX_TILT]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-MAX_TILT, MAX_TILT]), spring);
  const y = useSpring(lift, spring);

  const enabled = () =>
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !document.documentElement.classList.contains("reduce-motion");

  return (
    <m.article
      ref={ref}
      {...(rest as object)}
      className={cn("[transform-style:preserve-3d]", className)}
      style={{ rotateX, rotateY, y, transformPerspective: 1000 }}
      onPointerMove={(e) => {
        if (!enabled() || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width);
        py.set((e.clientY - r.top) / r.height);
        lift.set(-6);
      }}
      onPointerLeave={() => {
        px.set(0.5);
        py.set(0.5);
        lift.set(0);
      }}
    >
      {children}
    </m.article>
  );
}
