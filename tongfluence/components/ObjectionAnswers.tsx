import Link from "next/link";
import { preCallAnswers } from "@/lib/site-data";
import { videoPath } from "@/lib/videos";
import { Section, SectionHeading } from "./Section";

// What groomers say before a call, answered in plain text on the page. The
// answers are visible prose, not an accordion and not FAQ markup: they are
// here to be read, and quoted. Each one links to its video answer. Every
// money page shows the two that fit it best (see `slugs`), so no answer is
// repeated across the whole site.
export function ObjectionAnswers({ slugs, id }: { slugs: string[]; id: string }) {
  const items = slugs.map((s) => preCallAnswers.find((o) => o.slug === s)).filter((o) => o !== undefined);
  if (!items.length) return null;
  return (
    <Section width="narrow" className="py-12" labelledBy={id}>
      <SectionHeading eyebrow="What groomers say first" id={id} title="Two things we hear a lot," accent="answered plainly." />
      <div className="mt-7 space-y-8">
        {items.map((o) => (
          <div key={o.slug} className="border-l-2 border-tf-accent pl-5">
            <h3 className="font-tf-display text-lg font-bold text-tf-ink">&ldquo;{o.question}&rdquo;</h3>
            <div className="tf-prose mt-2">
              {o.answer.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
            <Link
              href={videoPath(o.slug)}
              className="mt-3 inline-block text-sm font-semibold text-tf-brown-dark underline underline-offset-4 hover:text-tf-brown-darker"
            >
              Watch the video answer
            </Link>
          </div>
        ))}
      </div>
    </Section>
  );
}
