import { boardingPricing } from "@/lib/site-data";

// The three published boarding rates as bars on one shared scale that starts
// at $0, so the drop for longer stays can be seen at a glance. One hue, the
// price printed at the tip of each bar. The rate cards above it are the
// text version of the same numbers.
export function BoardingRateBars({ className = "" }: { className?: string }) {
  const rows = boardingPricing.tiers.map((t) => ({ ...t, value: Number(t.price.replace(/[^0-9.]/g, "")) }));
  const max = Math.max(...rows.map((r) => r.value));
  return (
    <figure className={`reveal rounded-2xl border border-bw-border bg-white p-5 sm:p-6 ${className}`}>
      <figcaption className="text-sm font-semibold text-bw-ink">Nightly rate by length of stay</figcaption>
      <ul className="mt-4 space-y-3">
        {rows.map((row) => (
          <li key={row.range} className="group grid grid-cols-[minmax(0,6.5rem)_1fr] items-center gap-3">
            <p className="min-w-0 text-sm font-semibold leading-tight text-bw-ink-soft">{row.range}</p>
            <div className="flex min-w-0 items-center gap-2">
              <span
                className="grow-x block h-4 rounded-r-full bg-bw-red transition-colors group-hover:bg-bw-red-dark"
                style={{ width: `${(row.value / max) * 80}%` }}
                aria-hidden="true"
              />
              <span className="shrink-0 text-sm font-bold tabular-nums text-bw-ink">
                {row.price}
                <span className="font-normal text-bw-ink-soft">{row.unit}</span>
              </span>
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}
