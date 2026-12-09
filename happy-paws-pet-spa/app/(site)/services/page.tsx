import Link from "next/link";
import { faqs, haircutIncludes, PATHS, photos, servicePages, servicePath, SITE_URL, townPages } from "@/lib/site-data";
import { pageMetadata } from "@/lib/metadata";
import { CallButton, TextButton } from "@/components/CTAButton";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd, breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { ProcessSteps } from "@/components/ProcessSteps";
import { FaqBlock } from "@/components/FaqBlock";
import { Eyebrow } from "@/components/Eyebrow";
import { BottomCta } from "@/components/BottomCta";
import { CheckIcon } from "@/components/icons";
import { Photo } from "@/components/Photo";
import { RecentWork } from "@/components/RecentWork";

const pageUrl = `${SITE_URL}${PATHS.services}`;

export const metadata = pageMetadata({
  title: "Dog & Cat Grooming Services in Lakeland, FL | Happy Paws",
  description:
    "Every grooming service at Happy Paws Pet Spa in Lakeland, FL: full grooms, baths, cat grooming, doodles, breed cuts, dematting, nails and teeth. Call (863) 644-4223.",
  path: PATHS.services,
});

// Cost, haircut inclusions, cats, matting.
const serviceFaqs = [faqs[0], faqs[1], faqs[2], faqs[8]];

export default function ServicesPage() {
  return (
    <div>
      <Breadcrumbs items={[{ name: "Home", href: PATHS.home }, { name: "Services", href: PATHS.services }]} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Services", url: pageUrl },
        ])}
      />
      <JsonLd
        data={serviceSchema({
          pageUrl,
          name: "Pet Grooming",
          description: "Dog and cat grooming services at Happy Paws Pet Spa in Lakeland, FL.",
          offers: servicePages.map((s) => ({ label: s.name, price: s.fromPrice })),
        })}
      />
      <JsonLd data={faqSchema(serviceFaqs)} />

      <section className="mx-auto max-w-6xl px-4 py-10 grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <Eyebrow>Lakeland, FL · Dogs &amp; Cats</Eyebrow>
          <h1 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">Pet Grooming Services in Lakeland</h1>
          <p className="mt-4 max-w-2xl text-lg text-ink-soft">
            Not sure which groom your pet needs?
            <br />
            Here&rsquo;s everything we do, with starting prices.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <CallButton location="services_top" />
            <TextButton location="services_top" />
          </div>
        </div>
        {photos.groom ? <Photo photo={photos.groom} aspect="square" preload /> : null}
      </section>

      <section className="bg-white border-y border-border">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">Our Grooming Services</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {servicePages.map((svc) => (
              <Link
                key={svc.slug}
                href={servicePath(svc.slug)}
                className="flex flex-col rounded-2xl border border-border bg-cream p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <h3 className="font-display text-lg font-bold text-ink">{svc.name}</h3>
                <p className="mt-1 text-sm font-semibold text-brand">{`From ${svc.fromPrice}`}</p>
                <p className="mt-2 text-sm text-ink-soft">{svc.hook}</p>
                <span className="mt-2 text-sm font-semibold text-brand">Learn more →</span>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-sm text-ink-soft">
            Every price in one place:{" "}
            <Link href={PATHS.pricing} className="font-semibold text-brand hover:underline">
              see our price list
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl font-bold text-ink">Every Haircut Includes</h2>
          <ul className="mt-4 space-y-3">
            {haircutIncludes.map((item) => (
              <li key={item} className="flex items-start gap-2 text-ink-soft">
                <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-brand" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold text-ink">Booking</h2>
          <p className="mt-4 text-ink-soft">Call or text (863) 644-4223 to book, Tuesday to Saturday, 8 to 5.</p>
          <p className="mt-2 text-ink-soft">Nail trim only? Walk in: $20 for small dogs, $25 for large dogs.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <CallButton location="services_booking" />
            <TextButton location="services_booking" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-12">
        <RecentWork offset={1} />
      </section>

      <section className="bg-white border-y border-border">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <ProcessSteps title="What to Expect at Your Pet's Groom" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <WhyChooseUs />
      </section>

      <section className="bg-white border-y border-border">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <FaqBlock items={serviceFaqs} title="Grooming FAQ" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="font-display text-xl font-bold text-ink text-center">Grooming Near You</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {townPages.map((t) => (
            <Link
              key={t.slug}
              href={t.slug}
              className="rounded-xl border border-border bg-white p-4 text-sm font-semibold text-brand hover:bg-cream-deep"
            >
              Dog Grooming for {t.city} →
            </Link>
          ))}
        </div>
      </section>

      <BottomCta title="Ready to book your pet's groom?" location="services_bottom" />
    </div>
  );
}
