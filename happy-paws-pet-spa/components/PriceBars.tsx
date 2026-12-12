import type { PriceRow } from "@/lib/site-data";

// Every bar chart on the site shares one scale, so a bar on one chart can be
// compared with a bar on another.
export const PRICE_SCALE_MAX = 140;

// Starting prices as ranked horizontal bars: one hue, the listed price at the
// tip of each bar, examples under the name. The bar length is the lowest
// figure in the listed range. The price table beside it is the table view.
export function PriceBars({ title, rows, max = PRICE_SCALE_MAX, note }: { title: string; rows: PriceRow[]; max?: number; note?: string }) {
  return (
    <figure className="reveal rounded-3xl border border-line bg-paper p-5 sm:p-7">
      <figcaption className="font-sans text-base font-bold text-ink">{title}</figcaption>
      <ul className="mt-4 space-y-3.5">
        {rows.map((row) => (
          <li key={row.label} className="group grid grid-cols-[minmax(0,9.5rem)_1fr] items-center gap-3 sm:grid-cols-[minmax(0,13rem)_1fr]">
            <div className="min-w-0">
              <p className="text-sm font-semibold leading-tight text-ink">{row.label}</p>
              {row.examples && <p className="text-xs leading-tight text-ink-soft">{row.examples}</p>}
            </div>
            <div className="flex items-center gap-2">
              <span
                className="grow-x block h-4 rounded-r bg-denim transition-colors group-hover:bg-denim-deep"
                style={{ width: `${Math.max(4, (row.from / max) * 82)}%` }}
                aria-hidden
              />
              <span className="shrink-0 text-sm font-bold tabular-nums text-ink">{row.price}</span>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-ink-soft">{note ?? "Bar length shows the starting price."}</p>
    </figure>
  );
}
