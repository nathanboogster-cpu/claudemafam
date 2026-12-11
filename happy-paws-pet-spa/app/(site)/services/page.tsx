import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/lib/schema";
import { PATHS, areaPath, business, canonicalUrl, extras, serviceAreas, servicePath, services } from "@/lib/site-data";
import { ClosingBand } from "@/components/ClosingBand";
import { GroomIncludes } from "@/components/GroomIncludes";
import { LinkButton } from "@/components/Cta";
import { PageHero } from "@/components/PageHero";
import { PlayClip } from "@/components/PlayClip";
import { PriceTable } from "@/components/PriceTable";
import { QuickAnswer } from "@/components/QuickAnswer";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCards } from "@/components/ServiceCards";

export const metadata = pageMetadata({
  title: "Dog & Cat Grooming Services in Lakeland, FL",
  description:
    "Grooming services at Happy Paws Pet Spa in Lakeland, FL: full dog grooms, baths, doodle and poodle cuts, puppy first grooms and cat grooming. (863) 644-4223.",
  path: PATHS.services,
});

const container = "mx-auto max-w-7xl px-4 sm:px-6";
const link = "font-semibold text-denim underline decoration-denim/40 underline-offset-4 hover:decoration-denim";

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `Grooming services at ${business.name}`,
          url: canonicalUrl(PATHS.services),
          itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: canonicalUrl(servicePath(s.slug)) })),
        }}
      />
      <PageHero
        crumbs={[{ name: "Services", path: PATHS.services }]}
        eyebrow="Services"
        title="Dog & Cat Grooming Services in Lakeland, FL"
        sub="Full grooms, baths, breed cuts, doodles, puppies and cats, all at one salon on South Florida Avenue."
        location="services"
        photo="groomer-scissoring-poodle-mix"
      />

      <section className={`${container} py-14 sm:py-16`}>
        <QuickAnswer
          question="What grooming does Happy Paws Pet Spa offer?"
          answer={`${business.name} in Lakeland, FL grooms dogs and cats. For dogs: full grooms from $70, face, feet and tail trims from $75, and baths from $35, with separate care for doodles, poodles and puppies. For cats: baths at $60 and haircuts, including lion cuts, from $110. Add-ons include nail trims, teeth brushing, de-shedding and a NAGAYU CO2 spa bath.`}
        />
      </section>

      <section className={`${container} pb-16 sm:pb-20`}>
        <SectionHeading eyebrow="Pick a service" title="Four ways we groom" intro="Each page lists what's included, what it costs and the questions owners ask most." />
        <div className="mt-10">
          <ServiceCards />
        </div>
      </section>

      <section className="bg-paper">
        <div className={`${container} grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <SectionHeading eyebrow="The full groom" title="Six things, one visit" intro="A full groom is the visit most dogs need. Every one includes:" />
            <div className="mt-8">
              <GroomIncludes />
            </div>
            <p className="mt-6 text-ink-soft">
              Short-haired dog that doesn&apos;t need a haircut? A <Link href={`${PATHS.pricing}#bath-only`} className={link}>bath only</Link> starts at $35.
              In between, a <Link href={`${PATHS.pricing}#face-feet-tail`} className={link}>face, feet and tail</Link> trim tidies a longer coat without a
              full haircut.
            </p>
          </div>
          <PlayClip clip="beach" tilt="right" className="mx-auto w-full max-w-xl" />
        </div>
      </section>

      <section className={`${container} py-16 sm:py-20`}>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Add-ons"
              title="Extras you can add to any visit"
              intro="Small jobs that are easier done while your pet is already on the table. Ask for any of them when you call or text."
            />
            <p className="mt-6 text-ink-soft">
              We also offer non-anesthetic dental cleaning for dogs and cats. Call first so we can talk through whether it suits your pet; anything
              medical is a question for your vet.
            </p>
            <div className="mt-7">
              <LinkButton href={PATHS.pricing} label="See the full price list" variant="denim" />
            </div>
          </div>
          <PriceTable caption="Add-ons and extras" rows={extras} firstCol="Extra" />
        </div>
      </section>

      <section className="bg-paper">
        <div className={`${container} py-14`}>
          <h2 className="text-2xl font-semibold text-ink">Coming from outside Lakeland?</h2>
          <p className="mt-3 max-w-3xl text-ink-soft">
            We&apos;re a salon, so every service happens at {business.addressSpoken}. Owners drive in from{" "}
            {serviceAreas.map((a, i) => (
              <span key={a.slug}>
                {i > 0 && (i === serviceAreas.length - 1 ? " and " : ", ")}
                <Link href={areaPath(a.slug)} className={link}>{a.city}</Link>
              </span>
            ))}
            . See <Link href={PATHS.serviceAreas} className={link}>all service areas</Link>.
          </p>
        </div>
      </section>

      <ClosingBand title="Not sure which service your pet needs?" text="Call or text and tell us the breed, the size and the state of the coat. We'll tell you what we'd do and what it starts at." location="services_closing" />
    </>
  );
}
