import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd, pricingSchema } from "@/lib/schema";
import { PATHS, business, catPrices, dogPriceGroups, extras, generalFaqs, homeFaqs, priceNote, servicePath } from "@/lib/site-data";
import { ClosingBand } from "@/components/ClosingBand";
import { TextLink } from "@/components/Cta";
import { FaqBlock } from "@/components/FaqBlock";
import { MatScale } from "@/components/MatScale";
import { PageHero } from "@/components/PageHero";
import { PlayClip } from "@/components/PlayClip";
import { PriceBars } from "@/components/PriceBars";
import { PriceFinder } from "@/components/PriceFinder";
import { PriceTable } from "@/components/PriceTable";
import { QuickAnswer } from "@/components/QuickAnswer";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata = pageMetadata({
  title: "Dog & Cat Grooming Prices in Lakeland, FL",
  description:
    "Grooming prices at Happy Paws Pet Spa in Lakeland, FL: full dog grooms from $80, baths from $35, doodles from $130, cat baths $60. Call (863) 644-4223.",
  path: PATHS.pricing,
});

const container = "mx-auto max-w-7xl px-4 sm:px-6";
const link = "font-semibold text-denim underline decoration-denim/40 underline-offset-4 hover:decoration-denim";

const pricingFaqs = [
  homeFaqs[0],
  generalFaqs[3],
  {
    question: "How much is a bath without a haircut?",
    answer: "A bath only for short-haired dogs is $35 for small dogs, $45 for medium dogs, $55–60 for large dogs, $80–90 and up for extra large dogs and $90 and up for giant breeds.",
  },
  {
    question: "How much does cat grooming cost?",
    answer: "A cat bath is $60 and a cat haircut, including a lion cut, starts at $110. A brush, sanitary trim and nails without a bath is $40, and nail caps are $25.",
  },
  homeFaqs[2],
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={pricingSchema()} />
      <PageHero
        crumbs={[{ name: "Pricing", path: PATHS.pricing }]}
        eyebrow="Pricing"
        title="Dog & Cat Grooming Prices in Lakeland, FL"
        sub="Starting prices for every size, on one page. We confirm the exact price when we see your pet."
        location="pricing"
      />

      <section className={`${container} py-12 sm:py-14`}>
        <QuickAnswer
          question="How much does grooming cost at Happy Paws Pet Spa?"
          answer="A full dog groom starts at $80 for small dogs, $80–90 for medium dogs, $100 for large dogs, $120 for extra large dogs and $130 for doodles. A bath without a haircut starts at $35. Cat baths are $60 and cat haircuts start at $110. Prices depend on breed, behavior and coat condition."
        />
      </section>

      <section className={`${container} pb-16 sm:pb-20`}>
        <SectionHeading eyebrow="Price finder" title="Find your starting price" intro="Pick your pet, the service and the size. The number is the listed starting price, not a quote." />
        <div className="mt-10">
          <PriceFinder />
        </div>
      </section>

      {dogPriceGroups.map((group, i) => (
        <section key={group.id} className={i % 2 === 0 ? "bg-paper" : ""}>
          <div className={`${container} py-16 sm:py-20`}>
            <SectionHeading eyebrow={group.who} title={`${group.name} prices`} intro={group.includes} />
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <PriceTable id={group.id} caption={`${group.name}: price by size`} rows={group.rows} />
              <PriceBars title={`${group.name}, starting price by size`} rows={group.rows} />
            </div>
            {group.id === "full-groom" && (
              <p className="mt-6 text-ink-soft">
                More about what&apos;s in a full groom on the <Link href={servicePath("dog-grooming")} className={link}>dog grooming</Link> page, and about
                curly coats on the <Link href={servicePath("doodle-poodle-grooming")} className={link}>doodle and poodle grooming</Link> page. First
                visit for a young dog? See <Link href={servicePath("puppy-grooming")} className={link}>puppy grooming</Link>.
              </p>
            )}
          </div>
        </section>
      ))}

      <section className="bg-paper">
        <div className={`${container} grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <SectionHeading
              eyebrow="Cats"
              title="Cat grooming prices"
              intro="Baths, haircuts and lion cuts for long and short-haired cats. Matting and temperament are considered in the price of a haircut."
            />
            <div className="mt-8">
              <PriceTable id="cats" caption="Cat grooming" rows={catPrices} firstCol="Service" />
            </div>
            <p className="mt-6 text-ink-soft">
              What a lion cut is and when it helps: <Link href={servicePath("cat-grooming")} className={link}>cat grooming in Lakeland</Link>.
            </p>
          </div>
          <PlayClip clip="doodle" tilt="right" className="mx-auto w-full max-w-xl" />
        </div>
      </section>

      <section className={`${container} py-16 sm:py-20`}>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="Extras" title="Add-ons and other services" intro="Add any of these to a groom or a bath. Walk-in nail trims don't need a groom." />
            <div className="mt-8">
              <PriceTable id="extras" caption="Add-ons and other services" rows={extras} firstCol="Extra" />
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Matted coats" title="What matting adds to the price" intro="Matting is the most common reason a price ends up above the starting figure. Here is how we handle it." />
            <div className="mt-8">
              <MatScale />
            </div>
          </div>
        </div>
        <p className="reveal mt-10 rounded-3xl border-2 border-dashed border-denim/30 bg-sky p-6 text-lg text-ink">
          <strong>How to read these prices.</strong> {priceNote} Call{" "}
          <a href={business.phoneHref} data-track="hp_call_click" data-loc="pricing_note" className={link}>
            {business.phoneDisplay}
          </a>{" "}
          or text{" "}
          <TextLink location="pricing_note" className={link}>{business.textDisplay}</TextLink>{" "}
          with the breed and size and we&apos;ll tell you where your pet is likely to land.
        </p>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading center eyebrow="Price questions" title="Questions about grooming prices" />
          <div className="mt-10">
            <FaqBlock faqs={pricingFaqs} />
          </div>
        </div>
      </section>

      <ClosingBand title="Want a price for your pet?" text="Call or text with the breed, the size and the state of the coat. We'll give you a starting price and confirm it when we see them." location="pricing_closing" />
    </>
  );
}
