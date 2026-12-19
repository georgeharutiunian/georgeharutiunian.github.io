/**
 * Scroll-driven motion: GSAP + ScrollTrigger, synced with Lenis smooth scroll.
 * Loaded lazily after first paint by <MotionRuntime/>, only when motion is
 * allowed. Animates transform/opacity only. Returns a cleanup that kills every
 * ScrollTrigger, Lenis and observer, and puts elements in their final state.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

type MotionWindow = Window & { __ghLenis?: Lenis };

const BOARD_W = 640;
/** Share of each stage's scroll window the deal card rests at its node. */
const HOLD = 0.55;

export function initMotion(): () => void {
  gsap.registerPlugin(ScrollTrigger);
  const root = document.documentElement;
  const win = window as MotionWindow;
  const disposers: Array<() => void> = [];

  // ── Lenis smooth scroll, driven by GSAP's ticker ────────────────────────────
  const lenis = new Lenis({ lerp: 0.12, smoothWheel: true, autoRaf: false });
  win.__ghLenis = lenis;
  lenis.on("scroll", ScrollTrigger.update);
  const raf = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);

  // Pause smooth scrolling while a modal dialog is open.
  let dialogOpen = false;
  const classObserver = new MutationObserver(() => {
    const open = root.classList.contains("dialog-open");
    if (open === dialogOpen) return;
    dialogOpen = open;
    if (open) lenis.stop();
    else lenis.start();
  });
  classObserver.observe(root, { attributes: true, attributeFilter: ["class"] });

  disposers.push(() => {
    classObserver.disconnect();
    gsap.ticker.remove(raf);
    lenis.destroy();
    delete win.__ghLenis;
  });

  // The CSS intro has finished by now; drop the class so nothing replays.
  const introTimer = window.setTimeout(() => root.classList.remove("intro"), 1600);
  disposers.push(() => window.clearTimeout(introTimer));

  // ── Staggered section reveals (CSS transitions, power3.out) ─────────────────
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
  const revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        revealObserver.unobserve(entry.target);
        queue.push(entry.target as HTMLElement);
      }
      if (queue.length && !frame) frame = requestAnimationFrame(flush);
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
  );
  document
    .querySelectorAll<HTMLElement>("[data-reveal]:not(.is-revealed)")
    .forEach((el) => revealObserver.observe(el));
  disposers.push(() => {
    revealObserver.disconnect();
    cancelAnimationFrame(frame);
  });

  const ctx = gsap.context(() => {
    quotaBars();
    timeline();
    parallax();
  });
  disposers.push(() => ctx.revert());

  // Pinned pipeline story: desktop with enough height only.
  const mm = gsap.matchMedia();
  mm.add("(min-width: 1024px) and (min-height: 640px)", () => pipelineStory());
  disposers.push(() => mm.revert());

  // Keep trigger positions right when layout changes (fonts, images, "Show more").
  let refreshTimer = 0;
  const refreshSoon = () => {
    window.clearTimeout(refreshTimer);
    refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
  };
  const resizeObserver = new ResizeObserver(refreshSoon);
  resizeObserver.observe(document.body);
  document.fonts?.ready.then(refreshSoon).catch(() => {});
  disposers.push(() => {
    resizeObserver.disconnect();
    window.clearTimeout(refreshTimer);
  });

  return () => {
    for (const dispose of disposers.reverse()) dispose();
    // Whatever was mid-animation snaps to its final state.
    document
      .querySelectorAll("[data-reveal], .quota-fill, .quota-tick, .timeline-progress")
      .forEach((el) => el.classList.add("is-revealed", "is-done"));
    document.querySelectorAll<HTMLElement>(".quota-pct").forEach((el) => {
      if (el.dataset.to) el.textContent = el.dataset.to;
    });
    document
      .querySelectorAll<SVGElement>(".timeline-progress")
      .forEach((el) => el.style.removeProperty("transform"));
  };
}

// ── Quota bars: fill to 100%, pause, then push past it with the gold tick ────

