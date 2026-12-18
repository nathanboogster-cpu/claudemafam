import type { ReactNode } from "react";
import { Eyebrow } from "@/components/Eyebrow";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { business, PATHS, SITE_URL } from "@/lib/site-data";

export type LegalSection = { h2: string; paragraphs?: ReactNode[]; items?: ReactNode[] };

export const legalLink = "font-semibold text-brand underline underline-offset-4 hover:text-brand-dark";

// Shared layout for /privacy-policy/ and /terms/: plain, readable text in the
// site's fonts and colours, one H1, breadcrumbs and BreadcrumbList schema.
export function LegalPage({
  title,
  path,
  updated,
  intro,
  sections,
}: {
  title: string;
  path: string;
  updated: string;
  intro: ReactNode[];
  sections: LegalSection[];
}) {
  return (
    <div>
      <Breadcrumbs items={[{ name: "Home", href: PATHS.home }, { name: title, href: path }]} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: `${SITE_URL}/` },
          { name: title, url: `${SITE_URL}${path}` },
        ])}
      />
      <article className="mx-auto max-w-3xl px-4 py-10">
        <Eyebrow>{business.name}</Eyebrow>
        <h1 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">{title}</h1>
        <p className="mt-2 text-sm text-ink-soft">Last updated {updated}</p>
        {intro.map((p, i) => (
          <p key={i} className="mt-5 leading-relaxed text-ink-soft">
            {p}
          </p>
        ))}
        {sections.map((section) => (
          <section key={section.h2} className="mt-10">
            <h2 className="font-display text-2xl font-bold text-ink">{section.h2}</h2>
            {section.paragraphs?.map((p, i) => (
              <p key={i} className="mt-3 leading-relaxed text-ink-soft">
                {p}
              </p>
            ))}
            {section.items && (
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-ink-soft marker:text-brand">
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
