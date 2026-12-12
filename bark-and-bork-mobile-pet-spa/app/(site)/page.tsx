import Link from "next/link";
import { Eyebrow } from "@/components/Eyebrow";
import { BookButton, SecondaryLinkButton, CallButton } from "@/components/CTAButton";
import { TrustBar } from "@/components/TrustBar";
import { LovedByDogsBadge } from "@/components/LovedByDogsBadge";
import { StatBand } from "@/components/StatBand";
import { ServiceCard } from "@/components/ServiceCard";
import { ServiceAreaCard } from "@/components/ServiceAreaCard";
import { ProcessSteps } from "@/components/ProcessSteps";
import { PricingTable } from "@/components/PricingTable";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { BeforeAfterSection } from "@/components/BeforeAfter";
import { TeamAvatar } from "@/components/TeamAvatar";
import { FaqBlock } from "@/components/FaqBlock";
import { PhotoMarquee } from "@/components/PhotoMarquee";
import { PlayClip } from "@/components/PlayClip";
import { PriceBars } from "@/components/PriceBars";
import { HeroBubbles } from "@/components/Bubbles";
import { DogIcon, ScissorsIcon, DropletIcon, BrushIcon, ShieldCheckIcon, HeartIcon, CheckIcon } from "@/components/icons";
import {
  business,
  services,
  differentiators,
  serviceAreas,
  bathAndTidy,
  fullGroom,
  pricingNote,
  durationNote,
  addOns,
  team,
  photos,
  servicePath,
  areaPath,
  PATHS,
} from "@/lib/site-data";

const serviceIcons: Record<string, React.ReactNode> = {
  "mobile-dog-grooming": <DogIcon className="h-6 w-6" />,
  "full-dog-grooming": <ScissorsIcon className="h-6 w-6" />,
  "bath-and-tidy": <DropletIcon className="h-6 w-6" />,
  deshedding: <BrushIcon className="h-6 w-6" />,
  dematting: <BrushIcon className="h-6 w-6" />,
  "flea-tick-treatment": <ShieldCheckIcon className="h-6 w-6" />,
  "anal-gland-expression": <HeartIcon className="h-6 w-6" />,
  "teeth-brushing": <BrushIcon className="h-6 w-6" />,
};

// Maps each addOns entry to its dedicated service page — De-Shedding's
// standalone page uses a different slug than its addOns entry.
const addOnLink: Record<string, string> = {
  "flea-tick-treatment": servicePath("flea-tick-treatment"),
  "anal-gland-expression": servicePath("anal-gland-expression"),
  "deshedding-addon": servicePath("deshedding"),
  "teeth-brushing": servicePath("teeth-brushing"),
};

// Real client grooms for the photo strip under the hero — none of these
// repeat a photo used elsewhere on this page.
const stripPhotos = [
  photos.groomYorkieSmile,
  photos.groomBichonHeld,
  photos.groomGoldendoodleVanSeat,
  photos.groomSchnauzerBowtie,
  photos.groomShihTzuPalmTree,
  photos.groomFrenchBulldog,
  photos.groomPoodleMixTrickOrTreat,
  photos.groomChihuahuaBowtie,
  photos.groomTerrierBandana,
  photos.groomShihTzuBlackWhite,
  photos.groomPitbullMixHalloweenSmile,
];

