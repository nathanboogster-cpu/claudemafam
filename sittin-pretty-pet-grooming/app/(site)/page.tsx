import Link from "next/link";
import { Eyebrow } from "@/components/Eyebrow";
import { CallButton, SecondaryLinkButton } from "@/components/CTAButton";
import { TrustBar } from "@/components/TrustBar";
import { StatBand } from "@/components/StatBand";
import { ServiceCard } from "@/components/ServiceCard";
import { ServiceAreaCard } from "@/components/ServiceAreaCard";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { FaqBlock } from "@/components/FaqBlock";
import { PhotoMarquee } from "@/components/PhotoMarquee";
import { HoursWeek } from "@/components/HoursWeek";
import { PlayClip } from "@/components/PlayClip";
import { PawIcon } from "@/components/PawIcon";
import { JsonLd, faqSchema } from "@/lib/schema";
import { DogIcon, CatIcon, ScissorsIcon, NailIcon, BrushIcon, PuppyIcon, CheckIcon, ShieldCheckIcon, HeartIcon } from "@/components/icons";
import { business, services, differentiators, serviceAreas, servicePath, areaPath, photos, PATHS } from "@/lib/site-data";

const serviceIcons: Record<string, React.ReactNode> = {
  "dog-grooming": <DogIcon className="h-6 w-6" />,
  "dog-bath-and-brush": <ScissorsIcon className="h-6 w-6" />,
  "cat-grooming": <CatIcon className="h-6 w-6" />,
  "nail-trim-ear-cleaning": <NailIcon className="h-6 w-6" />,
  "deshedding-treatment": <BrushIcon className="h-6 w-6" />,
  "puppy-first-groom": <PuppyIcon className="h-6 w-6" />,
};

// The moving photo strip under the hero: real client photos that aren't
// already used elsewhere on this page (hero, "Why" section, results teaser).
const marqueePhotos = [
  photos.tanTerrierMix,
  photos.grayWhiteShihTzu,
  photos.seniorBlackDog,
  photos.creamFluffyDog,
  photos.whiteFluffyPuppy,
  photos.blackLabPinkBandana,
  photos.triColorLonghairBandana,
  photos.tanPugMixBowtie,
  photos.oldEnglishSheepdogBlue,
  photos.grayWhiteShihTzuBlackCollar,
  photos.creamMalteseBlueBandana,
  photos.whiteFluffyYellowBandana,
];

// The small floating chip on the hero photo repeats one verified
// differentiator from lib/site-data.ts, word for word.
const heroChip = differentiators[1].title;

// Short accent rule under a section heading; it grows in as it scrolls into view.
function HeadingRule({ center = false }: { center?: boolean }) {
  return <span className={`sp-rule grow-x mt-4 ${center ? "grow-x-center mx-auto" : ""}`} aria-hidden="true" />;
}

