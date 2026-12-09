import Link from "next/link";
import { faqs, PATHS, priceGroups, SITE_URL } from "@/lib/site-data";
import { pageMetadata } from "@/lib/metadata";
import { CallButton, TextButton } from "@/components/CTAButton";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd, breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { Eyebrow } from "@/components/Eyebrow";
import { PriceTable } from "@/components/PriceTable";
import { FaqBlock } from "@/components/FaqBlock";
import { BottomCta } from "@/components/BottomCta";

const pageUrl = `${SITE_URL}${PATHS.pricing}`;

export const metadata = pageMetadata({
  title: "Dog & Cat Grooming Prices in Lakeland, FL | Happy Paws",
  description:
    "Our grooming price list: full grooms from $70, baths from $35, doodles from $130, cat baths $60, cat haircuts $110+, nails $5 or $20 walk-in. Lakeland, FL.",
  path: PATHS.pricing,
});

const priceFaqs = [faqs[0], faqs[8], faqs[3]];

export default function PricingPage() {
  return (
    <div>
      <Breadcrumbs items={[{ name: "Home", href: PATHS.home }, { name: "Prices", href: PATHS.pricing }]} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Prices", url: pageUrl },
        ])}
      />
      <JsonLd
        data={serviceSchema({
          pageUrl,
          name: "Pet Grooming",
          description: "Dog and cat grooming prices at Happy Paws Pet Spa in Lakeland, FL.",
          offers: priceGroups.flatMap((g) => g.rows.map((r) => ({ label: `${g.title}: ${r.label}`, price: r.price }))),
        })}
      />
      <JsonLd data={faqSchema(priceFaqs)} />

      <section className="mx-auto max-w-4xl px-4 py-10">
        <Eyebrow>Lakeland, FL · Price List</Eyebrow>
        <h1 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">Grooming Prices</h1>
        <p className="mt-4 text-lg text-ink-soft">
          Want to know roughly what it costs before you call?
          <br />
          Here&rsquo;s our full price list, by service and size.
        </p>
        <nav aria-label="Price sections" className="mt-6 flex flex-wrap gap-2">
          {priceGroups.map((g) => (
            <Link
              key={g.id}
              href={`#${g.id}`}
              className="inline-flex min-h-[44px] items-center rounded-full border border-border bg-white px-4 text-sm font-semibold text-brand hover:bg-cream-deep"
            >
              {g.title}
            </Link>
          ))}
        </nav>
        <div className="mt-8">
          <PriceTable headingLevel="h2" />
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <CallButton location="pricing" />
          <TextButton location="pricing" />
        </div>
        <p className="mt-4 text-sm text-ink-soft">
          See what each service involves on our{" "}
          <Link href={PATHS.services} className="font-semibold text-brand hover:underline">
            services page
          </Link>
          .
        </p>
      </section>

      <section className="bg-white border-y border-border">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <FaqBlock items={priceFaqs} title="Price Questions" />
        </div>
      </section>

      <BottomCta title="Get an exact quote for your pet" location="pricing_bottom" />
    </div>
  );
}
