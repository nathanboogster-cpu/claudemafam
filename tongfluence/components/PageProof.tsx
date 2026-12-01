import Link from "next/link";
import { pageProof, testimonials, caseStudyPath, PATHS, type PageProofKey } from "@/lib/site-data";
import { getBuild } from "@/lib/client-builds";
import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { ArrowRightIcon } from "./icons";

// Proof near the top of a money page: one measured figure with its client,
// town, period and source, and one client message with a first name and a
// town. Both come from lib/site-data.ts (pageProof), where each figure
// repeats a published results line and each quote is a real message shown
// with its original on /testimonials. A page with no measured figure shows
// the message alone.
export function PageProof({ page }: { page: PageProofKey }) {
  const { figure, quote } = pageProof[page];
  const t = testimonials[quote];
  const quoteBuild = getBuild(t.buildSlug);
  const figureBuild = figure ? getBuild(figure.build) : null;
  if (!quoteBuild) return null;

  return (
    <Section width="narrow" className="pb-12" as="aside" labelledBy={`${page}-proof`}>
      <h2 id={`${page}-proof`} className="sr-only">
        Proof
      </h2>
      <div className={`grid gap-3 ${figure ? "md:grid-cols-2" : ""}`}>
        {figure && figureBuild ? (
          <Reveal className="tf-halo tf-halo-glow rounded-xl border border-[#1c1714] bg-[#1c1714] p-6 text-white">
            <p className="tf-caps text-xs text-tf-bronze-light">
              Measured · {figureBuild.name}, {figureBuild.market}
            </p>
            <p className="mt-3 font-tf-display text-4xl font-bold leading-none sm:text-5xl">
              <span className="tf-gold-text">{figure.value}</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/85">{figure.label}</p>
            <p className="mt-3 text-xs leading-relaxed text-white/60">
              {figure.period}. Source: {figure.source}. One client, not an average.
            </p>
            {figureBuild.hasCaseStudy ? (
              <Link
                href={caseStudyPath(figureBuild.slug)}
                className="group mt-4 inline-flex items-center gap-2 text-sm font-semibold text-tf-gold"
              >
                Read the build
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            ) : null}
          </Reveal>
        ) : null}

        <Reveal delay={90} className="tf-glow flex flex-col rounded-xl border border-tf-border bg-tf-card p-6">
          <blockquote className="flex-1">
            <p className="font-tf-display text-xl font-bold leading-snug text-tf-ink">
              <span aria-hidden="true" className="text-tf-accent">&ldquo;</span>
              {t.quote}
              <span aria-hidden="true" className="text-tf-accent">&rdquo;</span>
            </p>
          </blockquote>
          <p className="mt-4 text-sm font-semibold text-tf-ink">
            {t.name}, {quoteBuild.name}
          </p>
          <p className="text-xs text-tf-ink-soft">
            {quoteBuild.market} · {t.channel}, {t.dateLabel}
          </p>
          <Link
            href={PATHS.testimonials}
            className="group mt-4 inline-flex items-center gap-2 text-sm font-semibold text-tf-brown-dark"
          >
            See the original message
            <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </div>
    </Section>
  );
}
