import Link from "next/link";
import { business, faqs, haircutIncludes, hours, PATHS, photos, servicePages, servicePath, SITE_URL } from "@/lib/site-data";
import { pageMetadata } from "@/lib/metadata";
import { CallButton, TextButton } from "@/components/CTAButton";
import { TrustBar } from "@/components/TrustBar";
import { ServiceCard } from "@/components/ServiceCard";
import { DogIcon, HeartIcon, CheckIcon } from "@/components/icons";
import { JsonLd, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { ServiceAreaSection } from "@/components/ServiceAreaSection";
import { FaqBlock } from "@/components/FaqBlock";
import { Eyebrow } from "@/components/Eyebrow";
import { StatBand } from "@/components/StatBand";
import { ProcessSteps } from "@/components/ProcessSteps";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { BottomCta } from "@/components/BottomCta";
import { Photo } from "@/components/Photo";
import { RecentWork } from "@/components/RecentWork";

export const metadata = pageMetadata({
  title: "Dog & Cat Grooming in Lakeland, FL | Happy Paws Pet Spa",
  description:
    "Dog and cat grooming in Lakeland, FL. Full grooms from $70, baths from $35, cat haircuts, doodles and senior dogs. 4.6★ on Google. Call (863) 644-4223.",
  path: PATHS.home,
});

// Cost, what a haircut includes, cats, walk-ins, hours.
const homeFaqs = [faqs[0], faqs[1], faqs[2], faqs[3], faqs[4]];

const featured = ["full-dog-grooming", "cat-grooming", "doodle-poodle-grooming", "senior-dog-grooming", "dog-bath", "nail-trims"] as const;

export default function HomePage() {
  const cards = featured.map((slug) => servicePages.find((s) => s.slug === slug)!);
  return (
    <div>
      <JsonLd data={breadcrumbSchema([{ name: "Home", url: `${SITE_URL}/` }])} />
      <JsonLd data={faqSchema(homeFaqs)} />
      <section className="bg-gradient-to-b from-cream-deep to-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 md:grid-cols-2 md:items-center md:py-20">
          <div>
            <Eyebrow>Dog &amp; Cat Grooming Salon</Eyebrow>
            <h1 className="mt-2 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl md:text-5xl">
              Dog Grooming in Lakeland, FL
            </h1>
            <p className="mt-4 text-lg text-ink-soft">
              Looking for a groomer in Lakeland who does dogs <em>and</em> cats?
              <br />
              Full grooms, baths, breed cuts, doodles, cat haircuts and senior dogs, with prices up front.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <CallButton location="hero" />
              <TextButton location="hero" />
            </div>
            <p className="mt-3 text-sm text-ink-soft">
              {hours.long} {business.addressFull}.
            </p>
            <TrustBar className="mt-6" />
          </div>
          <div className="space-y-4">
            {photos.hero ? <Photo photo={photos.hero} aspect="square" preload /> : null}
            <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
              <Eyebrow>Starting Prices</Eyebrow>
              <ul className="mt-2 divide-y divide-border">
                {[
                  ["Full groom, small breeds", "$70+"],
                  ["Bath & brush, short hair", "From $35"],
                  ["Doodles & poodles", "$130+"],
                  ["Cat bath / cat haircut", "$60 / $110+"],
                ].map(([label, price]) => (
                  <li key={label} className="flex items-baseline justify-between gap-4 py-2">
                    <span className="font-semibold text-ink">{label}</span>
                    <span className="font-display text-lg font-bold whitespace-nowrap text-brand">{price}</span>
                  </li>
                ))}
              </ul>
              <Link href={PATHS.pricing} className="mt-2 inline-flex min-h-[44px] items-center text-sm font-semibold text-brand hover:underline">
                See the full price list →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <StatBand />

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="text-center">
          <Eyebrow>Services</Eyebrow>
          <h2 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">Grooming for Every Dog and Cat</h2>
        </div>
        <p className="mx-auto mt-3 max-w-2xl text-center text-ink-soft">
          From a quick bath to a full breed cut, for small dogs, giant breeds and cats.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((s) => (
            <ServiceCard
              key={s.slug}
              title={s.name}
              description={s.intro.split(". ")[0] + "."}
              price={`From ${s.fromPrice}`}
              href={servicePath(s.slug)}
              icon={s.slug === "cat-grooming" || s.slug === "senior-dog-grooming" ? <HeartIcon /> : <DogIcon />}
            />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href={PATHS.services} className="inline-flex min-h-[44px] items-center font-semibold text-brand hover:underline">
            See all {servicePages.length} services →
          </Link>
        </div>
      </section>

      <section className="bg-white border-y border-border">
        <div className="mx-auto max-w-6xl px-4 py-14 grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <Eyebrow>Every Haircut Includes</Eyebrow>
            <h2 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">One Price, the Whole Groom</h2>
            <p className="mt-4 text-ink-soft leading-relaxed">
              No surprise add-ons for the basics. Every dog and cat haircut at Happy Paws includes:
            </p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {haircutIncludes.map((item) => (
                <li key={item} className="flex items-start gap-2 text-ink-soft">
                  <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-brand" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink-soft">Small mats are often free. Larger mats are priced by the time they take.</p>
          </div>
          {photos.groom ? <Photo photo={photos.groom} aspect="square" /> : null}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <RecentWork />
      </section>

      <section className="bg-white border-y border-border">
        <div className="mx-auto max-w-6xl px-4 py-14 grid gap-10 md:grid-cols-2 md:items-center">
          {photos.senior ? <Photo photo={photos.senior} aspect="square" /> : null}
          <div>
            <Eyebrow>Senior &amp; Difficult Dogs</Eyebrow>
            <h2 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">The Dogs Other Salons Turn Away</h2>
            <p className="mt-4 text-ink-soft leading-relaxed">
              We groom very old dogs, and we see dogs that other groomers have turned away. If we can handle your dog safely, we&rsquo;ll
              groom them. If we can&rsquo;t, we&rsquo;ll tell you honestly.
            </p>
            <Link
              href={servicePath("senior-dog-grooming")}
              className="mt-6 inline-flex min-h-[44px] items-center font-semibold text-brand hover:underline"
            >
              Senior &amp; special-needs grooming →
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <ProcessSteps />
      </section>

      <section className="bg-white border-y border-border">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <WhyChooseUs />
          <div className="mt-8 text-center">
            <a
              href={business.reviewsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center font-semibold text-brand hover:underline"
            >
              Read our {business.googleReviewCount} Google reviews →
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <ServiceAreaSection />
      </section>

      <section className="bg-white border-y border-border">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <FaqBlock items={homeFaqs} title="Common Questions" />
          <div className="mt-8 text-center">
            <Link href={PATHS.faq} className="inline-flex min-h-[44px] items-center font-semibold text-brand hover:underline">
              More questions →
            </Link>
          </div>
        </div>
      </section>

      <BottomCta title="Ready to book a groom in Lakeland?" location="home_bottom" />
    </div>
  );
}
