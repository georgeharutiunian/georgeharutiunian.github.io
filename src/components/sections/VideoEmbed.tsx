"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { headshot } from "@/content/profile";

/** Poster first; the heavy player only loads when the visitor presses play. */
export function VideoEmbed({ src, title }: { src: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-xl bg-surface-2">
      {playing ? (
        <iframe
          src={src}
          title={title}
          loading="lazy"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 grid place-items-center"
          aria-label={`Play: ${title}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- static poster */}
          <img
            src={`${headshot.base}.webp`}
            alt=""
            width={headshot.width}
            height={headshot.height}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-60"
          />
          <span className="relative grid size-20 place-items-center rounded-full bg-gold text-on-gold shadow-[0_10px_40px_-10px_var(--gold-glow)] transition-transform group-hover:scale-105">
            <Play aria-hidden="true" className="ml-1 size-8" />
          </span>
        </button>
      )}
    </div>
  );
}
