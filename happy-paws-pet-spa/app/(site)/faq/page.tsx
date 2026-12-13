import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd, faqSchema } from "@/lib/schema";
import { PATHS, business, faqGroups } from "@/lib/site-data";
import { ClosingBand } from "@/components/ClosingBand";
import { FaqBlock } from "@/components/FaqBlock";
import { PageHero } from "@/components/PageHero";

export const metadata = pageMetadata({
  title: "Dog & Cat Grooming FAQ | Lakeland, FL",
  description:
    "Answers about grooming at Happy Paws Pet Spa in Lakeland, FL: prices, matting, how often to groom, cat lion cuts, puppies, hours and how to book.",
  path: PATHS.faq,
});

const link = "font-semibold text-denim underline decoration-denim/40 underline-offset-4 hover:decoration-denim";
const anchor = (title: string) => title.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "");

export default function FaqPage() {
  // One FAQPage for the whole page. A question that sits in two groups is
  // listed once in the schema.
  const seen = new Set<string>();
  const all = faqGroups.flatMap((g) => g.faqs).filter((f) => (seen.has(f.question) ? false : (seen.add(f.question), true)));
  const shown = new Set<string>();
  const groups = faqGroups.map((g) => ({ ...g, faqs: g.faqs.filter((f) => (shown.has(f.question) ? false : (shown.add(f.question), true))) }));

  return (
    <>
      <JsonLd data={faqSchema(all)} />
      <PageHero
        crumbs={[{ name: "FAQ", path: PATHS.faq }]}
        eyebrow="Questions and answers"
        title="Dog & Cat Grooming Questions, Answered"
        sub="Prices, matting, cats, puppies and booking. If your question isn't here, call or text and ask."
        location="faq"
      >
        <ul className="mt-7 flex flex-wrap gap-2">
          {groups.map((g) => (
            <li key={g.title}>
              <a href={`#${anchor(g.title)}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-paper px-4 text-sm font-semibold text-denim hover:border-denim">
                {g.title}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <div className="mx-auto max-w-4xl space-y-14 px-4 py-14 sm:px-6">
        {groups.map((g) => (
          <section key={g.title} id={anchor(g.title)}>
            <h2 className="text-3xl font-semibold text-ink">{g.title}</h2>
            <div className="bone-rule mt-4" aria-hidden />
            <div className="mt-8">
              <FaqBlock faqs={g.faqs} schema={false} />
            </div>
          </section>
        ))}
        <p className="rounded-3xl bg-sky p-6 text-lg text-ink">
          Looking for a number rather than an answer? Every price is on the <Link href={PATHS.pricing} className={link}>pricing page</Link>, and what
          each visit includes is on the <Link href={PATHS.services} className={link}>services page</Link>. Our address and hours are on the{" "}
          <Link href={PATHS.contact} className={link}>contact page</Link>.
        </p>
      </div>

      <ClosingBand title="Still have a question?" text={`Call ${business.phoneDisplay} or text ${business.textDisplay}. We answer ${business.hoursLong}.`} location="faq_closing" />
    </>
  );
}
