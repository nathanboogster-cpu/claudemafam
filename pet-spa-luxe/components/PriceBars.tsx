import { sizePricing } from "@/lib/site-data";

const toNumber = (price: string) => Number(price.replace(/[^0-9.]/g, ""));

// Both charts share one scale (the highest listed price), so a bar in one
// can be compared with a bar in the other.
const SCALE_MAX = Math.max(...sizePricing.flatMap((t) => [toNumber(t.essentialBath), toNumber(t.fullGrooming)]));

const charts = [
  { title: "Essential Bath", key: "essentialBath" },
  { title: "Full Dog Grooming", key: "fullGrooming" },
] as const;

// The size-based price list as bars: one hue, the listed price printed at
// the tip of each bar, the weight range under each size. Every number comes
// straight from `sizePricing`; the price table beside it is the text view.
export function PriceBars({ className = "" }: { className?: string }) {
  return (
    <div className={`reveal rounded-2xl border border-psl-border bg-white p-5 font-psl-sans shadow-sm sm:p-6 ${className}`}>
      <div className="grid gap-6 sm:grid-cols-2 sm:gap-8">
        {charts.map((chart) => (
          <figure key={chart.key} className="min-w-0">
            <figcaption className="text-sm font-semibold text-psl-ink">{chart.title}</figcaption>
            <ul className="mt-3 space-y-3">
              {sizePricing.map((tier) => {
                const price = tier[chart.key];
                return (
                  <li key={tier.size} className="group grid grid-cols-[5.25rem_minmax(0,1fr)] items-center gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold leading-tight text-psl-ink">{tier.size}</p>
                      <p className="text-xs leading-tight text-psl-ink-soft">{tier.weightRange}</p>
                    </div>
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className="grow-x block h-3.5 rounded-r-full bg-gradient-to-r from-psl-brass-dark to-psl-brass"
                        style={{ width: `${(toNumber(price) / SCALE_MAX) * 80}%` }}
                        aria-hidden="true"
                      />
                      <span className="shrink-0 text-sm font-bold text-psl-ink">{price}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </figure>
        ))}
      </div>
      <p className="mt-5 text-xs text-psl-ink-soft">Bar length shows the price. Both charts use the same scale.</p>
    </div>
  );
}
