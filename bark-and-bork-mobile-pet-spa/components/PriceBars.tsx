import { sizeTiers, bathAndTidy, fullGroom, type SizeKey } from "@/lib/site-data";

const dollars = (price: string) => Number(price.replace(/[^0-9.]/g, ""));

// Both packages share one scale (the highest published starting price), so
// a bar in one chart can be compared with a bar in the other.
const SCALE_MAX = Math.max(
  ...[bathAndTidy.pricing, fullGroom.pricing].flatMap((p) => sizeTiers.map((t) => dollars(p[t.key].price))),
);

// Starting prices as horizontal bars: one hue, the published price printed
// at the tip of each bar. Purely a picture of the numbers in the pricing
// table that sits right below it — the table stays the text version.
export function PriceBars({
  pricing,
  className = "",
}: {
  pricing: Record<SizeKey, { price: string; duration: string }>;
  className?: string;
}) {
  return (
    <figure className={`reveal rounded-2xl border border-bb-border bg-white p-5 shadow-sm font-bb-sans ${className}`}>
      <figcaption className="text-sm font-semibold text-bb-ink">Starting price by size</figcaption>
      <ul className="mt-4 space-y-3">
        {sizeTiers.map((tier) => (
          <li key={tier.key} className="group grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[7.5rem_minmax(0,1fr)]">
            <div className="min-w-0">
              <p className="text-sm font-semibold leading-tight text-bb-ink">{tier.label}</p>
              <p className="text-xs leading-tight text-bb-ink-soft">{tier.weight}</p>
            </div>
            {/* Right padding keeps room for the price at the tip of the longest bar. */}
            <div className="min-w-0 pr-14">
              <div className="flex items-center gap-2">
                <span
                  className="grow-x block h-4 shrink-0 rounded-r-full bg-bb-coral-dark transition-colors group-hover:bg-bb-coral-darker"
                  style={{ width: `${(dollars(pricing[tier.key].price) / SCALE_MAX) * 100}%` }}
                  aria-hidden="true"
                />
                <span className="shrink-0 text-sm font-bold tabular-nums text-bb-ink">{pricing[tier.key].price}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-bb-ink-soft">Bar length shows the starting price.</p>
    </figure>
  );
}
