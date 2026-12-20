type LenisLike = {
  scrollTo: (
    target: HTMLElement | number | string,
    opts?: { offset?: number; immediate?: boolean; duration?: number; force?: boolean },
  ) => void;
};

export const NAV_OFFSET = 76;

export function getLenis(): LenisLike | undefined {
  return (window as unknown as { __ghLenis?: LenisLike }).__ghLenis;
}

/**
 * Scrolls to a section (smoothly when allowed) and moves keyboard focus there.
 * The URL stays as it is: on every URL change Chrome first shows the tab icon it saved
 * for that URL, so an old icon could flash in the tab.
 */
export function scrollToSection(id: string) {
  const target = id === "top" ? document.getElementById("top") : document.getElementById(id);
  if (!target) return;
  const reduce = document.documentElement.classList.contains("reduce-motion");
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(id === "top" ? 0 : target, { offset: -NAV_OFFSET + 1 });
  } else {
    const top =
      id === "top" ? 0 : target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET + 1;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  }
  // Keyboard and screen reader users continue from the section they jumped to.
  const focusEl = (target.querySelector("h1, h2") as HTMLElement | null) ?? target;
  if (!focusEl.hasAttribute("tabindex")) focusEl.setAttribute("tabindex", "-1");
  focusEl.focus({ preventScroll: true });
}
