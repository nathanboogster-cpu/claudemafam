import { resultsRail } from "@/lib/site-data";
import { CountUp } from "./CountUp";
import { Reveal } from "./Reveal";
import { ArrowRightIcon } from "./icons";

// The dark band directly under the homepage hero: four measured figures, one
// per column, counting up as they come into view. It is a summary, not new
// evidence. Every figure is published with its report in the Measured
// section or on a case-study card, and the band links down to it.
export function ResultsRail() {
  const r = resultsRail;
  return (
    <div className="tf-rail" data-location="home_results_rail">
      <div className="mx-auto max-w-6xl px-4 py-9 sm:py-11">
        <p className="tf-caps flex items-center gap-3 text-xs text-tf-bronze-light">
          <span aria-hidden="true" className="block h-px w-5 bg-current" />
          {r.heading}
        </p>
        <ul className="mt-6 grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-4 lg:gap-x-0">
          {r.items.map((it, i) => (
            <Reveal
              as="li"
              key={it.client}
              delay={i * 110}
              className="lg:border-l lg:border-white/10 lg:px-6 lg:first:border-l-0 lg:first:pl-0"
            >
              <p className="font-tf-display text-[2.6rem] font-extrabold leading-none tracking-[-0.03em] sm:text-6xl">
                <span className="tf-gold-text">
                  {it.prefix ? <span className="mr-0.5 align-[0.14em] text-[0.6em]">{it.prefix}</span> : null}
                  <CountUp value={it.value} decimals={it.decimals} suffix={it.suffix} duration={1400} />
                </span>
                {it.unit ? <span className="ml-1.5 text-lg font-semibold text-white/60 sm:text-xl">{it.unit}</span> : null}
              </p>
              <p className="mt-3 text-sm leading-snug text-white/85">{it.label}</p>
              <p className="tf-caps mt-2 text-[0.65rem] leading-relaxed text-white/50">{it.client}</p>
            </Reveal>
          ))}
        </ul>
        <p className="mt-8 flex flex-col gap-x-4 gap-y-2 border-t border-white/10 pt-5 text-xs leading-relaxed text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <span className="max-w-3xl">{r.note}</span>
          <a
            href="#measured"
            className="group inline-flex shrink-0 items-center gap-1.5 py-1 font-semibold text-tf-gold underline-offset-4 hover:underline"
          >
            See the reports
            <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>
        </p>
      </div>
    </div>
  );
}
