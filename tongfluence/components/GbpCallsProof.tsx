import Image from "next/image";
import { gbpCallsProof } from "@/lib/site-data";
import { CountUp } from "./CountUp";
import { Reveal } from "./Reveal";

// The measured result: three figures, the two Google reports they were read
// from, and one sentence saying whose numbers they are and where they came
// from. The arithmetic sits behind a disclosure for anyone who wants it.
//
// Each fact is stated once. Metric, sample, period, source and method are all
// here, but not as a five-row form repeated above a caption that repeats them.
export function GbpCallsProof({ location }: { location: string }) {
  const p = gbpCallsProof;
  const who = p.clientName || "One client";
  const appts = p.appointments.period ? p.appointments : null;

  // Each calls tile carries a bar filled to its share of the larger month, so
  // the size of the jump is visible before the numbers are read.
  const most = Math.max(p.before.calls, p.after.calls);
  const tiles: {
    label: string;
    value: number;
    prefix: string;
    note: string;
    highlight?: boolean;
    meter?: number;
    badge?: string;
  }[] = [
    {
      label: p.before.label,
      value: p.before.calls,
      prefix: "",
      note: "calls from his Google profile",
      meter: p.before.calls / most,
    },
    {
      label: p.after.label,
      value: p.after.calls,
      prefix: "",
      note: `calls, ${p.multiple.toFixed(1)}× February`,
      highlight: true,
      meter: p.after.calls / most,
      badge: `${p.multiple.toFixed(1)}×`,
    },
    ...(appts
      ? [{ label: p.after.label, value: appts.count, prefix: appts.approximate ? "~" : "", note: "appointments booked in MoeGo" }]
      : []),
  ];

  return (
    <figure className="m-0" data-location={location}>
      {/* On a phone the two months sit side by side, so the jump reads at a
          glance; a third tile takes the full row under them. */}
      <div className={`grid grid-cols-2 gap-3 ${tiles.length === 3 ? "sm:grid-cols-3" : ""}`}>
        {tiles.map((t, i) => (
          <Reveal
            key={t.note}
            delay={i * 90}
            className={`rounded-xl border p-4 sm:p-6 ${i === 2 ? "col-span-2 sm:col-span-1" : ""} ${
              t.highlight
                ? "tf-halo tf-halo-glow border-[#1c1714] bg-[#1c1714] text-white"
                : "tf-glow border-tf-border bg-tf-card text-tf-ink"
            }`}
          >
            <p
              className={`tf-caps flex items-center justify-between gap-2 text-xs ${
                t.highlight ? "text-tf-bronze-light" : "text-tf-brown"
              }`}
            >
              {t.label}
              {t.badge ? (
                <span className="rounded-full bg-tf-gold px-2 py-0.5 text-[0.7rem] tracking-normal text-[#1c1714]">
                  {t.badge}
                </span>
              ) : null}
            </p>
            <p className="mt-3 font-tf-display text-5xl font-bold leading-none sm:text-6xl">
              {t.prefix ? <span className="mr-0.5 align-[0.12em] text-4xl">{t.prefix}</span> : null}
              <span className={t.highlight ? "tf-gold-text" : undefined}>
                <CountUp value={t.value} />
              </span>
            </p>
            <p className={`mt-3 text-sm ${t.highlight ? "text-white/80" : "text-tf-ink-soft"}`}>{t.note}</p>
            {t.meter != null ? (
              <span
                aria-hidden="true"
                className={`tf-meter mt-4 ${t.highlight ? "tf-meter-dark" : ""}`}
                style={{ "--v": t.meter } as React.CSSProperties}
              >
                <span />
              </span>
            ) : null}
          </Reveal>
        ))}
      </div>

      <div className="mt-3 grid gap-3 md:grid-cols-2">
        {[p.before, p.after].map((m, i) => (
          <Reveal key={m.label} delay={120 + i * 90} className="overflow-hidden rounded-xl border border-tf-border bg-[#202125]">
            <Image
              src={m.image}
              alt={`Google Business Profile performance report for ${m.label}: ${m.calls} calls made from the profile, shown as a daily line chart.`}
              width={1600}
              height={i === 0 ? 566 : 546}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="h-auto w-full"
            />
            <p className="border-t border-white/10 px-4 py-2 text-xs text-white/70">
              {m.label} · {m.calls} calls
            </p>
          </Reveal>
        ))}
      </div>

      <figcaption className="mt-4 text-sm leading-relaxed text-tf-ink-soft">
        {who}, one Tongfluence grooming client. Google counted the calls. The reports are above.
        {appts ? " The appointments are a rough count from his booking software." : ""}
        <details className="group mt-2">
          <summary className="inline-block cursor-pointer list-none py-2 font-medium text-tf-brown-dark underline underline-offset-4 hover:text-tf-brown-darker">
            How this was counted
          </summary>
          <p className="mt-2">
            Monthly totals: {p.after.calls} ÷ {p.before.calls} = {p.multiple.toFixed(1)}×. February is{" "}
            {p.after.days - p.before.days} days shorter. Per day, calls went from {p.perDayBefore.toFixed(2)} to{" "}
            {p.perDayAfter.toFixed(2)}, or {p.perDayMultiple.toFixed(1)}×. Nothing is left out.
          </p>
        </details>
      </figcaption>
    </figure>
  );
}
