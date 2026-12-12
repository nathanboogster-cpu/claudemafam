// "Every 4 to 8 weeks" as a range on a twelve-week line. One hue; the range
// is labelled in words, and the sentence under it says the same thing.
export function GroomRhythm({ subject = "Longer coats that keep growing" }: { subject?: string }) {
  const weeks = Array.from({ length: 13 }, (_, i) => i);
  return (
    <figure className="reveal rounded-3xl border border-line bg-paper p-5 sm:p-7">
      <figcaption className="font-sans text-base font-bold text-ink">How long between grooms?</figcaption>
      <div className="relative mt-10">
        <div className="h-4 rounded-full bg-sky" />
        <div className="grow-x absolute top-0 h-4 rounded-full bg-denim" style={{ left: `${(4 / 12) * 100}%`, width: `${(4 / 12) * 100}%` }} />
        <p className="absolute -top-7 text-sm font-bold text-denim" style={{ left: `${(4 / 12) * 100}%` }}>
          4 to 8 weeks
        </p>
        <ol className="mt-2 flex justify-between text-[11px] tabular-nums text-ink-soft" aria-hidden>
          {weeks.map((w) => (
            <li key={w} className={`w-0 whitespace-nowrap ${w % 2 ? "invisible sm:visible" : ""}`}>
              <span className="-ml-1">{w}</span>
            </li>
          ))}
        </ol>
        <p className="mt-1 text-right text-[11px] text-ink-soft">weeks since the last groom</p>
      </div>
      <p className="mt-3 text-sm text-ink-soft">
        {subject}, like Shih Tzus, doodles and poodles, do best with a groom every 4 to 8 weeks. Short-haired dogs can go longer between baths.
      </p>
    </figure>
  );
}
