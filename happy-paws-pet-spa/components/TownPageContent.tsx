import Link from "next/link";
import { business, hours, PATHS, servicePages, servicePath, SITE_URL, townPages, type TownPage } from "@/lib/site-data";
import { CallButton, DirectionsButton } from "./CTAButton";
import { Breadcrumbs } from "./Breadcrumbs";
import { JsonLd, breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { WhyChooseUs } from "./WhyChooseUs";
import { ProcessSteps } from "./ProcessSteps";
import { FaqBlock } from "./FaqBlock";
import { Eyebrow } from "./Eyebrow";
import { StudioInfoCard } from "./StudioInfoCard";
import { PriceTable } from "./PriceTable";
import { BottomCta } from "./BottomCta";
import { PinIcon } from "./icons";
import { RecentWork } from "./RecentWork";
import { blogPostForTown, blogPostPath } from "@/lib/blog-data";
import { TrustBar } from "./TrustBar";

export function TownPageContent({ town }: { town: TownPage }) {
  const pageUrl = `${SITE_URL}${town.slug}`;
  const otherTowns = townPages.filter((t) => t.city !== town.city);
  const loc = `town_${town.city.toLowerCase().replace(/\s+/g, "_")}`;
  const post = blogPostForTown(town.city);

  const faqs = [
    ...town.faqs,
    {
      question: `Do you groom cats from ${town.city} too?`,
      answer: "Yes. We groom cats of every breed: baths from $60, haircuts and lion cuts from $110+, and a brush, sanitary trim and nails with no bath for $40.",
    },
    {
      question: "Do you come to my home?",
      answer: `No. Every groom happens at our one salon, ${business.addressFull}. ${hours.long}`,
    },
  ];

  return (
    <div>
      <Breadcrumbs
        items={[
          { name: "Home", href: PATHS.home },
          { name: "Service Area", href: PATHS.serviceArea },
          { name: town.city, href: town.slug },
        ]}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Service Area", url: `${SITE_URL}${PATHS.serviceArea}` },
          { name: town.city, url: pageUrl },
        ])}
      />
      <JsonLd
        data={serviceSchema({
          pageUrl,
          name: `Dog & Cat Grooming for ${town.city}, FL`,
          description: `Dog and cat grooming for ${town.city}, FL pet owners at Happy Paws Pet Spa in Lakeland, about ${town.minutes} minutes away.`,
          areaServed: [town.city],
        })}
      />
      <JsonLd data={faqSchema(faqs)} />

      <section className="bg-gradient-to-b from-cream-deep to-cream">
        <div className="mx-auto max-w-6xl px-4 py-12 grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <Eyebrow>{`About ${town.minutes} minutes from ${town.city}`}</Eyebrow>
            <h1 className="mt-2 flex items-start gap-2 font-display text-3xl font-bold text-ink sm:text-4xl">
              <PinIcon className="mt-2 h-7 w-7 shrink-0 text-brand" />
              Dog Grooming for {town.city}, FL
            </h1>
            <p className="mt-4 text-ink-soft leading-relaxed">{town.intro}</p>
            <p className="mt-4 text-ink-soft leading-relaxed">{town.angle}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <CallButton location={`${loc}_top`} />
              <DirectionsButton location={`${loc}_top`} />
            </div>
            <TrustBar className="mt-6" />
          </div>
          <StudioInfoCard location={`${loc}_hero`} />
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pt-12">
        <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">Getting to Our Salon From {town.city}</h2>
        <div className="mt-4 space-y-4 text-ink-soft leading-relaxed">
          <p>
            Google Maps puts our salon at {business.addressFull} about {town.miles} miles from {town.city}, roughly {town.minutes} minutes via{" "}
            {town.route}. Real times vary with traffic.
          </p>
          <p>{town.extra}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <Eyebrow>Prices</Eyebrow>
        <h2 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">Grooming Prices for {town.city} Pets</h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <PriceTable ids={["full-grooming"]} showNote={false} />
          <PriceTable ids={["bath", "cats"]} />
        </div>
        <p className="mt-4 text-sm text-ink-soft">
          See every price, including extras and walk-ins, on our{" "}
          <Link href={PATHS.pricing} className="font-semibold text-brand hover:underline">
            price list
          </Link>
          .
        </p>
        {post ? (
          <p className="mt-2 text-sm text-ink-soft">
            From our blog:{" "}
            <Link href={blogPostPath(post.slug)} className="font-semibold text-brand hover:underline">
              {post.title}
            </Link>
          </p>
        ) : null}
      </section>

      <section className="bg-white border-y border-border">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="font-display text-2xl font-bold text-ink text-center sm:text-3xl">Services for {town.city} Dogs and Cats</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {servicePages.map((s) => (
              <Link
                key={s.slug}
                href={servicePath(s.slug)}
                className="flex items-center justify-between rounded-xl border border-border bg-cream p-4 text-sm font-semibold text-brand hover:bg-cream-deep"
              >
                <span>{s.name}</span>
                <span className="whitespace-nowrap text-ink-soft">from {s.fromPrice}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <ProcessSteps title={`How It Works for ${town.city} Pet Owners`} />
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-12">
        <RecentWork offset={townPages.indexOf(town) + 1} title="Recent Grooms at Our Salon" />
      </section>

      <section className="bg-white border-y border-border">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <WhyChooseUs />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <FaqBlock items={faqs} title={`${town.city} Grooming FAQ`} />
      </section>

      <section className="bg-white border-y border-border">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <Eyebrow className="text-center block">Service Areas</Eyebrow>
          <h2 className="mt-1 font-display text-xl font-bold text-ink text-center">Other Towns We Serve</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              href={PATHS.home}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-4 text-center text-sm font-semibold text-brand hover:bg-cream-deep"
            >
              <PinIcon className="h-4 w-4 shrink-0" />
              Lakeland →
            </Link>
            {otherTowns.map((t) => (
              <Link
                key={t.slug}
                href={t.slug}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-4 text-center text-sm font-semibold text-brand hover:bg-cream-deep"
              >
                <PinIcon className="h-4 w-4 shrink-0" />
                {t.city} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      <BottomCta title={`Book a groom for your ${town.city} pet`} location={`${loc}_bottom`} />
    </div>
  );
}
