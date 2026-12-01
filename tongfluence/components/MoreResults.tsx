import Link from "next/link";
import { moreResults, caseStudyPath } from "@/lib/site-data";
import { ProofScreenshots } from "./ProofScreenshots";
import { Reveal } from "./Reveal";
import { ArrowRightIcon } from "./icons";

// The compact row under the Carlos block: one tile per client, the same
// tile style, a smaller number. The figure and its label come from
// lib/site-data.ts (moreResults), so they can be updated without touching
// this file. A leading "~" and a trailing "/ mo" are set smaller, the way
// the Carlos tiles set their prefix.
function BigValue({ value }: { value: string }) {
  const m = value.match(/^(~?)\s*(.*?)\s*(\/\s*mo)?$/);
  const prefix = m?.[1] ?? "";
  const core = m?.[2] ?? value;
  const suffix = m?.[3] ?? "";
  return (
    <p className="mt-3 font-tf-display text-5xl font-bold leading-none text-tf-ink">
      {prefix ? <span className="mr-0.5 align-[0.12em] text-3xl">{prefix}</span> : null}
      {core}
      {suffix ? <span className="ml-2 align-[0.12em] text-2xl text-tf-ink-soft">{suffix}</span> : null}
    </p>
  );
}

export function MoreResults({
  location,
  heading,
  className = "mt-8",
}: {
  location: string;
  /** Overrides the label above the tiles. */
  heading?: string;
  className?: string;
}) {
  const r = moreResults;
  if (!r.items.length) return null;
  return (
    <figure className={`m-0 ${className}`} data-location={location}>
      <p className="tf-caps text-xs text-tf-brown">{heading ?? r.heading}</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {r.items.map((t, i) => (
          <Reveal key={t.slug} delay={i * 90} className="tf-glow rounded-xl border border-tf-border bg-tf-card p-6">
            <p className="tf-caps text-xs text-tf-brown">{t.client}</p>
            <BigValue value={t.value} />
            <p className="mt-3 text-sm text-tf-ink-soft">{t.label}</p>
            {/* The same two figures as the label, drawn to scale. */}
            <dl className="mt-4 space-y-2" aria-hidden="true">
              {[t.before, t.after].map((m, j) => (
                <div key={m.label} className="grid grid-cols-[5.5rem_minmax(0,1fr)_2.25rem] items-center gap-3 text-xs">
                  <dt className={j === 1 ? "font-semibold text-tf-ink" : "text-tf-ink-soft"}>{m.label}</dt>
                  <dd className="m-0">
                    <span
                      className="tf-meter"
                      style={{ "--v": t.after.n > 0 ? m.n / t.after.n : 0 } as React.CSSProperties}
                    >
                      <span />
                    </span>
                  </dd>
                  <dd className={`m-0 text-right ${j === 1 ? "font-bold text-tf-ink" : "text-tf-ink-soft"}`}>{m.value}</dd>
                </div>
              ))}
            </dl>
            <ProofScreenshots items={t.screenshots} className="mt-4" />
            <Link
              href={caseStudyPath(t.slug)}
              className="group mt-4 inline-flex items-center gap-2 text-sm font-semibold text-tf-brown-dark"
            >
              Read the build
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        ))}
      </div>
      <figcaption className="mt-4 text-sm leading-relaxed text-tf-ink-soft">{r.method}</figcaption>
    </figure>
  );
}
