import type { ReactNode } from "react";
import { Eyebrow } from "@/components/Eyebrow";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { PATHS, SITE_URL } from "@/lib/site-data";

export type LegalSection = { h2: string; paragraphs?: ReactNode[]; items?: ReactNode[] };

// Shared layout for /privacy-policy and /terms: plain, readable text in the
// site's fonts and colours, one H1, breadcrumbs and BreadcrumbList schema.
export function LegalPage({
  title,
  name,
  path,
  updated,
  intro,
  sections,
}: {
  title: string;
  name: string;
  path: string;
  updated: string;
  intro: ReactNode[];
  sections: LegalSection[];
}) {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: `${SITE_URL}${PATHS.home}` },
          { name, url: `${SITE_URL}${path}` },
        ])}
      />
      <Breadcrumbs items={[{ name: "Home", href: PATHS.home }, { name, href: path }]} />
      <article className="mx-auto max-w-3xl px-4 py-12">
        <Eyebrow>Bow Wags</Eyebrow>
        <h1 className="mt-1 font-bw-display text-4xl font-bold text-bw-ink sm:text-5xl">{title}</h1>
        <p className="mt-2 text-sm text-bw-ink-soft">Last updated {updated}</p>
        {intro.map((p, i) => (
          <p key={i} className="mt-5 leading-relaxed text-bw-ink-soft">
            {p}
          </p>
        ))}
        {sections.map((section) => (
          <section key={section.h2} className="mt-10">
            <h2 className="font-bw-display text-2xl font-bold text-bw-ink">{section.h2}</h2>
            {section.paragraphs?.map((p, i) => (
              <p key={i} className="mt-3 leading-relaxed text-bw-ink-soft">
                {p}
              </p>
            ))}
            {section.items && (
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-bw-ink-soft marker:text-bw-red-dark">
                {section.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </article>
    </>
  );
}