const homeFaqs = [
  {
    question: "Where is Sittin' Pretty Pet Grooming located?",
    answer: `Our grooming salon is at ${business.addressFull}, just outside Hagerstown, MD. We also serve pet owners in Halfway and the surrounding Washington County area.`,
  },
  {
    question: "Do you groom cats as well as dogs?",
    answer:
      "Yes — Sittin' Pretty offers full-service dog grooming plus professional cat grooming, all at the same Funkstown location.",
  },
  {
    question: "How do I schedule a grooming appointment?",
    answer: `Call ${business.phoneDisplay} to check availability and schedule your pet's groom. We don't currently offer online booking, so phone is the fastest way to reach us.`,
  },
  {
    question: "What are your hours?",
    answer:
      "We're open Tuesday through Friday, 8:00 AM to 4:00 PM, and Saturday from 8:00 AM to 2:00 PM. Closed Sunday and Monday.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(homeFaqs)} />
      {/* Hero */}
      <section className="relative overflow-clip bg-sp-cream">
        {/* Faint, decorative paw watermarks behind the hero. */}
        <PawIcon className="pointer-events-none absolute -left-12 top-6 h-40 w-40 -rotate-12 text-sp-purple/[0.07] sm:-left-16 sm:top-10 sm:h-64 sm:w-64" />
        <PawIcon className="pointer-events-none absolute left-[44%] top-4 hidden h-28 w-28 rotate-12 text-sp-purple/[0.09] lg:block" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 lg:grid-cols-2 lg:py-20">
          <div>
            <Eyebrow>Funkstown • Hagerstown • Pet Grooming</Eyebrow>
            <h1 className="mt-3 font-sp-display text-4xl font-bold leading-[1.05] text-sp-ink sm:text-5xl lg:text-6xl">
              Trusted Pet Grooming in the Hagerstown Area
            </h1>
            <p className="mt-5 max-w-xl text-lg text-sp-ink-soft">
              Sittin&apos; Pretty is an established local grooming salon in Funkstown, MD, serving dog and cat
              owners throughout Hagerstown, Halfway, and the surrounding Washington County community with
              personal, one-on-one grooming.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CallButton location="hero" variant="primary" />
              <SecondaryLinkButton location="hero" variant="secondary" label="View Grooming Services" href={PATHS.services} />
            </div>
            <TrustBar className="mt-8" />
          </div>

          <div className="relative isolate">
            <div className="absolute -inset-3 -z-10 rounded-[2.5rem] bg-sp-purple/25 blur-3xl" aria-hidden="true" />
            <PhotoPlaceholder
              caption={photos.blackLabSmiling.alt}
              src={photos.blackLabSmiling.src}
              aspect="portrait"
              className="w-full shadow-xl shadow-sp-purple/20"
              priority
            />
            <p className="sp-float absolute bottom-4 left-3 flex max-w-[min(19rem,calc(100%-1.5rem))] items-center gap-3 rounded-2xl border border-sp-border bg-white px-4 py-3 shadow-lg shadow-sp-purple/25 [--tilt:-2deg] sm:bottom-8 lg:-left-8">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sp-purple-dark text-white" aria-hidden="true">
                <HeartIcon className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold leading-snug text-sp-ink">{heroChip}</span>
            </p>
          </div>
        </div>
        <div className="relative mx-auto max-w-6xl px-4 pb-12 lg:pb-20">
          <StatBand />
        </div>
      </section>

      {/* Photo strip: a slow marquee of real client grooms */}
      <div className="bg-sp-cream">
        <PhotoMarquee items={marqueePhotos} />
      </div>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="reveal text-center">
          <Eyebrow>Grooming Services</Eyebrow>
          <h2 className="mt-1 font-sp-display text-3xl font-bold text-sp-ink sm:text-4xl">
            Full-Service Dog & Cat Grooming
          </h2>
          <HeadingRule center />
          <p className="mx-auto mt-3 max-w-2xl text-sp-ink-soft">
            From a full groom to a simple bath and brush, Sittin&apos; Pretty handles dogs and cats of all
            kinds at our Funkstown salon.
          </p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard
              key={s.slug}
              title={s.shortName}
              description={s.summary}
              href={servicePath(s.slug)}
              icon={serviceIcons[s.slug]}
            />
          ))}
        </div>
      </section>

      {/* Cage-free callout */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="reveal flex flex-col items-center gap-5 rounded-3xl border-2 border-sp-purple/30 bg-white p-8 text-center shadow-sm transition-shadow duration-300 hover:shadow-lg hover:shadow-sp-purple/15 sm:flex-row sm:text-left">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-sp-purple-dark text-sp-cream">
            <ShieldCheckIcon className="h-7 w-7" />
          </div>
          <div className="flex-1">
            <p className="font-sp-display text-xl font-bold text-sp-ink sm:text-2xl">A Cage-Free Grooming Experience</p>
            <p className="mt-1 text-sm text-sp-ink-soft">
              Pets aren&apos;t kenneled between steps — a calmer, more comfortable visit from start to finish.
            </p>
          </div>
          <SecondaryLinkButton location="home_cage_free" variant="secondary" label="About Cage-Free Grooming" href={PATHS.cageFree} />
        </div>
      </section>

      {/* Why Sittin' Pretty */}
      <section className="bg-sp-cream-deep">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-2">
          <div className="relative mb-12 lg:order-2 lg:mb-0">
            <PhotoPlaceholder
              caption={photos.sheepdogBandana.alt}
              src={photos.sheepdogBandana.src}
              aspect="portrait"
              className="w-full"
            />
            {/* A short looping clip in a little window frame, tucked over the
                corner of the photo. Loads only when scrolled to. */}
            <PlayClip className="absolute -bottom-10 -left-2 w-52 sm:-left-6 sm:w-64 lg:-left-10 lg:w-72" />
          </div>
          <div className="lg:order-1">
            <div className="reveal">
              <Eyebrow>Why Sittin&apos; Pretty</Eyebrow>
              <h2 className="mt-1 font-sp-display text-3xl font-bold text-sp-ink sm:text-4xl">
                A Local, Personal Alternative to Chain Grooming
              </h2>
              <HeadingRule />
            </div>
            <ul className="mt-6 space-y-4">
              {differentiators.map((d) => (
                <li key={d.title} className="reveal flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sp-purple/15 text-sp-purple-dark">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-semibold text-sp-ink">{d.title}</p>
                    <p className="text-sm text-sp-ink-soft">{d.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <CallButton location="why_sittin_pretty" variant="primary" />
            </div>
          </div>
        </div>
      </section>

      {/* Real grooming results teaser */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="reveal text-center">
          <Eyebrow>Our Work</Eyebrow>
          <h2 className="mt-1 font-sp-display text-3xl font-bold text-sp-ink sm:text-4xl">Real Grooming Results</h2>
          <HeadingRule center />
          <p className="mx-auto mt-3 max-w-2xl text-sp-ink-soft">
            A few recent grooms from our Funkstown salon — visit our Gallery page to see more.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <PhotoPlaceholder caption={photos.tricolorDogBandana.alt} src={photos.tricolorDogBandana.src} aspect="portrait" sizes="(max-width: 640px) 100vw, 33vw" />
          <PhotoPlaceholder caption={photos.tanChihuahua.alt} src={photos.tanChihuahua.src} aspect="portrait" sizes="(max-width: 640px) 100vw, 33vw" />
          <PhotoPlaceholder caption={photos.catGrooming.alt} src={photos.catGrooming.src} aspect="portrait" sizes="(max-width: 640px) 100vw, 33vw" />
        </div>
        <div className="mt-8 flex justify-center">
          <SecondaryLinkButton location="home_gallery_teaser" variant="ghost" label="View Gallery" href={PATHS.gallery} />
        </div>
      </section>

      {/* Location map */}
      <section className="bg-sp-cream-deep">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="reveal text-center">
            <Eyebrow>Our Location</Eyebrow>
            <h2 className="mt-1 font-sp-display text-3xl font-bold text-sp-ink sm:text-4xl">{business.addressFull}</h2>
            <HeadingRule center />
            <p className="mx-auto mt-3 max-w-2xl text-sp-ink-soft">
              Located in Funkstown, just a few minutes from downtown Hagerstown — easy to reach from Halfway
              and the surrounding Washington County area.
            </p>
          </div>
          <div className="reveal mx-auto mt-8 max-w-4xl overflow-hidden rounded-2xl border border-sp-border shadow-sm">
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
          <div className="mt-6 flex justify-center">
            <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-sp-purple-dark hover:underline">
              Get Directions →
            </a>
          </div>
          {/* The week's opening hours as a strip, with today marked */}
          <HoursWeek className="reveal mx-auto mt-8 max-w-2xl" />
        </div>
      </section>

      {/* Service areas teaser */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="reveal text-center">
          <Eyebrow>Service Area</Eyebrow>
          <h2 className="mt-1 font-sp-display text-3xl font-bold text-sp-ink sm:text-4xl">
            Serving Funkstown, Hagerstown & Halfway
          </h2>
          <HeadingRule center />
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {serviceAreas.map((a) => (
            <ServiceAreaCard key={a.slug} city={a.city} state={a.state} description={a.description} href={areaPath(a.slug)} />
          ))}
        </div>
      </section>

      {/* Reviews teaser */}
      <section className="sp-paw-texture bg-sp-ink text-white">
        <div className="reveal mx-auto max-w-3xl px-4 py-16 text-center">
          <Eyebrow tone="onDark">Local Reputation</Eyebrow>
          <h2 className="mt-1 font-sp-display text-3xl font-bold sm:text-4xl">
            A Longtime Favorite for Local Pet Owners
          </h2>
          <p className="mt-4 text-white/80">
            Pet owners in the Funkstown and Hagerstown area regularly mention friendly service, comfortable
            handling of nervous and senior dogs, and grooming results that keep them coming back year after
            year.
          </p>
          <a
            href={business.googleSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center rounded-full border-2 border-sp-purple px-6 py-3 text-base font-semibold text-sp-purple transition-colors hover:bg-sp-purple hover:text-sp-ink"
          >
            Read Reviews on Google
          </a>
          <p className="mt-5 text-sm text-white/80">
            <Link href={PATHS.reviews} className="font-semibold text-white underline underline-offset-4 hover:text-sp-purple">
              See what local pet owners say about us
            </Link>
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <FaqBlock items={homeFaqs} rule />
      </section>

      {/* Final CTA */}
      <section className="relative overflow-clip bg-sp-cream-deep">
        <PawIcon className="pointer-events-none absolute -right-10 -top-8 h-56 w-56 rotate-12 text-sp-purple/[0.12]" />
        <PawIcon className="pointer-events-none absolute -bottom-12 -left-8 h-48 w-48 -rotate-12 text-sp-purple/[0.12]" />
        <div className="reveal relative mx-auto flex max-w-3xl flex-col items-center gap-4 px-4 py-16 text-center">
          <h2 className="font-sp-display text-3xl font-bold text-sp-ink sm:text-4xl">Ready to Schedule Your Pet&apos;s Groom?</h2>
          <p className="max-w-xl text-sp-ink-soft">
            Call Sittin&apos; Pretty today to schedule dog or cat grooming at our Funkstown salon.
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <CallButton location="final_cta" variant="primary" />
            <SecondaryLinkButton location="final_cta" variant="secondary" label="View Services" href={PATHS.services} />
          </div>
          <p className="mt-3 text-sm text-sp-ink-soft">
            New here? Read{" "}
            <Link href={PATHS.about} className="font-semibold text-sp-ink underline underline-offset-4 hover:text-sp-purple-dark">
              about our Funkstown grooming salon
            </Link>{" "}
            or the{" "}
            <Link href={PATHS.faq} className="font-semibold text-sp-ink underline underline-offset-4 hover:text-sp-purple-dark">
              grooming questions we get asked most
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
