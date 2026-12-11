import Link from "next/link";
import { areaPath, business, salonMapPosition, serviceAreas } from "@/lib/site-data";
import { PawIcon } from "./icons";

// A stylised map of where customers drive in from. Towns are placed by their
// real latitude and longitude, the salon sits on State Road 37 (South Florida
// Avenue), and each town links to its page. It is an illustration, not a
// navigation map, and says so; live directions are one tap away on each page.
export function AreaMap({ highlight }: { highlight?: string }) {
  const s = salonMapPosition;
  return (
    <figure className="reveal overflow-hidden rounded-[2rem] border border-line bg-paper shadow-sm">
      <div className="relative aspect-[4/3] bg-sky sm:aspect-[185/100]">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <pattern id="map-dots" width="4" height="4" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="0.28" fill="#2b597d" opacity="0.18" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#map-dots)" />
          {/* Lakeland, as a soft shape around the city and the salon. */}
          <ellipse cx="46" cy="40" rx="15" ry="20" fill="#ffffff" opacity="0.75" />
          {/* State Road 37: South Florida Avenue, running south to Mulberry. */}
          <path d={`M45.6 41 L${s.x} ${s.y} L42.6 75.7`} fill="none" stroke="#2b597d" strokeOpacity="0.35" strokeWidth="5" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
          {serviceAreas.map((a) => (
            <line
              key={a.slug}
              x1={a.map.x}
              y1={a.map.y}
              x2={s.x}
              y2={s.y}
              stroke={highlight === a.slug ? "#e2930f" : "#2b597d"}
              strokeWidth={highlight === a.slug ? 3 : 1.5}
              strokeDasharray="1 7"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        <p className="pointer-events-none absolute left-[46%] top-[21%] -translate-x-1/2 text-[11px] font-bold uppercase tracking-[0.3em] text-denim/60 sm:text-xs">
          Lakeland
        </p>
        <p className="pointer-events-none absolute left-[45%] top-[64%] -translate-x-[115%] text-[10px] font-semibold text-denim/70">SR 37</p>

        {/* The salon */}
        <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
          <span className="absolute inset-0 animate-pulse-ring rounded-full bg-amber" aria-hidden />
          <span className="relative grid h-11 w-11 place-items-center rounded-full bg-amber text-ink shadow-lg ring-4 ring-white">
            <PawIcon className="h-6 w-6" />
          </span>
          <span className="absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-full bg-navy px-2.5 py-1 text-[11px] font-bold text-white shadow sm:text-xs">
            {business.shortName}
          </span>
        </div>

        {serviceAreas.map((a) => {
          const active = highlight === a.slug;
          return (
            <Link
              key={a.slug}
              href={areaPath(a.slug)}
              aria-current={active ? "page" : undefined}
              className="group absolute flex -translate-x-1/2 -translate-y-2 flex-col items-center gap-1"
              style={{ left: `${a.map.x}%`, top: `${a.map.y}%` }}
            >
              <span className={`block h-4 w-4 rounded-full ring-4 ring-white transition group-hover:scale-125 ${active ? "bg-amber-deep" : "bg-denim"}`} />
              <span
                className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-bold shadow-sm transition sm:text-xs ${
                  active ? "bg-amber text-ink" : "bg-white text-ink group-hover:bg-denim group-hover:text-white"
                }`}
              >
                {a.city}
              </span>
            </Link>
          );
        })}
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-xs text-ink-soft">
        <span>Towns placed by latitude and longitude. An illustration, not to scale for driving.</span>
        <span className="flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            <span className="rounded-full bg-amber" style={{ width: 10, height: 10 }} /> Our salon
          </span>
          <span className="flex items-center gap-1.5">
            <span className="rounded-full bg-denim" style={{ width: 10, height: 10 }} /> Towns with a page
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
