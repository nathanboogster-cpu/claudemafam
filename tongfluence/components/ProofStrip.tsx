import Link from "next/link";
import { clientBuilds, buildStats } from "@/lib/client-builds";
import { PATHS, caseStudyPath, headlineResult } from "@/lib/site-data";
import { CountUp } from "./CountUp";

// Early proof. Real grooming businesses, real markets, real page counts —
// no logos we don't have permission to use, no invented client totals, and
// no performance numbers without their evidence beside them.
export function ProofStrip() {
  return (
    <div className="tf-glow rounded-2xl border border-tf-border bg-tf-card p-6 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 className="font-tf-display text-lg font-bold text-tf-ink">
          <CountUp value={buildStats.siteCount} className="tf-accent" /> grooming businesses,{" "}
          <CountUp value={buildStats.totalPages} className="tf-accent" duration={1300} /> pages built
        </h2>
        <Link
          href={PATHS.caseStudies}
          className="inline-block py-2 text-sm font-semibold text-tf-brown-dark underline underline-offset-4 hover:text-tf-brown-darker"
        >
          See the builds
        </Link>
      </div>

      <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 sm:gap-x-6 lg:grid-cols-4">
        {clientBuilds.map((b) => (
          <li key={b.slug} className="border-l-2 border-tf-brown/40 pl-3">
            <p className="text-sm font-semibold text-tf-ink">
              {b.hasCaseStudy ? (
                <Link href={caseStudyPath(b.slug)} className="inline-block py-1 hover:text-tf-brown-dark">
                  {b.name}
                </Link>
              ) : (
                b.name
              )}
            </p>
            <p className="text-xs text-tf-ink-soft">
              {b.market} · {b.businessType}
            </p>
          </li>
        ))}
      </ul>

      <p className="mt-6 border-t border-tf-border pt-4 text-xs leading-relaxed text-tf-ink-soft">
        Websites Tongfluence built. Page counts come from each site&rsquo;s own sitemap.
        {headlineResult
          ? null
          : " We do not show traffic, ranking or call figures here, because we have not measured them yet. Made-up numbers are the reason most agency “results” pages are worthless."}
      </p>
    </div>
  );
}
