"use client";

import { useEffect, useState } from "react";
import { clientResults } from "@/lib/site-data";

// The dark chip under the hero video. It turns through one before → after
// figure per client, so the first screen leads with results from more than
// one business. It sits in the page flow, below the video and its caption,
// so it never covers the player. Every item sits in the same grid cell, so the
// chip is always the size of its largest item and never shifts the layout.
// It pauses while hovered or focused, and under prefers-reduced-motion it
// stays on the first figure.
export function HeroResultChip({ href = "#measured" }: { href?: string }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % clientResults.length), 3800);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <a
      href={href}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="tf-lift tf-halo tf-halo-glow mt-4 grid w-full rounded-xl border border-white/10 bg-[#1c1714] px-4 py-3 text-white shadow-lg sm:w-fit sm:min-w-[17rem]"
    >
      {clientResults.map((r, i) => (
        <span
          key={r.client}
          className={`tf-chip-item block ${i === active ? "is-active" : ""}`}
          aria-hidden={i === active ? undefined : true}
        >
          <span className="tf-caps flex items-center gap-2 text-[0.68rem] text-tf-bronze-light">
            <span className="tf-bars" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            {r.metric}
          </span>
          <span className="mt-1.5 block font-tf-display text-xl font-bold leading-none sm:text-2xl">
            {r.from} <span className="text-tf-gold">→</span> <span className="tf-gold-text">{r.to}</span>
          </span>
          <span className="mt-1 block text-xs text-white/70">{r.note}</span>
        </span>
      ))}
      <span className="mt-2 flex gap-1" style={{ gridArea: "2 / 1" }} aria-hidden="true">
        {clientResults.map((r, i) => (
          <span
            key={r.client}
            className={`h-1 rounded-full transition-all duration-300 ${i === active ? "w-4 bg-tf-gold" : "w-1.5 bg-white/30"}`}
          />
        ))}
      </span>
    </a>
  );
}
