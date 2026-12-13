import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd, profilePageSchema } from "@/lib/schema";
import { PATHS, business, fullGroomIncludes, googleRating, servicePath } from "@/lib/site-data";
import { ClosingBand } from "@/components/ClosingBand";
import { DirectionsButton, LinkButton } from "@/components/Cta";
import { RatingPanel } from "@/components/GoogleRating";
import { HoursWeek } from "@/components/HoursWeek";
import { CheckIcon } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { Pic } from "@/components/Pic";
import { QuickAnswer } from "@/components/QuickAnswer";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata = pageMetadata({
  title: "About Happy Paws Pet Spa in Lakeland, FL",
  exactTitle: true,
  description:
    "Happy Paws Pet Spa is a dog and cat grooming salon on South Florida Ave in Lakeland, FL, owned by Laura Schulhofer. 4.6 stars from 311 Google reviews.",
  path: PATHS.about,
});

const container = "mx-auto max-w-7xl px-4 sm:px-6";
const link = "font-semibold text-denim underline decoration-denim/40 underline-offset-4 hover:decoration-denim";

const approach = [
  { title: "We tell you before we start", text: "If the coat is matted or the price will be above the starting figure, you hear it at drop-off, not at pick-up." },
  { title: "Comfort comes first", text: "A badly matted coat gets shaved short instead of pulled at for hours. It grows back clean." },
  { title: "Your cut, your call", text: "A classic breed cut, or short and easy for the Florida heat. Bring a photo if you have one." },
  { title: "Book by call or text", text: "You book by calling or texting the salon directly. No app to download and no account to set up." },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={profilePageSchema("AboutPage", PATHS.about, `About ${business.name}`)} />
      <PageHero
        crumbs={[{ name: "About", path: PATHS.about }]}
        eyebrow="About us"
        title="About Happy Paws Pet Spa"
        sub="A dog and cat grooming salon on South Florida Avenue in south Lakeland, owned by Laura Schulhofer."
        location="about"
        photo="groomer-golden-retriever"
        photoAspect="wide"
      />

      <section className={`${container} py-12 sm:py-14`}>
        <QuickAnswer
          question="Who is Happy Paws Pet Spa?"
          answer={`${business.name} is a locally owned grooming salon at ${business.addressSpoken}, Lakeland, FL ${business.addressZip}. Owner ${business.owner} and her groomers bathe and groom dogs of every size, doodles, puppies and cats. The salon is open ${business.hoursLong}, holds a ${googleRating.rating}-star rating from ${googleRating.count} Google reviews, and books by call at ${business.phoneDisplay} or by text at ${business.textDisplay}.`}
        />
      </section>

      <section className={`${container} grid items-center gap-10 pb-16 sm:pb-20 lg:grid-cols-2 lg:gap-16`}>
        <div>
          <SectionHeading eyebrow="What we do" title="Grooming, and nothing else" />
          <div className="mt-6 space-y-4 text-lg text-ink-soft">
            <p>
              We&apos;re a salon, not a mobile van and not a boarding kennel. You drop your pet off on South Florida Avenue, we groom them, and we
              call or text when they&apos;re ready.
            </p>
            <p>
              The visit most dogs need is a full groom, which covers {fullGroomIncludes.slice(0, -1).join(", ").toLowerCase()} and{" "}
              {fullGroomIncludes.at(-1)!.toLowerCase()} in one visit. We also do baths for short-haired dogs,{" "}
              <Link href={servicePath("doodle-poodle-grooming")} className={link}>doodle and poodle coats</Link>,{" "}
              <Link href={servicePath("puppy-grooming")} className={link}>first grooms for puppies</Link> and{" "}
              <Link href={servicePath("cat-grooming")} className={link}>cat grooming</Link>, including lion cuts.
            </p>
            <p>
              The photos on this site are real pets groomed here. There are more in the <Link href={PATHS.gallery} className={link}>gallery</Link>.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Pic slug="groomer-scissoring-poodle-mix" aspect="tall" sizes="(max-width: 1024px) 45vw, 22vw" />
          <Pic slug="groomer-finishing-small-white-dog" aspect="tall" sizes="(max-width: 1024px) 45vw, 22vw" className="mt-8" />
        </div>
      </section>

      <section className="bg-paper">
        <div className={`${container} py-16 sm:py-20`}>
          <SectionHeading center eyebrow="How we work" title="What you can expect from us" />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {approach.map((a) => (
              <li key={a.title} className="reveal flex gap-4 rounded-3xl border border-line bg-cream p-6">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber text-ink">
                  <CheckIcon className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-sans text-lg font-bold text-ink">{a.title}</h3>
                  <p className="mt-1 text-ink-soft">{a.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${container} grid gap-10 py-16 sm:py-20 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-16`}>
        <RatingPanel />
        <div>
          <SectionHeading eyebrow="Find us" title="Hours and location" />
          <address className="mt-6 text-lg not-italic text-ink-soft">
            <strong className="text-ink">{business.name}</strong>
            <br />
            {business.addressLine1}, {business.addressCity}, {business.addressState} {business.addressZip}
          </address>
          <div className="mt-6">
            <HoursWeek />
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <DirectionsButton location="about_find_us" variant="denim" />
            <LinkButton href={PATHS.contact} label="Contact and map" />
            <LinkButton href={PATHS.reviews} label="Our reviews" />
          </div>
        </div>
      </section>

      <ClosingBand title="Come meet us on South Florida Avenue" location="about_closing" />
    </>
  );
}
