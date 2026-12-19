/**
 * Scroll motion that needs no animation library, on every device once motion
 * is allowed: staggered section reveals, the quota bars, the experience
 * timeline and the hero parallax. GSAP, ScrollTrigger and Lenis load on top of
 * this only on desktop-size screens (smooth wheel scrolling and the pinned
 * pipeline story), so phones never download them. Transform and opacity only.
 * The returned cleanup leaves every element in its final state.
 */

type Ease = (t: number) => number;

const power2Out: Ease = (t) => 1 - (1 - t) ** 2;
const power3Out: Ease = (t) => 1 - (1 - t) ** 3;
/** Same curve as GSAP's back.out(s): overshoots, then settles. */
const backOut =
  (s: number): Ease =>
  (t) => {
    const u = t - 1;
    return u * u * ((s + 1) * u + s) + 1;
  };

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
/** Eased progress of `t` (seconds) through the window [start, start + duration]. */
const phase = (t: number, start: number, duration: number, ease: Ease) =>
  ease(clamp01((t - start) / duration));

export function initScrollMotion(): () => void {
  const root = document.documentElement;

  // The CSS intro has finished by now; drop the class so nothing replays.
  const introTimer = window.setTimeout(() => root.classList.remove("intro"), 1600);

  const disposers = [reveals(), quotaBars(), scrollScenes()];
  return () => {
    window.clearTimeout(introTimer);
    for (const dispose of disposers.reverse()) dispose();
  };
}

// ── Staggered section reveals (CSS transitions, power3.out) ─────────────────

function reveals(): () => void {
  let queue: HTMLElement[] = [];
  let frame = 0;
  const flush = () => {
    frame = 0;
    queue
      .map((el) => ({ el, r: el.getBoundingClientRect() }))
      .sort((a, b) => a.r.top - b.r.top || a.r.left - b.r.left)
      .forEach(({ el }, i) => {
        el.style.setProperty("--reveal-delay", `${Math.min(i, 6) * 0.08}s`);
        el.classList.add("is-revealed");
        window.setTimeout(() => el.style.removeProperty("--reveal-delay"), 1600);
      });
    queue = [];
  };
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        queue.push(entry.target as HTMLElement);
      }
      if (queue.length && !frame) frame = requestAnimationFrame(flush);
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
  );
  document
    .querySelectorAll<HTMLElement>("[data-reveal]:not(.is-revealed)")
    .forEach((el) => observer.observe(el));

  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-revealed"));
  };
}

// ── Quota bars: fill to 100%, pause, then push past it with the gold tick ────

function quotaBars(): () => void {
  const frames = new Map<Element, number>();
  const parts = (row: Element) => ({
    fill: row.querySelector<HTMLElement>(".quota-fill"),
    tick: row.querySelector<HTMLElement>(".quota-tick"),
    pct: row.querySelector<HTMLElement>(".quota-pct"),
    badge: row.querySelector<HTMLElement>(".quota-badge"),
  });

  const finish = (row: Element) => {
    const { fill, tick, pct, badge } = parts(row);
    for (const el of [fill, tick, badge]) {
      el?.classList.add("is-done");
      el?.style.removeProperty("transform");
      el?.style.removeProperty("opacity");
    }
    if (pct?.dataset.to) pct.textContent = pct.dataset.to;
  };

  const play = (row: Element) => {
    const { fill, tick, pct, badge } = parts(row);
    if (!fill || !tick || !pct) return;
    const target = Number(fill.dataset.fill);
    const quota = Number(fill.dataset.quota);
    const final = Number(pct.dataset.to);
    let t0 = 0;
    const step = (now: number) => {
      t0 ||= now;
      const t = (now - t0) / 1000;
      // 0–1.05s fill to the quota line · pause · 1.4s push past it · 1.85s tick and badge in
      const toQuota = phase(t, 0, 1.05, power3Out);
      const past = phase(t, 1.4, 0.75, backOut(2.4));
      const count = t < 1.4 ? 100 * toQuota : 100 + (final - 100) * phase(t, 1.4, 0.6, power2Out);
      fill.style.transform = `scaleX(${(quota * toQuota + (target - quota) * past).toFixed(4)})`;
      tick.style.opacity = phase(t, 1.85, 0.3, power2Out).toFixed(3);
      if (badge) badge.style.opacity = tick.style.opacity;
      tick.style.transform = `scale(${(0.4 + 0.6 * phase(t, 1.85, 0.45, backOut(3))).toFixed(3)})`;
      pct.textContent = String(Math.round(count));
      if (t >= 2.3) {
        frames.delete(row);
        finish(row);
      } else {
        frames.set(row, requestAnimationFrame(step));
      }
    };
    frames.set(row, requestAnimationFrame(step));
  };

  // A bar starts when its row's top passes 85% of the viewport height.
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        play(entry.target);
      }
    },
    { rootMargin: "0px 0px -15% 0px" },
  );
  document.querySelectorAll<HTMLElement>(".quota-row").forEach((row) => {
    const { fill, pct } = parts(row);
    if (!fill || !pct || fill.classList.contains("is-done")) return;
    pct.textContent = "0";
    observer.observe(row);
  });

  return () => {
    observer.disconnect();
    frames.forEach((id) => cancelAnimationFrame(id));
    frames.clear();
    document.querySelectorAll(".quota-row").forEach(finish);
  };
}

// ── Scroll-linked: the timeline line draws, its nodes light up, hero parallax ─

function scrollScenes(): () => void {
  const wrap = document.querySelector<HTMLElement>("[data-timeline]");
  const line = wrap?.querySelector<SVGElement>(".timeline-progress") ?? null;
  const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-timeline-node]"));
  const hero = document.getElementById("top");
  const layers = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));

  let frame = 0;
  let lastLine = "";
  let lastShift = "";
  const update = () => {
    frame = 0;
    const vh = window.innerHeight;
    // Read every position first, then write, so layout runs at most once.
    const wrapBox = wrap?.getBoundingClientRect();
    const reached = nodes.map((n) => n.getBoundingClientRect().top + 40 <= 0.7 * vh);
    const heroBox = hero?.getBoundingClientRect();

    if (line && wrapBox) {
      // Starts when the timeline's top reaches 70% of the viewport, ends at its bottom.
      const value = `scaleY(${clamp01((0.7 * vh - wrapBox.top) / wrapBox.height).toFixed(4)})`;
      if (value !== lastLine) line.style.transform = lastLine = value;
    }
    nodes.forEach((n, i) => n.classList.toggle("is-active", reached[i]));
    if (heroBox && layers.length) {
      // From the hero's top at the viewport top until its bottom gets there.
      const shift = clamp01(-heroBox.top / heroBox.height);
      const key = shift.toFixed(4);
      if (key !== lastShift) {
        lastShift = key;
        for (const el of layers) {
          const y = (Number(el.dataset.parallax) || 0) * vh * 1.2 * shift;
          el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
        }
      }
    }
  };
  const request = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  update();

  return () => {
    window.removeEventListener("scroll", request);
    window.removeEventListener("resize", request);
    cancelAnimationFrame(frame);
    line?.classList.add("is-done");
    line?.style.removeProperty("transform");
    nodes.forEach((n) => n.classList.remove("is-active"));
    layers.forEach((el) => el.style.removeProperty("transform"));
  };
}
