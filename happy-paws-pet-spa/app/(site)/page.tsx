import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { PATHS, areaPath, business, dogPriceGroups, googleRating, homeFaqs, serviceAreas, servicePath } from "@/lib/site-data";
import { blogPosts } from "@/lib/blog-data";
import { AreaMap } from "@/components/AreaMap";
import { ClosingBand } from "@/components/ClosingBand";
import { ContactForm } from "@/components/ContactForm";
import { CtaPair, DirectionsButton, LinkButton, PhoneLink } from "@/components/Cta";
import { FaqBlock } from "@/components/FaqBlock";
import { GoogleBadge, RatingPanel, ReviewTopics } from "@/components/GoogleRating";
import { HoursWeek } from "@/components/HoursWeek";
import { ArrowIcon, CheckIcon, ClockIcon, PawIcon, PinIcon } from "@/components/icons";
import { PhotoMarquee } from "@/components/PhotoMarquee";
import { Pic } from "@/components/Pic";
import { PlayClip } from "@/components/PlayClip";
import { PriceBars } from "@/components/PriceBars";
import { ProcessSteps } from "@/components/ProcessSteps";
import { QuickAnswer } from "@/components/QuickAnswer";
import { RelatedArticles } from "@/components/RelatedArticles";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCards } from "@/components/ServiceCards";

export const metadata = pageMetadata({
  title: "Dog & Cat Grooming in Lakeland, FL | Happy Paws Pet Spa",
  exactTitle: true,
  description:
    "Dog and cat grooming salon on South Florida Ave in Lakeland, FL. Full grooms from $80, cat lion cuts, doodles and puppies. Call (863) 644-4223.",
  path: PATHS.home,
});

const container = "mx-auto max-w-7xl px-4 sm:px-6";
const link = "font-semibold text-denim underline decoration-denim/40 underline-offset-4 hover:decoration-denim";

const reasons = [
  { title: "Everything in one visit", text: "Bath, haircut, nails, ears, glands and paw pads are all part of a full groom. No separate trips." },
  { title: "Dogs and cats", text: "Small dogs, big dogs, doodles, poodles, puppies, and cats, including lion cuts and nail caps." },
  { title: "Prices you can see first", text: "Starting prices for every size are on this site. We confirm the exact price when we see your pet." },
  { title: "Easy to book", text: "Call the salon or send us a text. Tell us the breed, the size and what they need." },
];

