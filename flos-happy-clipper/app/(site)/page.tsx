import { Eyebrow } from "@/components/Eyebrow";
import { CallButton, SecondaryLinkButton } from "@/components/CTAButton";
import { TrustBar } from "@/components/TrustBar";
import { StatBand } from "@/components/StatBand";
import { ServiceCard } from "@/components/ServiceCard";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { FaqBlock } from "@/components/FaqBlock";
import { ServiceAreaCard } from "@/components/ServiceAreaCard";
import { PhotoMarquee } from "@/components/PhotoMarquee";
import { HoursWeek } from "@/components/HoursWeek";
import { PlayClip } from "@/components/PlayClip";
import { PawIcon } from "@/components/PawIcon";
import { DogIcon, ScissorsIcon, CheckIcon, HeartIcon } from "@/components/icons";
import { business, services, differentiators, servicePath, serviceAreas, areaPath, photos, PATHS } from "@/lib/site-data";

const serviceIcons: Record<string, React.ReactNode> = {
  "dog-grooming": <DogIcon className="h-6 w-6" />,
  "dog-bathing": <ScissorsIcon className="h-6 w-6" />,
};

const homeFaqs = [
  {
    question: "Where is Flo's Happy Clipper located?",
    answer: `Our grooming salon is at ${business.addressFull}, on Main St in Eatontown — right in the heart of Monmouth County.`,
  },
  {
    question: "How do I schedule a grooming appointment?",
    answer: `Call ${business.phoneDisplay} to check availability and schedule your dog's groom. We don't currently offer online booking, so phone is the fastest way to reach us.`,
  },
  {
    question: "What are your hours?",
    answer: "We're open Tuesday through Saturday, 9:00 AM to 5:00 PM. Closed Sunday and Monday.",
  },
  {
    question: "Do you groom doodles, poodles, and purebred dogs?",
    answer:
      "Yes — small breeds, purebred dogs needing a breed-standard cut, and doodles and poodles are some of our favorite dogs to groom, and we're experienced with a wide range of specialty trims.",
  },
];

