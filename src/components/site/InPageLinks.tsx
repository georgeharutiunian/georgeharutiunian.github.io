"use client";

import { useEffect } from "react";
import { scrollToSection } from "@/lib/scroll";
import { openRecruiterView } from "@/lib/ui-events";

/**
 * In-page links (#section) scroll with the same offset, smoothness and focus
 * handling everywhere. #recruiter opens the recruiter view, and focus returns to
 * the link when it closes.
 */
export function InPageLinks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute("href")?.slice(1);
      if (id === "recruiter") {
        e.preventDefault();
        openRecruiterView();
        return;
      }
      if (!id || !document.getElementById(id)) return;
      e.preventDefault();
      scrollToSection(id);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
