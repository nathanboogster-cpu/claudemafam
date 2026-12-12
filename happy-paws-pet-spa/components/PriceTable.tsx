import type { PriceRow } from "@/lib/site-data";

// A real <table>, so the prices are readable by screen readers, crawlers and
// answer engines exactly as listed.
export function PriceTable({ caption, rows, firstCol = "Size", id }: { caption: string; rows: PriceRow[]; firstCol?: string; id?: string }) {
  return (
    <div id={id} className="overflow-hidden rounded-3xl border border-line bg-paper">
      <table className="w-full text-left">
        <caption className="border-b border-line bg-sky px-5 py-3 text-left font-sans text-base font-bold text-ink sm:px-6">{caption}</caption>
        <thead className="sr-only">
          <tr>
            <th scope="col">{firstCol}</th>
            <th scope="col">Price</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((row) => (
            <tr key={row.label} className="hover:bg-sky/40">
              <th scope="row" className="px-5 py-3 font-semibold text-ink sm:px-6">
                {row.label}
                {row.examples && <span className="block text-sm font-normal text-ink-soft">{row.examples}</span>}
                {row.note && <span className="block text-sm font-normal italic text-ink-soft">{row.note}</span>}
              </th>
              <td className="whitespace-nowrap px-5 py-3 text-right text-lg font-bold tabular-nums text-denim sm:px-6">{row.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
