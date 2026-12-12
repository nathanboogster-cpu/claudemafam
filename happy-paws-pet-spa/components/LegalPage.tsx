import { PageHero } from "./PageHero";

export type LegalSection = { h2: string; paragraphs?: React.ReactNode[]; items?: React.ReactNode[] };

// Shared layout for the Privacy Policy and Terms pages.
export function LegalPage({
  title,
  path,
  name,
  updated,
  updatedIso,
  intro,
  sections,
}: {
  title: string;
  path: string;
  name: string;
  updated: string;
  updatedIso: string;
  intro: React.ReactNode;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero crumbs={[{ name, path }]} title={title} location={name.toLowerCase().replace(/[^a-z]+/g, "_")} cta={false}>
        <p className="mt-5 text-ink-soft">
          Last updated <time dateTime={updatedIso}>{updated}</time>
        </p>
      </PageHero>
      <div className="mx-auto max-w-3xl space-y-10 px-4 py-14 text-lg text-ink-soft sm:px-6">
        <p>{intro}</p>
        {sections.map((s) => (
          <section key={s.h2}>
            <h2 className="text-2xl font-semibold text-ink">{s.h2}</h2>
            <div className="mt-4 space-y-4">
              {s.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
              {s.items && (
                <ul className="list-disc space-y-2 pl-6 marker:text-amber-deep">
                  {s.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
