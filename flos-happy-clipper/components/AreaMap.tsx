import Link from "next/link";
import { areaPath, serviceAreas, type AreaSlug } from "@/lib/site-data";
import { PawIcon } from "./PawIcon";

// Where each town sits on the sketch, as a percentage of the frame (x from
// the west edge, y from the north edge). These follow each town's rough
// compass direction from Eatontown — the same directions the town
// descriptions in site-data.ts already give — spaced out so the labels stay
// readable on a phone. It is an illustration, not a navigation map, and the
// caption says so; the real Google map is on the home and contact pages.
const HOME: AreaSlug = "eatontown-nj";
const positions: Record<AreaSlug, { x: number; y: number }> = {
  "eatontown-nj": { x: 38, y: 58 },
  "tinton-falls-nj": { x: 36, y: 90 },
  "oceanport-nj": { x: 62, y: 38 },
  "west-long-branch-nj": { x: 64, y: 70 },
  "long-branch-nj": { x: 82, y: 52 },
  "shrewsbury-nj": { x: 34, y: 30 },
  "red-bank-nj": { x: 30, y: 9 },
  "little-silver-nj": { x: 54, y: 14 },
  "monmouth-beach-nj": { x: 80, y: 23 },
};

export function AreaMap({ className = "" }: { className?: string }) {
  const home = positions[HOME];
  const homeArea = serviceAreas.find((a) => a.slug === HOME);
  const towns = serviceAreas.filter((a) => a.slug !== HOME);
  return (
    <figure className={`fh-reveal fh-reveal-tall fh-pop-group overflow-clip rounded-2xl border border-fh-border bg-white shadow-sm font-fh-sans ${className}`}>
      <div className="relative aspect-[4/5] bg-fh-cream sm:aspect-[2/1] lg:aspect-[5/2]">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <pattern id="fh-map-dots" width="4" height="4" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="0.28" fill="var(--color-fh-ink)" opacity="0.14" />
            </pattern>
            <linearGradient id="fh-map-shore" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="var(--color-fh-blue)" stopOpacity="0" />
              <stop offset="1" stopColor="var(--color-fh-blue)" stopOpacity="0.55" />
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill="url(#fh-map-dots)" />
          {/* The shore side: Long Branch and Monmouth Beach are on the coast. */}
          <rect x="84" width="16" height="100" fill="url(#fh-map-shore)" />
          {/* Eatontown, as a soft shape around the salon. */}
          <ellipse cx={home.x} cy={home.y} rx="13" ry="15" fill="var(--color-fh-pink)" opacity="0.28" />
          {towns.map((a) => (
            <line
              key={a.slug}
              x1={positions[a.slug].x}
              y1={positions[a.slug].y}
              x2={home.x}
              y2={home.y}
              stroke="var(--color-fh-ink)"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              strokeDasharray="1 7"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        {towns.map((a) => (
          <Link
            key={a.slug}
            href={areaPath(a.slug)}
            className="group absolute flex min-h-11 min-w-11 -translate-x-1/2 -translate-y-2 flex-col items-center gap-1 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fh-ink"
            style={{ left: `${positions[a.slug].x}%`, top: `${positions[a.slug].y}%` }}
          >
            <span className="fh-pop block h-4 w-4 rounded-full bg-fh-ink ring-4 ring-white transition-[scale] duration-200 group-hover:scale-125" aria-hidden="true" />
            <span className="whitespace-nowrap rounded-full border border-fh-border bg-white px-2.5 py-1 text-[11px] font-bold text-fh-ink shadow-sm transition-colors duration-200 group-hover:border-fh-pink-dark group-hover:bg-fh-pink-dark group-hover:text-white sm:text-xs">
              {a.city}
            </span>
          </Link>
        ))}

        {/* The salon, in Eatontown. */}
        {homeArea ? (
          <Link
            href={areaPath(HOME)}
            className="group absolute flex -translate-x-1/2 -translate-y-[22px] flex-col items-center gap-1.5 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fh-ink"
            style={{ left: `${home.x}%`, top: `${home.y}%` }}
          >
            <span className="relative grid h-11 w-11 place-items-center">
              <span className="fh-pulse-ring absolute inset-0 rounded-full bg-fh-pink-dark" aria-hidden="true" />
              <span className="relative grid h-11 w-11 place-items-center rounded-full bg-fh-pink-dark text-white shadow-lg ring-4 ring-white">
                <PawIcon className="h-5 w-5" />
              </span>
            </span>
            <span className="whitespace-nowrap rounded-full bg-fh-ink px-2.5 py-1 text-[11px] font-bold text-white shadow sm:text-xs">
              {homeArea.city}
            </span>
          </Link>
        ) : null}
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-fh-border px-5 py-3 text-left text-xs text-fh-ink-soft">
        <span>An illustration, not to scale. Towns are placed by their rough direction from Eatontown.</span>
        <span className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-fh-pink-dark" aria-hidden="true" /> Our salon
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-fh-ink" aria-hidden="true" /> Nearby towns
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
