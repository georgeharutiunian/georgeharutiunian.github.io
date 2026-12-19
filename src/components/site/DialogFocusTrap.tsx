"use client";

import { useEffect } from "react";

const TABBABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), summary, iframe, [tabindex]:not([tabindex="-1"])';

/**
 * Native modal dialogs keep focus off the page, but after the last control Tab still steps
 * out to the browser's own toolbar. This wraps Tab and Shift+Tab inside the open dialog,
 * so keyboard focus stays in the modal until Esc or a close button.
 */
export function DialogFocusTrap() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || e.defaultPrevented) return;
      const dialog = document.querySelector<HTMLDialogElement>("dialog[open]");
      if (!dialog) return;
      const items = [...dialog.querySelectorAll<HTMLElement>(TABBABLE)].filter(
        (el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden",
      );
      if (!items.length) return;
      const active = document.activeElement;
      const inside = active instanceof HTMLElement && dialog.contains(active);
      const before = (el: HTMLElement) =>
        inside && !!(el.compareDocumentPosition(active) & Node.DOCUMENT_POSITION_FOLLOWING);
      const after = (el: HTMLElement) =>
        inside && !!(active.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING);
      if (e.shiftKey && !items.some((el) => el !== active && before(el))) {
        e.preventDefault();
        items[items.length - 1].focus();
      } else if (!e.shiftKey && !items.some((el) => el !== active && after(el))) {
        e.preventDefault();
        items[0].focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  return null;
}
