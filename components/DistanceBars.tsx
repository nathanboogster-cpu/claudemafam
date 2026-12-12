import { serviceAreaPages } from "@/lib/site-data";

// Each town's first FAQ answer carries its Google Maps distance and drive
// time from the studio ("About 4.1 miles (about 10 minutes) via ..."). The
// chart reads its numbers straight out of that copy, so the two can never
// disagree; a town whose answer doesn't match is simply left off.
const rows = serviceAreaPages
  .map((area) => {
    const m = area.faqs[0].answer.match(/About ([\d.]+) miles \(about ([^)]+?) minutes\)/);
    return m ? { city: area.city, miles: Number(m[1]), milesLabel: m[1], minutes: m[2] } : null;
  })
  .filter((r) => r !== null)
  .sort((a, b) => a.miles - b.miles);

const maxMiles = Math.max(...rows.map((r) => r.miles));

// Mobile towns ranked by distance from the Victorville studio: one hue, one
// shared scale, the mileage printed at the tip of each bar. On a town page the
// bar for that town is solid and the others step back.
export function DistanceBars({ highlight, className = "" }: { highlight?: string; className?: string }) {
  if (rows.length === 0) return null;
  return (
    <figure className={`reveal rounded-2xl border border-border bg-white p-5 shadow-sm sm:p-6 ${className}`}>
      <figcaption className="flex items-center gap-2.5 text-sm font-semibold text-ink">
        <span className="relative flex h-3 w-3 shrink-0" aria-hidden="true">
          <span className="pulse-ring absolute inset-0 rounded-full bg-gold" />
          <span className="relative h-3 w-3 rounded-full bg-gold-dark" />
        </span>
        Distance from the Victorville studio
      </figcaption>
      <ul className="mt-4 space-y-3">
        {rows.map((row) => {
          const dim = highlight !== undefined && highlight !== row.city;
          return (
            <li key={row.city} className="grid grid-cols-[minmax(0,6.5rem)_1fr] items-center gap-3 sm:grid-cols-[minmax(0,9rem)_1fr]">
              <div className="min-w-0">
                <p className="text-sm font-semibold leading-tight text-ink">{row.city}</p>
                <p className="text-xs leading-tight text-ink-soft">about {row.minutes} min</p>
              </div>
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className={`grow-x block h-3.5 rounded-r-full ${dim ? "bg-terracotta/30" : "bg-terracotta"}`}
                  style={{ width: `${Math.max(4, (row.miles / maxMiles) * 74)}%` }}
                  aria-hidden="true"
                />
                <span className="shrink-0 text-sm font-bold tabular-nums text-ink">{row.milesLabel} mi</span>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-xs text-ink-soft">Google Maps driving directions. Times vary with traffic.</p>
    </figure>
  );
}