export default function HomePage() {
  // A flex column only so the message form can sit early in the HTML and
  // still show above the closing band. w-full keeps every section exactly as
  // wide as it was as a block.
  return (
    <div className="flex flex-col [&>*]:w-full">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-sky to-cream">
        <PawIcon className="pointer-events-none absolute -left-10 top-24 h-56 w-56 -rotate-12 text-denim/[0.06]" />
        <PawIcon className="pointer-events-none absolute right-[42%] top-6 hidden h-24 w-24 rotate-12 text-denim/[0.07] lg:block" />
        <div className={`${container} relative grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-20`}>
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-paper px-4 py-1.5 text-sm font-bold text-denim shadow-sm">
              <PinIcon className="h-4 w-4" /> South Florida Ave, {business.neighborhood}
            </p>
            <h1 className="mt-5 text-4xl font-bold leading-[1.08] text-ink sm:text-5xl lg:text-6xl">
              Dog &amp; Cat Grooming in <span className="text-denim">Lakeland, FL</span>
            </h1>
            <p className="font-display mt-4 text-2xl font-semibold text-denim-deep sm:text-3xl">A clean, happy pet. Without the hassle.</p>
            <p className="mt-4 max-w-xl text-lg text-ink-soft">
              Full grooms, baths, breed cuts and cat grooming at our salon on South Florida Avenue. Call or text, drop off, and pick up a pet that
              looks and feels good.
            </p>
            <CtaPair location="home_hero" className="mt-7" />
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <GoogleBadge />
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-ink-soft">
                <ClockIcon className="h-4 w-4 text-denim" /> {business.hoursShort}
              </p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="grid grid-cols-5 gap-3 sm:gap-4">
              <div className="col-span-3">
                <Pic slug="westie-smiling-bandana" aspect="tall" eager sizes="(max-width: 1024px) 60vw, 30vw" className="shadow-xl shadow-navy/15" />
              </div>
              <div className="col-span-2 flex flex-col gap-3 pt-8 sm:gap-4">
                <Pic slug="yorkie-cut-pink-bow" aspect="square" sizes="(max-width: 1024px) 40vw, 20vw" className="shadow-lg shadow-navy/10" />
                <Pic slug="white-persian-cat-groomed" aspect="square" sizes="(max-width: 1024px) 40vw, 20vw" className="shadow-lg shadow-navy/10" />
              </div>
            </div>
            <div className="animate-float absolute -bottom-4 left-3 rounded-2xl bg-paper px-4 py-3 shadow-xl shadow-navy/15 [--tilt:-3deg] sm:left-6">
              <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">Full groom from</p>
              <p className="font-display text-3xl font-bold text-denim">$80</p>
            </div>
          </div>
        </div>
      </section>

      {/* Message form, shown near the bottom of the page (order-1) but placed
          early in the HTML. GoHighLevel's A2P opt-in check reads only about
          the first 100,000 characters of the homepage, and in page order the
          form started at ~132,000. Keep it here, straight after the hero. */}
      <section id="message" className="order-1 bg-paper">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading
            center
            eyebrow="Send a message"
            title="Send Us a Message"
            intro="Not urgent? Write to us and we'll reply during salon hours. For a same-week appointment, calling or texting is quicker."
          />
          <div className="mt-10">
            <ContactForm showConsentHeading />
          </div>
        </div>
      </section>

      <PhotoMarquee
        slugs={[
          "white-doodle-teddy-bear-cut",
          "apricot-doodle-round-face",
          "long-haired-cat-after-groom",
          "pomeranian-teddy-bear-trim",
          "shih-tzu-daisy-bandana",
          "poodle-topknot-long-ears",
          "tuxedo-cat-dragon-cut",
          "parti-yorkie-bow-tie",
          "tricolor-doodle-puppy-groom",
          "shih-tzu-puppy-topknot-bow",
        ]}
      />

      {/* Answer first */}
      <section className={`${container} py-14 sm:py-16`}>
        <QuickAnswer
          question="Where can I get my dog or cat groomed in Lakeland, FL?"
          answer={`${business.name} is a grooming salon at ${business.addressSpoken}, on South Florida Avenue in south Lakeland. We groom dogs of every size, doodles, puppies and cats. A full dog groom starts at $80, and we're open ${business.hoursLong}. To book, call ${business.phoneDisplay} or text ${business.textDisplay}.`}
        />
      </section>

      {/* Services */}
      <section className={`${container} pb-16 sm:pb-20`}>
        <SectionHeading
          eyebrow="What we do"
          title="Grooming for dogs and cats"
          intro={
            <>
              Four kinds of visit cover almost every pet we see. Each has its own page with what&apos;s included and what it costs, and the{" "}
              <Link href={PATHS.pricing} className={link}>full price list</Link> has every size and add-on.
            </>
          }
        />
        <div className="mt-10">
          <ServiceCards />
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <LinkButton href={PATHS.services} label="All grooming services" variant="denim" />
          <LinkButton href={PATHS.pricing} label="See every price" />
        </div>
      </section>

      {/* Happy dogs: the clip from the previous site */}
      <section className="bg-paper">
        <div className={`${container} grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16`}>
          <PlayClip clip="fetch" tilt="left" className="mx-auto w-full max-w-xl" />
          <div>
            <SectionHeading eyebrow="Why owners pick us" title="Clean coat, happy dog" intro="A good groom is one your pet feels better after. That's the whole job, and it's why we keep it simple." />
            <ul className="mt-8 space-y-5">
              {reasons.map((r) => (
                <li key={r.title} className="reveal flex gap-4">
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber text-ink">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-sans text-lg font-bold text-ink">{r.title}</h3>
                    <p className="mt-1 text-ink-soft">{r.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-ink-soft">
              Want to know who is grooming your pet? <Link href={PATHS.about} className={link}>Meet {business.name}</Link>, or{" "}
              <Link href={PATHS.gallery} className={link}>look through recent grooms</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Google rating */}
      <section className={`${container} py-16 sm:py-20`}>
        <SectionHeading
          eyebrow="What Lakeland owners say"
          title={`${googleRating.rating} stars from ${googleRating.count} Google reviews`}
          intro="These are the numbers on our Google listing, and the things owners mention most when they write about us."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,22rem)_1fr]">
          <RatingPanel />
          <ReviewTopics />
        </div>
        <p className="mt-6">
          <Link href={PATHS.reviews} className={`${link} inline-flex items-center gap-2`}>
            Reviews and how to read them on Google <ArrowIcon />
          </Link>
        </p>
      </section>

      {/* Visit */}
      <section className="paw-texture bg-navy text-white">
        <div className={`${container} grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <SectionHeading onDark eyebrow="Visit the salon" title="On South Florida Avenue, open Tuesday to Saturday" />
            <address className="mt-6 space-y-1 text-lg not-italic text-white/90">
              <p className="font-bold text-white">{business.name}</p>
              <p>{business.addressLine1}</p>
              <p>
                {business.addressCity}, {business.addressState} {business.addressZip}
              </p>
              <p>
                <PhoneLink location="home_visit" className="font-bold text-amber underline underline-offset-4" />
              </p>
            </address>
            <p className="mt-5 max-w-lg text-white/80">
              South Florida Avenue is State Road 37, the main road through south Lakeland, so the salon is an easy stop from most of the city and
              from the towns around it.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <DirectionsButton location="home_visit" variant="amber" />
              <LinkButton href={PATHS.contact} label="Map and contact details" variant="light" />
            </div>
          </div>
          <HoursWeek onDark />
        </div>
      </section>

      {/* How it works */}
      <section className={`${container} py-16 sm:py-20`}>
        <SectionHeading center eyebrow="How it works" title="Three steps to a clean pet" />
        <div className="mt-10">
          <ProcessSteps />
        </div>
      </section>

      {/* Prices at a glance */}
      <section className="bg-paper">
        <div className={`${container} grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <SectionHeading
              eyebrow="Prices at a glance"
              title="What a full dog groom costs"
              intro="A full groom is the bath, the haircut and all the small jobs in one price. It starts at $80 for small dogs and goes up with size and coat."
            />
            <ul className="mt-6 space-y-2 text-ink-soft">
              <li>
                <Link href={servicePath("dog-grooming")} className={link}>Dog grooming</Link>: small dogs from $80, large dogs from $100.
              </li>
              <li>
                <Link href={servicePath("doodle-poodle-grooming")} className={link}>Doodle and poodle grooming</Link>: from $130.
              </li>
              <li>
                <Link href={servicePath("cat-grooming")} className={link}>Cat grooming</Link>: baths $60, haircuts and lion cuts from $110.
              </li>
              <li>
                <Link href={servicePath("puppy-grooming")} className={link}>Puppy grooming</Link>: a gentle first visit, priced by size.
              </li>
            </ul>
            <div className="mt-7">
              <LinkButton href={PATHS.pricing} label="Find your price" variant="denim" />
            </div>
          </div>
          <PriceBars title="Full grooming, starting price by size" rows={dogPriceGroups[0].rows} />
        </div>
      </section>

      {/* Service area */}
      <section className={`${container} py-16 sm:py-20`}>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Where our customers come from"
              title="Lakeland and the towns around it"
              intro="We're a salon, so you come to us. Most customers live in Lakeland; plenty drive in from nearby Polk County towns and Plant City."
            />
            <ul className="mt-6 grid gap-x-6 gap-y-2 sm:grid-cols-2">
              {serviceAreas.map((a) => (
                <li key={a.slug}>
                  <Link href={areaPath(a.slug)} className={`${link} inline-flex items-center gap-2`}>
                    <PinIcon className="h-4 w-4" /> Pet grooming near {a.city}, {a.state}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-ink-soft">
              See <Link href={PATHS.serviceAreas} className={link}>every town we see customers from</Link>, with the route to the salon from each.
            </p>
          </div>
          <AreaMap />
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-paper">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">
          <SectionHeading center eyebrow="Common questions" title="Grooming questions, answered" />
          <div className="mt-10">
            <FaqBlock faqs={homeFaqs} openFirst />
          </div>
          <p className="mt-8 text-center">
            <Link href={PATHS.faq} className={`${link} inline-flex items-center gap-2`}>
              Read all questions and answers <ArrowIcon />
            </Link>
          </p>
        </div>
      </section>

      <RelatedArticles posts={blogPosts.slice(0, 3)} title="Grooming guides for Lakeland pet owners" />

      <div className="order-2">
        <ClosingBand title="Ready to book your dog or cat?" location="home_closing" />
      </div>
    </div>
  );
}
