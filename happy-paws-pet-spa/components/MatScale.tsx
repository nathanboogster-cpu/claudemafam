"use client";

import { useState } from "react";

// Laura's matting policy, as three levels a visitor can step through. The
// wording and the figures are from her own Services and Pricing pages.
const levels = [
  {
    label: "A few small mats",
    what: "We brush them out during the groom.",
    cost: "Usually no extra charge",
    detail: "Small tangles behind the ears or under the collar come out with normal brushing.",
  },
  {
    label: "More matting",
    what: "We demat by hand, which takes extra time on top of the haircut.",
    cost: "From about $10, by the time it takes",
    detail: "We look at the coat when you drop off and give you a price before we start.",
  },
  {
    label: "Badly matted",
    what: "We shave the coat short enough to get under the mats.",
    cost: "A shave-down instead of dematting",
    detail: "Brushing out severe mats pulls on the skin for a long time. A short cut is the comfortable option, and the coat grows back.",
  },
] as const;

export function MatScale({ pet = "dog" }: { pet?: "dog" | "cat" }) {
  const [level, setLevel] = useState(0);
  const current = levels[level];

  return (
    <div className="reveal rounded-3xl border border-line bg-paper p-5 sm:p-7">
      <p className="text-sm font-bold uppercase tracking-[0.16em] text-denim">How matted is the coat?</p>
      <div role="radiogroup" aria-label="Level of matting" className="mt-4 grid grid-cols-3 gap-1.5">
        {levels.map((l, i) => (
          <button
            key={l.label}
            type="button"
            role="radio"
            aria-checked={level === i}
            onClick={() => setLevel(i)}
            className="group text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-denim"
          >
            {/* One hue, darker with severity. */}
            <span
              className={`block h-3 rounded-full transition-all ${["bg-sky-deep", "bg-denim/60", "bg-denim-deep"][i]} ${
                level === i ? "scale-y-150 ring-2 ring-amber ring-offset-2" : "opacity-70 group-hover:opacity-100"
              }`}
            />
            <span className={`mt-3 block text-sm font-bold leading-tight sm:text-base ${level === i ? "text-ink" : "text-ink-soft"}`}>{l.label}</span>
          </button>
        ))}
      </div>
      <div className="mt-5 rounded-2xl bg-sky p-5" aria-live="polite">
        <p className="text-lg font-semibold text-ink">{current.what}</p>
        <p className="mt-1 font-display text-2xl font-semibold text-denim">{current.cost}</p>
        <p className="mt-2 text-ink-soft">{current.detail}</p>
      </div>
      <p className="mt-3 text-sm text-ink-soft">We&apos;ll tell you which one it is, and the price, before we start on your {pet}.</p>
    </div>
  );
}
