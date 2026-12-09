import { priceGroups, priceNote, type PriceGroup } from "@/lib/site-data";

// One or more price groups from the old site's Pricing page, as tables.
export function PriceTable({
  ids,
  headingLevel = "h3",
  showNote = true,
}: {
  ids?: readonly string[];
  headingLevel?: "h2" | "h3";
  showNote?: boolean;
}) {
  const Heading = headingLevel;
  const groups: PriceGroup[] = ids ? priceGroups.filter((g) => ids.includes(g.id)) : priceGroups;
  return (
    <div className="space-y-6">
      {groups.map((g) => (
        <section key={g.id} id={g.id} className="rounded-2xl border border-border bg-white p-6 shadow-sm">
          <Heading className="font-display text-xl font-bold text-ink">{g.title}</Heading>
          <p className="mt-2 text-sm text-ink-soft">{g.intro}</p>
          <table className="mt-4 w-full text-sm">
            <caption className="sr-only">{g.title} prices</caption>
            <tbody className="divide-y divide-border">
              {g.rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row" className="py-2 pr-4 text-left font-semibold text-ink">
                    {r.label}
                    {r.example ? <span className="block text-xs font-normal text-ink-soft">{r.example}</span> : null}
                  </th>
                  <td className="py-2 text-right font-display text-base font-bold whitespace-nowrap text-brand">{r.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
      {showNote ? <p className="text-sm text-ink-soft">{priceNote}</p> : null}
    </div>
  );
}