const homeFaqs = [
  {
    question: "Is Bark and Bork mobile grooming?",
    answer:
      "Yes — Bark and Bork is entirely mobile. We bring the grooming setup directly to your home in Compton or throughout the greater Los Angeles area. We don't have a walk-in salon location.",
  },
  {
    question: "What areas do you service?",
    answer: `We're based in ${business.homeBase} and serve pet owners throughout ${business.broadMarket}. See our Service Areas page for specific cities.`,
  },
  {
    question: "How much does grooming cost?",
    answer: `Bath & Tidy starts at $${bathAndTidy.pricing.small.price.replace("$", "").replace("+", "")}+ and Full Groom starts at $${fullGroom.pricing.small.price
      .replace("$", "")
      .replace("+", "")}+ for small dogs, with pricing increasing by size. ${pricingNote}`,
  },
  {
    question: "How do I book an appointment?",
    answer: `Book online at ${business.bookingUrl} any day of the week, or call ${business.phoneDisplay}.`,
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-clip bg-bb-cream">
        <HeroBubbles />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 lg:grid-cols-2 lg:py-20">
          <div>
            <Eyebrow>Compton • Greater Los Angeles • Mobile Dog Grooming</Eyebrow>
            <h1 className="mt-3 font-bb-display text-4xl font-bold leading-[1.05] text-bb-ink sm:text-5xl lg:text-6xl">
              Mobile Dog Grooming Brought to Your Door
            </h1>
            <p className="mt-5 max-w-xl text-lg text-bb-ink-soft">
              Bark and Bork Mobile Pet Spa is based in Compton and brings professional dog grooming directly to
              pet owners across greater Los Angeles — a convenient, more personal alternative to the traditional
              salon trip.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <BookButton location="hero" variant="primary" label="Book Mobile Grooming" />
              <SecondaryLinkButton location="hero" variant="secondary" label="View Services" href={PATHS.services} />
            </div>
            <LovedByDogsBadge className="mt-6" />
            <TrustBar className="mt-4" />
          </div>

          <div className="relative">
            <PhotoPlaceholder
              caption={photos.vanExteriorSide.alt}
              src={photos.vanExteriorSide.src}
              aspect="portrait"
              className="w-full"
              priority
            />
            {/* Floating price chip: the Bath & Tidy starting price for small dogs,
                the same figure as the pricing table below. */}
            <div className="bb-float absolute -bottom-5 left-4 rounded-2xl border border-bb-border bg-white px-4 py-3 shadow-xl shadow-bb-coral-dark/20 [--tilt:-3deg] sm:left-6">
              <p className="text-xs font-bold uppercase tracking-wider text-bb-ink-soft">Bath &amp; Tidy from</p>
              <p className="font-bb-display text-3xl font-bold leading-tight text-bb-coral-dark">
                {bathAndTidy.pricing.small.price.replace("+", "")}
              </p>
            </div>
          </div>
        </div>
        <div className="relative mx-auto max-w-6xl px-4 pb-12 lg:pb-20">
          <StatBand />
        </div>
      </section>

      {/* Photo strip: real client grooms */}
      <PhotoMarquee photos={stripPhotos} />

      {/* Services */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="reveal text-center">
          <Eyebrow>Grooming Services</Eyebrow>
          <h2 className="mt-1 font-bb-display text-3xl font-bold text-bb-ink sm:text-4xl">
            Mobile Dog Grooming for Every Size
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-bb-ink-soft">
            From a full haircut to a simple bath and tidy, Bark and Bork handles small to extra-large dogs —
            right at your home.
          </p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard
              key={s.slug}
              title={s.shortName}
              description={s.summary}
              href={servicePath(s.slug)}
              icon={serviceIcons[s.slug]}
              className={`reveal-${i % 3}`}
            />
          ))}
        </div>
      </section>

      {/* How mobile grooming works */}
      <section className="bg-bb-cream-deep">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="reveal text-center">
            <Eyebrow>How It Works</Eyebrow>
            <h2 className="mt-1 font-bb-display text-3xl font-bold text-bb-ink sm:text-4xl">
              Mobile Grooming in 3 Simple Steps
            </h2>
          </div>
          <ProcessSteps className="mt-10" />
        </div>
      </section>

      {/* Real grooming results teaser */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="reveal text-center">
          <Eyebrow>Our Work</Eyebrow>
          <h2 className="mt-1 font-bb-display text-3xl font-bold text-bb-ink sm:text-4xl">Real Grooming Results</h2>
          <p className="mx-auto mt-3 max-w-2xl text-bb-ink-soft">
            A look at recent mobile grooming appointments — visit our Gallery page to see more.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <PhotoPlaceholder caption={photos.groomScissorFinishing.alt} src={photos.groomScissorFinishing.src} aspect="portrait" reveal />
          <PhotoPlaceholder caption={photos.groomGoldendoodleFullGroom.alt} src={photos.groomGoldendoodleFullGroom.src} aspect="portrait" reveal />
          <PhotoPlaceholder caption={photos.vanInteriorSkylight.alt} src={photos.vanInteriorSkylight.src} aspect="portrait" reveal />
        </div>
        <div className="mt-8 flex justify-center">
          <SecondaryLinkButton location="home_gallery_teaser" variant="ghost" label="View Gallery" href={PATHS.gallery} />
        </div>
      </section>

      {/* Before & after transformation */}
      <section className="bg-bb-cream-deep">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="reveal text-center">
            <Eyebrow>Real Transformations</Eyebrow>
            <h2 className="mt-1 font-bb-display text-3xl font-bold text-bb-ink sm:text-4xl">Before &amp; After</h2>
            <p className="mx-auto mt-3 max-w-2xl text-bb-ink-soft">
              A real Bark and Bork client, before and after a mobile grooming appointment.
            </p>
          </div>
          <BeforeAfterSection className="mt-10" />
        </div>
      </section>

      {/* Why Bark and Bork */}
      <section className="bg-bb-cream-deep">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="reveal text-center">
            <Eyebrow>Why Bark and Bork</Eyebrow>
            <h2 className="mt-1 font-bb-display text-3xl font-bold text-bb-ink sm:text-4xl">
              A More Convenient Way to Groom Your Dog
            </h2>
          </div>
          <PlayClip className="mx-auto mt-10 w-full max-w-2xl" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {differentiators.map((d, i) => (
              <div key={d.title} className={`reveal reveal-${i % 2} flex gap-3 rounded-2xl border border-bb-border bg-white p-6`}>
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-bb-coral/15 text-bb-coral-dark">
                  <CheckIcon className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-semibold text-bb-ink">{d.title}</p>
                  <p className="text-sm text-bb-ink-soft">{d.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="reveal text-center">
          <Eyebrow>Transparent Pricing</Eyebrow>
          <h2 className="mt-1 font-bb-display text-3xl font-bold text-bb-ink sm:text-4xl">Starting Prices by Size</h2>
          <p className="mx-auto mt-3 max-w-2xl text-bb-ink-soft">{pricingNote}</p>
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="min-w-0">
            <h3 className="font-bb-display text-xl font-bold text-bb-ink">Bath &amp; Tidy</h3>
            <p className="mt-1 text-sm text-bb-ink-soft">{bathAndTidy.summary}</p>
            <PriceBars pricing={bathAndTidy.pricing} className="mt-4" />
            <PricingTable pricing={bathAndTidy.pricing} className="mt-4" />
          </div>
          <div className="min-w-0">
            <h3 className="font-bb-display text-xl font-bold text-bb-ink">Full Groom</h3>
            <p className="mt-1 text-sm text-bb-ink-soft">{fullGroom.summary}</p>
            <PriceBars pricing={fullGroom.pricing} className="mt-4" />
            <PricingTable pricing={fullGroom.pricing} className="mt-4" />
          </div>
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-bb-ink-soft">{durationNote}</p>
        <div className="mt-8 flex justify-center">
          <BookButton location="home_pricing" variant="primary" />
        </div>
      </section>

      {/* Add-ons */}
      <section className="bg-bb-cream-deep">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="reveal text-center">
            <Eyebrow>Add-Ons</Eyebrow>
            <h2 className="mt-1 font-bb-display text-3xl font-bold text-bb-ink sm:text-4xl">Extra Care for Your Dog</h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {addOns.map((a, i) => (
              <Link
                key={a.slug}
                href={addOnLink[a.slug] ?? PATHS.services}
                className={`reveal reveal-${i % 4} rounded-2xl border border-bb-border bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-bb-coral hover:shadow-md hover:shadow-bb-coral/20 motion-reduce:hover:translate-y-0`}
              >
                <p className="font-bb-display text-lg font-bold text-bb-ink">{a.name}</p>
                <p className="mt-1 text-sm font-semibold text-bb-coral-dark">
                  {a.price} · {a.duration}
                </p>
                <p className="mt-2 text-sm text-bb-ink-soft">{a.summary}</p>
              </Link>
            ))}
          </div>
          <div className="mt-6 text-center">
            <SecondaryLinkButton location="home_addons" variant="ghost" label="View All Services" href={PATHS.services} />
          </div>
        </div>
      </section>

      {/* Service areas teaser */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="reveal text-center">
          <Eyebrow>Service Area</Eyebrow>
          <h2 className="mt-1 font-bb-display text-3xl font-bold text-bb-ink sm:text-4xl">
            Compton-Based, Serving Greater Los Angeles
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-bb-ink-soft">
            Bark and Bork is home-based in Compton and grooms dogs throughout the greater Los Angeles area.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {serviceAreas.map((a, i) => (
            <ServiceAreaCard
              key={a.slug}
              city={a.city}
              state={a.state}
              description={a.description}
              href={areaPath(a.slug)}
              className={`reveal-${i % 4}`}
            />
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="bg-bb-cream-deep">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="reveal text-center">
            <Eyebrow>Our Team</Eyebrow>
            <h2 className="mt-1 font-bb-display text-3xl font-bold text-bb-ink sm:text-4xl">Meet the Groomers</h2>
            <p className="mx-auto mt-3 max-w-2xl text-bb-ink-soft">
              Book your appointment with any of our bookable Bark and Bork grooming professionals.
            </p>
          </div>
          <div className="mx-auto mt-10 grid max-w-md gap-6 sm:grid-cols-2">
            {team.map((member, i) => (
              <div key={member.name} className={`reveal reveal-${i % 2} rounded-2xl border border-bb-border bg-white p-6 text-center`}>
                <TeamAvatar name={member.name} className="mx-auto h-24 w-24" />
                <p className="mt-4 font-bb-display text-lg font-bold text-bb-ink">{member.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <FaqBlock items={homeFaqs} />
      </section>

      {/* Final CTA */}
      <section className="bg-bb-ink text-white">
        <div className="reveal mx-auto flex max-w-3xl flex-col items-center gap-4 px-4 py-16 text-center">
          <h2 className="font-bb-display text-3xl font-bold sm:text-4xl">Ready to Book Your Dog&apos;s Groom?</h2>
          <p className="text-white/80">
            Choose your service and schedule online — Bark and Bork comes to you, anywhere in Compton or greater
            Los Angeles.
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <BookButton location="final_cta" variant="primary" label="Book Mobile Grooming" />
            <CallButton location="final_cta" variant="secondary" className="border-white text-white hover:bg-white/10" />
          </div>
        </div>
      </section>
    </>
  );
}