// The photo strip under the hero: real grooms from the salon that are not
// already shown elsewhere on this page.
const stripPhotos = [
  photos.toyPoodleApricot,
  photos.cockapooTan,
  photos.maltipooPuppy,
  photos.tanDogSmiling,
  photos.bichonPoodleMix,
  photos.terrierMixGroom,
  photos.puppyVisit,
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-clip bg-fh-cream">
        <div className="fh-blob -left-24 -top-24 h-72 w-72 bg-fh-pink/25" aria-hidden="true" />
        <div className="fh-blob -right-32 top-10 h-80 w-80 bg-fh-blue/25" aria-hidden="true" />
        <PawIcon className="pointer-events-none absolute -right-10 top-6 hidden h-72 w-72 rotate-12 text-fh-ink/[0.04] lg:block" />
        <PawIcon className="pointer-events-none absolute -left-16 bottom-10 h-64 w-64 -rotate-[18deg] text-fh-pink-dark/[0.05]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 lg:grid-cols-2 lg:py-20">
          <div>
            <Eyebrow className="fh-rise">Eatontown, NJ • Professional Dog Grooming</Eyebrow>
            <h1 className="fh-rise fh-rise-delay-1 mt-4 font-fh-display text-4xl font-bold leading-[1.05] text-fh-ink sm:text-5xl lg:text-6xl">
              Trusted Dog Grooming in Eatontown, NJ
            </h1>
            <p className="fh-rise fh-rise-delay-1 mt-5 max-w-xl text-lg text-fh-ink-soft">
              Flo&apos;s Happy Clipper is a long-established grooming salon on Main St in Eatontown, offering
              personal, experienced dog grooming for pet owners throughout Monmouth County.
            </p>
            <div className="fh-rise fh-rise-delay-2 mt-8 flex flex-wrap gap-3">
              <CallButton location="hero" variant="primary" />
              <SecondaryLinkButton location="hero" variant="secondary" label="View Grooming Services" href={PATHS.services} />
            </div>
            <TrustBar className="fh-rise fh-rise-delay-2 mt-8" />
          </div>

          <div className="fh-rise fh-rise-delay-1 relative">
            <PhotoPlaceholder caption={photos.redPoodleGroupFloor.alt} src={photos.redPoodleGroupFloor.src} aspect="portrait" className="w-full" priority />
            <div className="fh-float absolute -bottom-5 -left-5 hidden items-center gap-2 rounded-2xl border border-fh-border bg-white px-4 py-3 shadow-lg sm:flex">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-fh-pink/15 text-fh-pink-dark">
                <HeartIcon className="h-5 w-5" />
              </span>
              <div className="leading-tight">
                <p className="font-fh-display text-sm font-bold text-fh-ink">Local &amp; Trusted</p>
                <p className="text-xs text-fh-ink-soft">Serving Monmouth County</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative mx-auto max-w-6xl px-4 pb-12 lg:pb-20">
          <StatBand />
        </div>
      </section>

      {/* Photo strip */}
      <PhotoMarquee photos={stripPhotos} />

      {/* Services */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="fh-reveal text-center">
          <Eyebrow>Grooming Services</Eyebrow>
          <h2 className="mt-1 font-fh-display text-3xl font-bold text-fh-ink sm:text-4xl">
            Professional Dog Grooming
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-fh-ink-soft">
            From a full groom to a simple bath and brush, Flo&apos;s Happy Clipper handles dogs of every size
            and coat type at our Eatontown salon.
          </p>
        </div>
        <div className="fh-cascade-2 mt-10 grid gap-6 sm:grid-cols-2">
          {services
            .filter((s) => s.isFlagship)
            .map((s) => (
              <ServiceCard
                key={s.slug}
                title={s.shortName}
                description={s.summary}
                href={servicePath(s.slug)}
                icon={serviceIcons[s.slug]}
              />
            ))}
        </div>
        <div className="mt-8 flex justify-center">
          <SecondaryLinkButton location="home_services_teaser" variant="ghost" label="See All Services" href={PATHS.services} />
        </div>
      </section>

      {/* Why Flo's Happy Clipper */}
      <section className="fh-paw-pattern bg-fh-cream-deep">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-2">
          <div className="relative mb-12 lg:order-2 lg:mb-0">
            <PhotoPlaceholder caption={photos.chowChowFluffy.alt} src={photos.chowChowFluffy.src} aspect="portrait" className="fh-reveal fh-reveal-tall w-full" />
            {/* A short looping clip in a little window frame, tucked over the
                corner of the photo. Loads only when scrolled to. */}
            <PlayClip className="absolute -bottom-10 -left-2 w-52 sm:-left-6 sm:w-64 lg:-left-10 lg:w-72" />
          </div>
          <div className="lg:order-1">
            <Eyebrow className="fh-reveal">Why Flo&apos;s Happy Clipper</Eyebrow>
            <h2 className="fh-reveal mt-1 font-fh-display text-3xl font-bold text-fh-ink sm:text-4xl">
              A Local, Personal Alternative to Chain Grooming
            </h2>
            <ul className="mt-6 space-y-4">
              {differentiators.map((d) => (
                <li key={d.title} className="fh-reveal flex gap-3">
                  <span className="fh-pop mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-fh-pink/15 text-fh-pink-dark">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-semibold text-fh-ink">{d.title}</p>
                    <p className="text-sm text-fh-ink-soft">{d.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <CallButton location="why_flos_happy_clipper" variant="primary" />
            </div>
          </div>
        </div>
      </section>

      {/* Real grooming results teaser */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="fh-reveal text-center">
          <Eyebrow>Our Work</Eyebrow>
          <h2 className="mt-1 font-fh-display text-3xl font-bold text-fh-ink sm:text-4xl">Real Grooming Results</h2>
          <p className="mx-auto mt-3 max-w-2xl text-fh-ink-soft">
            A few recent grooms from our Eatontown salon — visit our Gallery page to see more.
          </p>
        </div>
        <div className="fh-cascade-3 mt-8 grid gap-4 sm:grid-cols-3">
          <PhotoPlaceholder caption={photos.shihTzuGroomed.alt} src={photos.shihTzuGroomed.src} aspect="portrait" className="fh-reveal fh-reveal-tall" />
          <PhotoPlaceholder caption={photos.standardPoodleContinental.alt} src={photos.standardPoodleContinental.src} aspect="portrait" className="fh-reveal fh-reveal-tall" />
          <PhotoPlaceholder caption={photos.chowChowBath.alt} src={photos.chowChowBath.src} aspect="portrait" className="fh-reveal fh-reveal-tall" />
        </div>
        <div className="mt-8 flex justify-center">
          <SecondaryLinkButton location="home_gallery_teaser" variant="ghost" label="View Gallery" href={PATHS.gallery} />
        </div>
      </section>

      {/* Location map */}
      <section className="fh-paw-pattern bg-fh-cream-deep">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="fh-reveal text-center">
            <Eyebrow>Our Location</Eyebrow>
            <h2 className="mt-1 font-fh-display text-3xl font-bold text-fh-ink sm:text-4xl">{business.addressFull}</h2>
            <p className="mx-auto mt-3 max-w-2xl text-fh-ink-soft">
              Right on Main St in Eatontown — easy to reach from across Monmouth County.
            </p>
          </div>
          <div className="fh-reveal fh-reveal-tall mx-auto mt-8 max-w-4xl overflow-hidden rounded-2xl border border-fh-border shadow-sm">
            <iframe
              title={`Map showing ${business.name}'s location in ${business.addressCity}, ${business.addressState}`}
              src={business.mapsEmbedUrl}
              width="100%"
              height="380"
              style={{ border: 0, display: "block" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <HoursWeek className="mx-auto mt-6 max-w-4xl" />
          <div className="mt-6 flex justify-center">
            <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-fh-pink-dark hover:underline">
              Get Directions →
            </a>
          </div>
        </div>
      </section>

      {/* Service areas teaser */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="fh-reveal text-center">
          <Eyebrow>Service Area</Eyebrow>
          <h2 className="mt-1 font-fh-display text-3xl font-bold text-fh-ink sm:text-4xl">
            Serving Eatontown & Nearby Monmouth County
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-fh-ink-soft">
            We welcome pet owners from anywhere within about a 20-minute drive of our Main St salon.
          </p>
        </div>
        <div className="fh-cascade-3 mt-8 grid gap-4 sm:grid-cols-3">
          {serviceAreas.slice(0, 6).map((a) => (
            <ServiceAreaCard key={a.slug} city={a.city} state={a.state} description={a.description} href={areaPath(a.slug)} />
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <SecondaryLinkButton location="home_service_areas_teaser" variant="ghost" label="View All Service Areas" href={PATHS.serviceAreas} />
        </div>
      </section>

      {/* Reviews teaser */}
      <section className="relative overflow-clip bg-fh-ink text-white">
        <div className="fh-blob -left-20 top-1/2 h-72 w-72 -translate-y-1/2 bg-fh-pink/20" aria-hidden="true" />
        <div className="fh-blob -right-24 top-0 h-72 w-72 bg-fh-blue/20" aria-hidden="true" />
        <PawIcon className="pointer-events-none absolute -bottom-12 right-6 h-56 w-56 -rotate-12 text-white/[0.05]" />
        <div className="fh-reveal relative mx-auto max-w-3xl px-4 py-16 text-center">
          <Eyebrow tone="onDark">Local Reputation</Eyebrow>
          <h2 className="mt-1 font-fh-display text-3xl font-bold sm:text-4xl">
            A Longtime Favorite for Eatontown Pet Owners
          </h2>
          <p className="mt-4 text-white/80">
            Pet owners in and around Eatontown regularly mention patient handling, precise purebred and
            doodle/poodle trims, and long-term relationships with the same trusted groomer.
          </p>
          <a
            href={business.googleSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center rounded-full border-2 border-fh-pink px-6 py-3 text-base font-semibold text-fh-pink transition-all duration-200 hover:-translate-y-0.5 hover:bg-fh-pink hover:text-fh-ink"
          >
            Read Reviews on Google
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <FaqBlock items={homeFaqs} />
      </section>

      {/* Final CTA */}
      <section className="fh-paw-pattern bg-fh-cream-deep">
        <div className="fh-reveal mx-auto flex max-w-3xl flex-col items-center gap-4 px-4 py-16 text-center">
          <h2 className="font-fh-display text-3xl font-bold text-fh-ink sm:text-4xl">Ready to Schedule Your Dog&apos;s Groom?</h2>
          <p className="max-w-xl text-fh-ink-soft">
            Call Flo&apos;s Happy Clipper today to schedule grooming at our Eatontown salon.
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <CallButton location="final_cta" variant="primary" />
            <SecondaryLinkButton location="final_cta" variant="secondary" label="View Services" href={PATHS.services} />
          </div>
        </div>
      </section>
    </>
  );
}