function quotaBars() {
  gsap.utils.toArray<HTMLElement>(".quota-row").forEach((row) => {
    const fill = row.querySelector<HTMLElement>(".quota-fill");
    const tick = row.querySelector<HTMLElement>(".quota-tick");
    const pct = row.querySelector<HTMLElement>(".quota-pct");
    if (!fill || !tick || !pct || fill.classList.contains("is-done")) return;

    const target = Number(fill.dataset.fill);
    const quota = Number(fill.dataset.quota);
    const finalPct = Number(pct.dataset.to);
    const count = { v: 0 };
    const showCount = () => (pct.textContent = String(Math.round(count.v)));
    pct.textContent = "0";

    const done = () => {
      fill.classList.add("is-done");
      tick.classList.add("is-done");
      gsap.set([fill, tick], { clearProps: "transform,opacity" });
      pct.textContent = String(finalPct);
    };

    const tl = gsap.timeline({ paused: true, onComplete: done });
    tl.fromTo(fill, { scaleX: 0 }, { scaleX: quota, duration: 1.05, ease: "power3.out" }, 0)
      .fromTo(
        count,
        { v: 0 },
        { v: 100, duration: 1.05, ease: "power3.out", onUpdate: showCount },
        0,
      )
      .to(fill, { scaleX: target, duration: 0.75, ease: "back.out(2.4)" }, "+=0.35")
      .to(count, { v: finalPct, duration: 0.6, ease: "power2.out", onUpdate: showCount }, "<")
      .fromTo(
        tick,
        { scale: 0.4, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(3)" },
        "-=0.3",
      );

    ScrollTrigger.create({
      trigger: row,
      start: "top 85%",
      once: true,
      onEnter: () => tl.play(),
    });
  });
}

// ── Experience: the gold line draws as you scroll, nodes light up ───────────

function timeline() {
  const wrap = document.querySelector<HTMLElement>("[data-timeline]");
  const line = wrap?.querySelector<SVGElement>(".timeline-progress");
  if (!wrap || !line) return;

  ScrollTrigger.create({
    trigger: wrap,
    start: "top 70%",
    end: "bottom 70%",
    onUpdate: (self) => {
      line.style.transform = `scaleY(${self.progress.toFixed(4)})`;
    },
    onRefresh: (self) => {
      line.style.transform = `scaleY(${self.progress.toFixed(4)})`;
    },
  });

  gsap.utils.toArray<HTMLElement>("[data-timeline-node]").forEach((node) => {
    ScrollTrigger.create({
      trigger: node,
      start: "top+=40 70%",
      toggleClass: { targets: node, className: "is-active" },
    });
  });
}

// ── Hero: slow parallax on the headshot and its frame ────────────────────────

function parallax() {
  const hero = document.getElementById("top");
  if (!hero) return;
  gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
    const speed = Number(el.dataset.parallax) || 0;
    gsap.to(el, {
      y: () => speed * window.innerHeight * 1.2,
      ease: "none",
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
  });
}

// ── How I sell: pinned scroll story (≈3 viewport heights) ───────────────────

function pipelineStory() {
  const scene = document.querySelector<HTMLElement>("[data-pipeline]");
  if (!scene) return;
  const board = scene.querySelector<HTMLElement>("[data-board]");
  const card = scene.querySelector<HTMLElement>("[data-deal-card]");
  const progressPath = scene.querySelector<SVGPathElement>("[data-board-progress]");
  const segs = Array.from(scene.querySelectorAll<SVGPathElement>("[data-board-seg]"));
  const steps = Array.from(scene.querySelectorAll<HTMLElement>("[data-step]"));
  if (!board || !card || !progressPath || segs.length === 0 || steps.length !== segs.length + 1) {
    return;
  }

  const nodes = Array.from(scene.querySelectorAll<SVGGElement>("[data-board-node]"));
  const labels = Array.from(scene.querySelectorAll<HTMLElement>("[data-board-label]"));
  const trackerSegs = Array.from(scene.querySelectorAll<HTMLElement>("[data-tracker-seg]"));
  const trackerIndex = scene.querySelector<HTMLElement>("[data-tracker-index]");
  const trackerName = scene.querySelector<HTMLElement>("[data-tracker-name]");
  const dealIndex = scene.querySelector<HTMLElement>("[data-deal-index]");
  const dealStage = scene.querySelector<HTMLElement>("[data-deal-stage]");
  const dealValue = scene.querySelector<HTMLElement>("[data-deal-value]");
  const dealLabel = scene.querySelector<HTMLElement>("[data-deal-label]");
  const dealProgress = scene.querySelector<HTMLElement>("[data-deal-progress]");
  const burst = scene.querySelector<HTMLElement>("[data-deal-burst]");

  const count = steps.length;
  const lengths = segs.map((s) => s.getTotalLength());
  const total = lengths.reduce((a, b) => a + b, 0);
  const before = lengths.map((_, i) => lengths.slice(0, i).reduce((a, b) => a + b, 0));
  before.push(total);
  const nodePoint = (i: number) =>
    i === 0 ? segs[0].getPointAtLength(0) : segs[i - 1].getPointAtLength(lengths[i - 1]);

  scene.classList.add("is-story");
  steps.forEach((s) => s.classList.add("is-revealed"));

  let scale = 1;
  let cardW = 0;
  const measure = () => {
    scale = board.clientWidth / BOARD_W;
    cardW = card.offsetWidth;
  };

  let current = -1;
  let lastU = 0;
  let valueTween: gsap.core.Tween | undefined;

  const setStage = (k: number, direction: 1 | -1) => {
    current = k;
    const step = steps[k];
    steps.forEach((s, i) => s.classList.toggle("is-active", i === k));
    nodes.forEach((n, i) => n.classList.toggle("is-current", i === k));
    trackerSegs.forEach((t, i) => (t.style.transform = `scaleX(${i <= k ? 1 : 0})`));
    if (trackerIndex) trackerIndex.textContent = String(k + 1);
    if (trackerName) trackerName.textContent = step.dataset.name ?? "";
    if (dealIndex) dealIndex.textContent = String(k + 1);
    if (dealProgress) dealProgress.style.transform = `scaleX(${(k + 1) / count})`;
    if (dealLabel) dealLabel.textContent = step.dataset.label ?? "";
    if (dealStage) {
      dealStage.textContent = step.dataset.name ?? "";
      gsap.fromTo(
        dealStage,
        { yPercent: 100 * direction, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.45, ease: "power3.out", overwrite: true },
      );
    }
    if (dealValue) {
      // Value tick: every number in the stage's figure counts up.
      const value = step.dataset.value || "—";
      const parts = value.split(/(\d+(?:\.\d+)?)/);
      const t = { p: 0 };
      valueTween?.kill();
      dealValue.classList.toggle("text-muted", !step.dataset.value);
      valueTween = gsap.to(t, {
        p: 1,
        duration: 0.6,
        ease: "power2.out",
        onUpdate: () => {
          dealValue.textContent = parts
            .map((part, i) => {
              if (i % 2 === 0) return part;
              const n = Number(part);
              const decimals = part.includes(".") ? part.split(".")[1].length : 0;
              return (n * t.p).toFixed(decimals);
            })
            .join("");
        },
      });
    }
  };

  const render = (p: number) => {
    const u = Math.min(count, Math.max(0, p * count));
    const i = Math.min(count - 1, Math.floor(u));
    const f = u - i;
    let seg = -1;
    let g = 0;
    if (i < count - 1 && f > HOLD) {
      seg = i;
      const x = (f - HOLD) / (1 - HOLD);
      g = x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; // easeInOutCubic
    }

    const pt = seg >= 0 ? segs[seg].getPointAtLength(g * lengths[seg]) : nodePoint(i);
    const drawn = seg >= 0 ? before[seg] + g * lengths[seg] : before[i];

    // Card rides just below the path; its anchor slides from its left to its right
    // edge along the way, so it always stays on the board.
    const tx = pt.x * scale - (pt.x / BOARD_W) * cardW;
    const ty = pt.y * scale + 22;
    card.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
    progressPath.style.strokeDashoffset = String(1 - drawn / total);

    nodes.forEach((n, k) => n.classList.toggle("is-reached", before[k] <= drawn + 0.5));
    labels.forEach((l, k) => l.classList.toggle("is-reached", before[k] <= drawn + 0.5));

    const stage = seg >= 0 && g > 0.5 ? seg + 1 : i;
    if (stage !== current) setStage(stage, stage > current ? 1 : -1);

    // Closed-won: burst as the card lands on the node going forward.
    const wonAt = count - 2;
    if (burst && lastU < wonAt && u >= wonAt) {
      burst.classList.remove("is-bursting");
      void burst.offsetWidth;
      burst.classList.add("is-bursting");
    }
    lastU = u;
  };

  measure();
  render(0);

  const proxy = { p: 0 };
  gsap.to(proxy, {
    p: 1,
    ease: "none",
    onUpdate: () => render(proxy.p),
    scrollTrigger: {
      trigger: scene,
      start: "top top",
      end: () => `+=${window.innerHeight * 3}`,
      pin: true,
      scrub: 0.6,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onRefresh: () => {
        measure();
        render(proxy.p);
      },
    },
  });

  return () => {
    valueTween?.kill();
    scene.classList.remove("is-story");
    card.style.removeProperty("transform");
    progressPath.style.removeProperty("stroke-dashoffset");
    burst?.classList.remove("is-bursting");
    steps.forEach((s, i) => s.classList.toggle("is-active", i === 0));
  };
}
