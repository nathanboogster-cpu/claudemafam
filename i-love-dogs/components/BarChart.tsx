import type { CSSProperties } from "react";
import { packages, townPages } from "@/lib/site-data";

type Row = { label: string; value: number; text: string; detail?: string };

// Ranked horizontal bars: one hue, one shared scale, the figure printed as
// real text at the tip of each bar. The bars themselves are decoration.
// `tip` is the room kept free after the longest bar for its figure, so the
// text never runs out of the card on a narrow phone; `label` is the width of
// the name column on phones.
function Bars({
  title,
  rows,
  note,
  tip,
  label,
  className = "",
}: {
  title: string;
  rows: Row[];
  note: string;
  tip: string;
  label: string;
  className?: string;
}) {
  const max = Math.max(...rows.map((r) => r.value));
  return (
    <figure className={`reveal rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-6 ${className}`}>
      <figcaption className="text-sm font-semibold text-ink">{title}</figcaption>
      <ul className="mt-4 space-y-3" style={{ "--label": label } as CSSProperties}>
        {rows.map((row) => (
          <li key={row.label} className="grid grid-cols-[minmax(0,var(--label))_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[minmax(0,9rem)_minmax(0,1fr)]">
            <span className="text-sm font-semibold leading-tight text-ink">{row.label}</span>
            <span className="flex min-w-0 items-center gap-2">
              <span
                className="grow-x block h-3.5 shrink-0 rounded-r-full bg-brand"
                style={{ width: `calc((100% - ${tip}) * ${Math.max(0.05, row.value / max).toFixed(3)})` }}
                aria-hidden="true"
              />
              <span className="whitespace-nowrap text-sm font-bold text-ink">
                {row.text}
                {row.detail ? <span className="font-normal text-ink-soft"> · {row.detail}</span> : null}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-ink-soft">{note}</p>
    </figure>
  );
}

// The three published starting prices, straight from `packages`.
export function PriceBars({ className = "" }: { className?: string }) {
  return (
    <Bars
      className={className}
      title="Starting price by package"
      tip="3.5rem"
      label="6.5rem"
      rows={packages.map((p) => ({ label: p.name, value: p.price, text: `$${p.price}` }))}
      note="Bar length shows the starting price."
    />
  );
}

// Driving distance and time from each town to the salon. The figures are the
// ones already published on each town page (its first FAQ answer: "About 0.8
// miles (about 5 minutes) ... according to Google Maps"), read from there so
// the chart can never disagree with the page. A town whose answer doesn't
// carry both figures is left out.
const drives: Row[] = townPages
  .flatMap((t) => {
    const m = t.faqs[0].answer.match(/About ([\d.]+) miles \(about (\d+) minutes\)/);
    return m ? [{ label: t.city, value: Number(m[1]), text: `${Number(m[1])} mi`, detail: `${m[2]} min` }] : [];
  })
  .sort((a, b) => a.value - b.value);

export function DriveBars({ className = "" }: { className?: string }) {
  if (drives.length === 0) return null;
  return (
    <Bars
      className={className}
      title="Drive to the salon from each town"
      tip="7rem"
      label="5.5rem"
      rows={drives}
      note="Bar length shows the driving distance, according to Google Maps. Times vary with traffic."
    />
  );
}
