import { serviceAreas } from "@/lib/site-data";

// Each town's driving distance from the San Bruno base, as ranked bars on one
// shared scale. The figures are read from the `drive` text in
// lib/site-data.ts (Google Maps directions, the same sentence each town page
// prints), never typed in here; a town whose text has no mileage fails the
// build rather than showing a made-up bar. Where the text gives two figures
// (a range, or two neighbourhoods), the solid bar runs to the lower one and
// the lighter part to the higher one.
function miles(city: string, drive: string): [number, number] {
  const found = [...drive.matchAll(/about ([\d.]+)(?: to ([\d.]+))? miles/g)]
    .flatMap((m) => [m[1], m[2]])
    .filter((n): n is string => Boolean(n))
    .map(Number);
  if (!found.length || found.some(Number.isNaN)) throw new Error(`No mileage in the drive text for ${city}`);
  return [Math.min(...found), Math.max(...found)];
}

const base = serviceAreas.find((a) => a.drive === null);
const rows = serviceAreas
  .flatMap((a) => (a.drive ? [{ city: a.city, range: miles(a.city, a.drive) }] : []))
  .sort((x, y) => x.range[0] - y.range[0] || x.range[1] - y.range[1]);
const max = Math.max(...rows.map((r) => r.range[1]));

// Room kept at the end of every bar for its printed value.
const VALUE_ROOM = "6.5rem";

export function DistanceBars({ className = "" }: { className?: string }) {
  return (
    <figure className={`rounded-3xl border border-border bg-white p-5 shadow-sm sm:p-7 ${className}`}>
      <figcaption className="reveal text-base font-bold text-ink">Miles from our {base?.city} base</figcaption>
      <ul className="mt-4 space-y-3">
        {base && (
          <li className="reveal grid items-center gap-x-3 gap-y-1 sm:grid-cols-[9.5rem_minmax(0,1fr)]">
            <span className="text-sm font-semibold text-ink">{base.city}</span>
            <span className="flex items-center gap-2">
              <span className="pop block h-4 w-4 rounded-full bg-brand" aria-hidden="true" />
              <span className="text-sm font-bold text-ink">Home base</span>
            </span>
          </li>
        )}
        {rows.map(({ city, range: [low, high] }) => (
          <li key={city} className="reveal grid items-center gap-x-3 gap-y-1 sm:grid-cols-[9.5rem_minmax(0,1fr)]">
            <span className="text-sm font-semibold text-ink">{city}</span>
            <span className="flex min-w-0 items-center gap-2">
              <span
                className="grow-x flex h-4 shrink-0 overflow-clip rounded-r bg-brand/35"
                style={{ width: `calc((100% - ${VALUE_ROOM}) * ${(high / max).toFixed(4)})` }}
                aria-hidden="true"
              >
                <span className="block h-full bg-brand" style={{ width: `${((low / high) * 100).toFixed(2)}%` }} />
              </span>
              <span className="whitespace-nowrap text-sm font-bold tabular-nums text-ink">
                {low === high ? `${low} mi` : `${low} to ${high} mi`}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-ink-soft">Driving distance to each town, according to Google Maps.</p>
    </figure>
  );
}
