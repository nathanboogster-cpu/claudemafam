import Link from "next/link";
import { faqs, PATHS, SITE_URL } from "@/lib/site-data";
import { pageMetadata } from "@/lib/metadata";
import { CallButton } from "@/components/CTAButton";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { Eyebrow } from "@/components/Eyebrow";

export const metadata = pageMetadata({
  title: "Dog & Cat Grooming FAQ | Happy Paws Pet Spa, Lakeland FL",
  description:
    "Answers about grooming at Happy Paws Pet Spa in Lakeland, FL: prices, what a haircut includes, cats, walk-ins, hours, matting and senior dogs.",
  path: PATHS.faq,
});

const related = [
  { label: "Services", href: PATHS.services },
  { label: "Prices", href: PATHS.pricing },
  { label: "Service Area", href: PATHS.serviceArea },
  { label: "Contact", href: PATHS.contact },
];

export default function FaqPage() {
  return (
    <div>
      <Breadcrumbs items={[{ name: "Home", href: PATHS.home }, { name: "FAQ", href: PATHS.faq }]} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "FAQ", url: `${SITE_URL}${PATHS.faq}` },
        ])}
      />
      <JsonLd data={faqSchema(faqs)} />

      <section className="mx-auto max-w-3xl px-4 py-10">
        <div className="text-center">
          <Eyebrow>FAQ</Eyebrow>
          <h1 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">Grooming FAQ</h1>
          <p className="mt-3 text-lg text-ink-soft">
            Not sure what to ask before your first visit?
            <br />
            Start here.
          </p>
          <div className="mt-5 flex justify-center">
            <CallButton location="faq_top" />
          </div>
        </div>

        <dl className="mt-10 space-y-4">
          {faqs.map((item) => (
            <div key={item.question} className="rounded-2xl border border-border bg-white p-6 shadow-sm">
              <dt className="font-display text-lg font-bold text-ink">{item.question}</dt>
              <dd className="mt-2 text-ink-soft leading-relaxed [overflow-wrap:anywhere]">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 text-center">
        <h2 className="font-display text-2xl font-bold text-ink">Still have a question?</h2>
        <div className="mt-5 flex justify-center">
          <CallButton location="faq_bottom" />
        </div>
        <ul className="mt-8 flex flex-wrap justify-center gap-x-6 text-sm">
          {related.map((r) => (
            <li key={r.href}>
              <Link href={r.href} className="inline-flex min-h-[44px] items-center font-semibold text-brand hover:underline">
                {r.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
