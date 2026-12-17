import type { ReactNode } from "react";
import { PATHS, SITE_URL } from "@/lib/site-data";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";

export type LegalSection = { h2: string; paragraphs?: ReactNode[]; items?: ReactNode[] };

// Shared layout for /privacy-policy and /terms: plain, readable text in the
// site's colors, one H1, breadcrumbs and BreadcrumbList schema.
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
  intro: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <div>
      <Breadcrumbs items={[{ name: "Home", href: PATHS.home }, { name, href: path }]} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: SITE_URL },
          { name, url: `${SITE_URL}${path}` },
        ])}
      />
      <article className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">{title}</h1>
        <p className="mt-2 text-sm text-ink-soft/80">Last updated {updated}</p>
        <p className="mt-6 text-ink-soft leading-relaxed">{intro}</p>
        {sections.map((section) => (
          <section key={section.h2} className="mt-8">
            <h2 className="font-display text-xl font-bold text-ink">{section.h2}</h2>
            {section.paragraphs?.map((p, i) => (
              <p key={i} className="mt-3 text-ink-soft leading-relaxed">
                {p}
              </p>
            ))}
            {section.items && (
              <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-soft leading-relaxed">
                {section.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </article>
    </div>
  );
}
