"use client";

import { AnimatePresence, m } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useHtmlClass } from "@/lib/use-html-class";
import { cn } from "@/components/ui/cn";

export function ThemeToggle({ className }: { className?: string }) {
  const { setTheme } = useTheme();
  const isLight = useHtmlClass("light");
  const next = isLight ? "dark" : "light";
  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className={cn(
        "relative grid size-10 place-items-center overflow-hidden rounded-full border border-line text-text transition-colors hover:border-gold",
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        {/* The icon shows the theme you switch to: a moon in light mode, a sun in dark mode. */}
        <m.span
          key={isLight ? "moon" : "sun"}
          initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          exit={{ rotate: 90, scale: 0.4, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="grid place-items-center"
        >
          {isLight ? (
            <Moon aria-hidden="true" className="size-[18px]" strokeWidth={1.8} />
          ) : (
            <Sun aria-hidden="true" className="size-[18px]" strokeWidth={1.8} />
          )}
        </m.span>
      </AnimatePresence>
    </button>
  );
}
