"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/**
 * Controls the CSS marquee rows: pauses when off-screen or on request, and slows
 * down (never jumps) on hover by changing the animation's playback rate.
 */
export function MarqueeControls({ targetId }: { targetId: string }) {
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
    const root = document.getElementById(targetId);
    root?.querySelectorAll(".marquee").forEach((m) => m.classList.toggle("is-paused", paused));
  }, [paused, targetId]);

  useEffect(() => {
    const root = document.getElementById(targetId);
    if (!root) return;
    const rows = Array.from(root.querySelectorAll<HTMLElement>(".marquee"));

    // The track is two equal halves and loops by -50%. The page ships one copy per
    // half; screens wider than a copy get more, with a longer duration so the speed
    // stays the same.
    const fill = () =>
      rows.forEach((row) => {
        const track = row.querySelector<HTMLElement>(".marquee-track");
        const lists = track ? Array.from(track.querySelectorAll<HTMLElement>(":scope > ul")) : [];
        const clone = lists.at(-1);
        const copy = lists[0]?.getBoundingClientRect().width ?? 0;
        if (!track || !clone || copy === 0) return;
        const perHalf = Math.max(1, Math.ceil(row.clientWidth / copy));
        for (let n = lists.length; n < perHalf * 2; n++) track.append(clone.cloneNode(true));
        row.style.setProperty("--marquee-copies", String(Math.max(perHalf, lists.length / 2)));
      });
    fill();
    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(fill, 200);
    };
    window.addEventListener("resize", onResize);

    const io = new IntersectionObserver(([entry]) => {
      rows.forEach((m) => m.classList.toggle("is-offscreen", !entry.isIntersecting));
    });
    io.observe(root);

    const setRate = (rate: number) =>
      rows.forEach((row) =>
        row.querySelectorAll<HTMLElement>(".marquee-track").forEach((track) =>
          track.getAnimations().forEach((a) => {
            if ("updatePlaybackRate" in a) a.updatePlaybackRate(rate);
            else (a as Animation).playbackRate = rate;
          }),
        ),
      );
    const slow = () => setRate(0.25);
    const normal = () => setRate(1);
    rows.forEach((row) => {
      row.addEventListener("pointerenter", slow);
      row.addEventListener("pointerleave", normal);
    });
    return () => {
      window.removeEventListener("resize", onResize);
      window.clearTimeout(resizeTimer);
      io.disconnect();
      rows.forEach((row) => {
        row.removeEventListener("pointerenter", slow);
        row.removeEventListener("pointerleave", normal);
      });
    };
  }, [targetId]);

  return (
    <button
      type="button"
      onClick={() => setPaused((p) => !p)}
      aria-pressed={paused}
      className="no-print inline-flex h-9 items-center gap-2 rounded-full border border-line px-3.5 text-[0.8125rem] text-muted transition-colors hover:border-gold hover:text-text"
    >
      {paused ? (
        <Play aria-hidden="true" className="size-3.5" />
      ) : (
        <Pause aria-hidden="true" className="size-3.5" />
      )}
      {paused ? "Play logos" : "Pause logos"}
    </button>
  );
}
