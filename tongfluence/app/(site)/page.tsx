import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { pageMetadata } from "@/lib/metadata";
import { PATHS, offer, faqs, audienceTypes, business, explainerVideo, headlineResult, resourcePath } from "@/lib/site-data";
import { blogPath } from "@/lib/blog-posts";
import { caseStudyBuilds, buildStats } from "@/lib/client-builds";
import { JsonLd, faqSchema, serviceSchema, videoSchema } from "@/lib/schema";
import { Section, SectionHeading, Eyebrow } from "@/components/Section";
import { BookCallButton, SecondaryCTA } from "@/components/CTAButton";
import { ProofStrip } from "@/components/ProofStrip";
import { MeasuredResults } from "@/components/MeasuredResults";
import { ResultsRail } from "@/components/ResultsRail";
import { HeroResultChip } from "@/components/HeroResultChip";
import { PawTrail } from "@/components/PawTrail";
import { Testimonials } from "@/components/Testimonials";
import { TrustPills } from "@/components/TrustPills";
import { DogStrip } from "@/components/DogStrip";
import { heroDogPhoto, heroDetailPhoto } from "@/lib/dog-photos";
import { videoPath } from "@/lib/videos";
import { Reveal } from "@/components/Reveal";
import { ExplainerVideo } from "@/components/ExplainerVideo";
import { PricingCard } from "@/components/PricingCard";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { FaqBlock } from "@/components/FaqBlock";
import { CtaBand } from "@/components/CtaBand";
import { ArrowRightIcon, SearchIcon, MapPinIcon, StarIcon, ChartIcon, CheckIcon, CrossIcon, ScissorsIcon, GlobeIcon, PawIcon } from "@/components/icons";

// SEARCH INTENT
//   Primary query:    dog groomer marketing
//   Secondary:        marketing for dog groomers, dog grooming marketing,
//                     dog grooming business marketing
//   Intent:           commercial investigation — a grooming owner deciding
//                     who to hire to get found on Google.
//   Business purpose: establish the Tongfluence entity, show proof, state the
//                     offer, and convert to a booked call.
//   Deliberately NOT targeting "dog groomer SEO" or "grooming website design"
//   in depth — those belong to their own pages (see SEO-PLAN.md).
export const metadata: Metadata = pageMetadata({
  title: "Dog Grooming Marketing Agency for Groomers | Tongfluence",
  titleTemplate: false,
  description:
    "A marketing agency for dog groomers only. We build the website, Google profile and review system that turn local searches into booked appointments. $297/mo.",
  path: PATHS.home,
});

const systemIcons = [SearchIcon, MapPinIcon, StarIcon, ChartIcon];
const audienceIcons = [MapPinIcon, GlobeIcon, ScissorsIcon, PawIcon];

// The homepage answers six questions and links out for everything else. The
// FAQ page holds the full list; these are the six a first-time visitor asks.
const homeFaqQuestions = [
  "What does Tongfluence actually do?",
  "How much does it cost?",
  "Is there a contract?",
  "How long does SEO take?",
  "Does this work for mobile grooming?",
  "Do you run ads too?",
];
const homeFaqs = faqs.filter((f) => homeFaqQuestions.includes(f.question));

const howItWorks = [
  { step: "Week 1", title: "We look at what you have", body: "Your Google profile, your site, your services and prices." },
  { step: "Weeks 1–3", title: "Profile first, then the site", body: "The profile moves fastest. The site is built alongside it. One page per service, one per town." },
  { step: "Launch", title: "Live and measured", body: "The site goes live. Search Console is connected. You get the review system." },
  { step: "Every month", title: "One change at a time", body: "We read your search data, find the biggest gap, and fix it." },
];

// The H1 rises in one word at a time. The words are plain text in the HTML,
// in order, so the heading reads the same to a crawler or a screen reader.
const h1Lead = ["The", "dog", "grooming", "marketing", "agency"];

// One in-body link from the homepage to each guide that Search Console shows
// between positions 4 and 25 (Sept–Nov 2026), in order of impressions.
const homeGuides = [
  {
    href: resourcePath("dog-grooming-seo-keywords"),
    kind: "Guide",
    label: "Dog grooming keywords: what pet owners search for",
    note: "Six groups of searches, and the page each one needs.",
  },
  {
    href: blogPath("dog-grooming-marketing-ideas"),
    kind: "Blog",
    label: "17 dog grooming marketing and advertising ideas",
    note: "Ranked by booked appointments, not likes.",
  },
  {
    href: resourcePath("dog-grooming-website-examples"),
    kind: "First-party data",
    label: "Dog grooming website examples",
    note: "Seven real grooming sites, and what is inside them.",
  },
  {
    href: resourcePath("how-to-rank-dog-grooming-business-on-google"),
    kind: "Guide",
    label: "How to rank a dog grooming business on Google",
    note: "Nine steps, in the order we would do them.",
  },
  {
    href: blogPath("dog-groomer-marketing-cost"),
    kind: "Blog",
    label: "What dog groomer marketing costs",
    note: "Five pricing models, and cost per booked appointment.",
  },
  {
    href: blogPath("how-to-get-more-dog-grooming-appointments"),
    kind: "Blog",
    label: "How to get more dog grooming appointments",
    note: "Nine things that work, in order.",
  },
];

const specialisation = [
  {
    generic: "Asks you what a full groom is",
    specific: "Knows a full groom, a bath and tidy, a deshed and a dematting are four different searches",
  },
  {
    generic: "Builds one page called “Services”",
    specific: "Builds one page per service, because that is how people search",
  },
  {
    generic: "Puts your address on a mobile grooming site",
    specific: "Knows a mobile groomer lists service areas, not a street address",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(homeFaqs)} />
      <JsonLd
        data={videoSchema({
          name: explainerVideo.title,
          description: explainerVideo.description,
          thumbnailUrl: explainerVideo.swatchUrl,
          uploadDate: explainerVideo.uploadDate,
          duration: explainerVideo.durationIso,
          embedUrl: explainerVideo.embedUrl,
          pagePath: PATHS.home,
          watchPath: videoPath("how-tongfluence-works"),
        })}
      />
      <JsonLd
        data={serviceSchema({
          name: "Dog groomer marketing and SEO",
          serviceType: "Marketing and SEO for dog grooming businesses",
          description: business.entityDescription,
          path: PATHS.home,
        })}
      />

      {/* ---------------------------------------------------------------- */}
      {/* 1. HERO — audience, outcome, channel, price, action.             */}
      {/* ---------------------------------------------------------------- */}
      <div className="tf-hero">
        <div aria-hidden="true" className="tf-backdrop">
          <div className="tf-aurora" />
          <div className="tf-dots" />
          <PawTrail className="bottom-2 right-0 hidden h-20 w-[46%] text-tf-brown lg:block" />
        </div>
      <Section className="pt-8 pb-12 sm:pt-12 sm:pb-14">
        {/* Three cells. On a phone they stack in DOM order: headline, then the
            video, then the call to action and the trust pills, so the first
            screen is the claim and the first swipe is the proof. On desktop the
            video sits to the right of both text cells. The hero animates in
            with CSS alone, so it does not wait for JavaScript. */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:grid-rows-[auto_auto] lg:gap-x-16 lg:gap-y-6">
          <div className="lg:col-start-1 lg:row-start-1">
            <Eyebrow className="tf-rise">For grooming businesses only</Eyebrow>
            <h1 className="mt-4 font-tf-display text-[2.15rem] font-bold leading-[1.05] tracking-[-0.02em] text-tf-ink sm:text-6xl lg:text-[3.6rem]">
              {h1Lead.map((w, i) => (
                <span key={w}>
                  <span className="tf-word" style={{ "--i": i + 1 } as React.CSSProperties}>
                    {w}
                  </span>{" "}
                </span>
              ))}
              <span className="tf-word tf-accent tf-swoosh" style={{ "--i": h1Lead.length + 1 } as React.CSSProperties}>
                that gets you found.
                <svg className="tf-swoosh-line" viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M3 9 C 70 1, 190 1, 297 6" pathLength={1} />
                </svg>
              </span>
            </h1>
            <p
              className="tf-rise mt-6 max-w-2xl text-base leading-relaxed text-tf-ink-soft sm:text-lg"
              style={{ "--i": 6 } as React.CSSProperties}
            >
              Someone in your town searches <em>dog groomer near me</em>. Three businesses show up on the
              map. One gets the call. We make that business you.
            </p>
          </div>

          {/* The walkthrough video is the hero visual: the first thing a visitor
              sees after the headline answers "what do you actually do?". The
              chip on its corner turns through one measured result per client
              and links down to the reports. */}
          <div
            className="tf-rise lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-center"
            style={{ "--i": 4 } as React.CSSProperties}
          >
            <figure className="relative m-0">
              <div className="tf-halo tf-halo-glow rounded-2xl">
                <ExplainerVideo location="home_hero" />
              </div>
              {headlineResult ? <HeroResultChip /> : null}
              <figcaption className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-tf-ink-soft">
                <span className="tf-caps text-xs text-tf-brown">Watch · {explainerVideo.durationLabel}</span>
                <span>Exactly what we do, start to finish.</span>
                <Link
                  href={videoPath("how-tongfluence-works")}
                  className="inline-block py-1 font-medium text-tf-brown-dark underline underline-offset-4"
                >
                  Watch the full video
                </Link>
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-start-1 lg:row-start-2">
            <div className="tf-rise flex flex-col gap-3 sm:flex-row" style={{ "--i": 8 } as React.CSSProperties}>
              <BookCallButton location="hero" className="tf-pulse" />
              <SecondaryCTA href={PATHS.testimonials} label="See client results" location="hero" />
            </div>
            <TrustPills className="mt-6" />
          </div>
        </div>
      </Section>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* 2a. RESULTS FIRST — four measured figures, straight under the hero. */}
      {/* ---------------------------------------------------------------- */}
      {headlineResult ? <ResultsRail /> : null}

      {/* ---------------------------------------------------------------- */}
      {/* 2b. THE MEASURED RESULT                                           */}
      {/* ---------------------------------------------------------------- */}
      {headlineResult ? (
        <Section width="narrow" className="pt-14 pb-16" labelledBy="measured">
          <Reveal>
            <SectionHeading
              eyebrow="Measured"
              id="measured"
              title="What the work did,"
              accent="client by client."
              intro="Calls, profile actions and booking clicks. Each one has its period and where the number came from."
            />
          </Reveal>
          <div className="mt-8">
            <MeasuredResults location="home_measured" />
          </div>
        </Section>
      ) : null}

      {/* ---------------------------------------------------------------- */}
      {/* 2c. WHAT CLIENTS SAY                                              */}
      {/* ---------------------------------------------------------------- */}
      <Section className="pb-16" labelledBy="testimonials">
        <Reveal>
          <SectionHeading
            eyebrow="What clients say"
            id="testimonials"
            title="In their own words,"
            accent="from their messages."
            intro="Word for word, from their emails and texts."
          />
        </Reveal>
        <div className="mt-8">
          <Testimonials />
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <BookCallButton location="home_testimonials" />
          <SecondaryCTA href={PATHS.testimonials} label="All testimonials, with the originals" location="home_testimonials" />
        </div>
      </Section>

      {/* ---------------------------------------------------------------- */}
      {/* 2d. WHAT THE PRICE COVERS, with the client-groomed dogs on desktop. */}
      {/* ---------------------------------------------------------------- */}
      <Section className="pb-16" as="div">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start">
          <Reveal className="tf-glow rounded-2xl border border-tf-border bg-tf-card p-6 sm:p-7" delay={60}>
            <h2 id="hero-included" className="font-tf-display text-xl font-bold text-tf-ink">
              What {offer.priceLine} covers
            </h2>
            <p className="mt-1 text-sm text-tf-ink-soft">
              One price, one bill. No setup fee. No build fee. No charge for pages we add later.
            </p>
            <ol className="mt-6 grid gap-5 sm:grid-cols-2">
              {offer.inclusions.map((item, i) => {
                const Icon = systemIcons[i];
                return (
                  <li key={item.number} className="flex gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-tf-brown-dark to-tf-copper text-white shadow-sm">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold leading-snug text-tf-ink">{item.title}</p>
                      <Link
                        href={item.href}
                        className="mt-0.5 inline-block py-1.5 text-xs text-tf-ink-soft underline underline-offset-4 hover:text-tf-brown-dark"
                      >
                        {item.linkLabel}
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ol>
            <div className="mt-6 flex flex-col gap-3 border-t border-tf-border pt-6 sm:flex-row sm:items-center">
              <BookCallButton location="home_offer" className="shrink-0 whitespace-nowrap" />
              <p className="text-sm text-tf-ink-soft">Fifteen minutes. We open your profile and your site on the call.</p>
            </div>
          </Reveal>

          {/* Real dogs, groomed by real clients. Desktop only: on a phone the
              proof above matters more than a photo, and the dog strip further
              down carries the photos there. */}
          <Reveal className="tf-reveal-photo hidden lg:block" delay={120}>
            <figure className="relative m-0">
              <Image
                src={heroDogPhoto.src}
                alt={heroDogPhoto.alt}
                width={heroDogPhoto.width}
                height={heroDogPhoto.height}
                sizes="(min-width: 1024px) 34vw, 0px"
                className="aspect-[4/3] h-auto w-full rounded-2xl border border-tf-border object-cover object-top"
              />
              <div className="absolute -bottom-5 -left-4 w-32 -rotate-3 overflow-hidden rounded-xl border-4 border-white shadow-lg">
                <Image
                  src={heroDetailPhoto.square}
                  alt={heroDetailPhoto.alt}
                  width={560}
                  height={560}
                  sizes="8rem"
                  className="aspect-square h-auto w-full object-cover"
                />
              </div>
              <figcaption className="mt-8 pl-32 text-xs text-tf-ink-soft">
                Groomed at {heroDogPhoto.credit}. Real client photos on every page. No stock photos.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </Section>

      {/* ---------------------------------------------------------------- */}
      {/* 3. THE CLIENTS — names and markets, then their dogs.              */}
      {/* ---------------------------------------------------------------- */}
      <Section className="pb-14">
        <ProofStrip />
      </Section>

      <Section className="pb-16" as="div">
        <Reveal>
          <p className="tf-caps flex items-center gap-3 text-xs text-tf-brown">
            <span aria-hidden="true" className="tf-rule block h-px w-5 bg-current" />
            Groomed by our clients
          </p>
          <div className="mt-4">
            <DogStrip />
          </div>
          <p className="mt-3 text-xs text-tf-ink-soft">
            Real dogs from Bark and Bork Mobile Pet Spa and Pampered Puppies. No stock photos, anywhere.
          </p>
        </Reveal>
      </Section>

      {/* ---------------------------------------------------------------- */}
      {/* 4. WHY GROOMERS SPECIFICALLY                                      */}
      {/* ---------------------------------------------------------------- */}
      <Section className="py-16 sm:py-20" labelledBy="specialised" band="dark">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Why only groomers"
                id="specialised"
                title="A general agency starts from zero."
                accent={`We start with ${buildStats.siteCount} grooming sites behind us.`}
                intro={
                  <>
                    The page layout, the profile checklist and the review system already exist. That is why
                    the work costs ${offer.priceNumeric} a month, not four times that.
                  </>
                }
              />
            </Reveal>
            <ul className="mt-6 flex flex-wrap gap-2">
              {audienceTypes.map((a, i) => {
                const Icon = audienceIcons[i];
                return (
                  <Reveal
                    as="li"
                    key={a.title}
                    delay={i * 70}
                    className="tf-pill inline-flex items-center gap-2 rounded-full border border-tf-border bg-white px-4 py-2 text-sm font-semibold text-tf-ink"
                  >
                    <Icon className="h-4 w-4 text-tf-brown-dark" />
                    {a.title}
                  </Reveal>
                );
              })}
            </ul>
          </div>

          <Reveal className="tf-glow rounded-2xl border border-tf-border bg-tf-card p-6 backdrop-blur-sm sm:p-7" delay={100}>
            <h3 className="font-tf-display text-lg font-bold text-tf-ink">The difference, concretely</h3>
            <ul className="mt-5 space-y-5">
              {specialisation.map((row) => (
                <li key={row.generic} className="grid gap-2 border-b border-tf-border pb-5 last:border-0 last:pb-0">
                  <p className="flex items-start gap-2.5 text-sm text-tf-ink-soft">
                    <CrossIcon className="mt-0.5 h-4 w-4 shrink-0 text-tf-ink-soft" />
                    <span>
                      <span className="font-medium text-tf-ink-soft">A general agency: </span>
                      {row.generic}
                    </span>
                  </p>
                  <p className="flex items-start gap-2.5 text-sm text-tf-ink">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-tf-brown-dark" />
                    <span>
                      <span className="font-semibold">Us: </span>
                      {row.specific}
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      {/* ---------------------------------------------------------------- */}
      {/* 5. HOW IT WORKS                                                   */}
      {/* ---------------------------------------------------------------- */}
      <Section className="py-16" labelledBy="how">
        <Reveal>
          <SectionHeading eyebrow="How it works" id="how" title="What the first month" accent="actually looks like." />
        </Reveal>
        {/* Four numbered steps. On desktop a line draws from each node to the
            next as the row comes into view. */}
        <ol className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorks.map((s, i) => (
            <Reveal as="li" key={s.step} delay={i * 140} className="tf-step relative">
              <span className="tf-step-node font-tf-display" aria-hidden="true">
                {i + 1}
              </span>
              <div className="tf-glow mt-5 h-[calc(100%-3.75rem)] rounded-xl border border-tf-border bg-tf-card p-5">
                <p className="tf-caps text-xs text-tf-brown">{s.step}</p>
                <h3 className="mt-2 font-semibold text-tf-ink">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-tf-ink-soft">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
        <Reveal
          delay={200}
          className="tf-glow mt-10 flex flex-col items-start gap-4 rounded-2xl border border-tf-border bg-tf-card p-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p className="font-tf-display text-lg font-bold text-tf-ink">Want to know what week one would fix for you?</p>
            <p className="mt-1 text-sm text-tf-ink-soft">
              A short call. We open your Google profile and your site while you are on the line.
            </p>
          </div>
          <BookCallButton location="home_how_it_works" className="shrink-0" />
        </Reveal>
      </Section>

      {/* ---------------------------------------------------------------- */}
      {/* 6. CASE STUDIES                                                   */}
      {/* ---------------------------------------------------------------- */}
      <Section className="py-14" labelledBy="work">
        <Reveal>
          <SectionHeading
            eyebrow="The work"
            id="work"
            title="Real grooming builds,"
            accent="broken down."
            intro="What each business had, what was wrong, and exactly what we built."
          />
        </Reveal>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {caseStudyBuilds.map((b, i) => (
            <Reveal as="li" key={b.slug} delay={i * 90}>
              <CaseStudyCard build={b} location="home_case_studies" />
            </Reveal>
          ))}
        </ul>
        <div className="mt-8">
          <SecondaryCTA href={PATHS.caseStudies} label="See all builds" location="home_case_studies" variant="quiet" />
        </div>
      </Section>

      {/* ---------------------------------------------------------------- */}
      {/* 7. THE OFFER                                                      */}
      {/* ---------------------------------------------------------------- */}
      <Section className="py-14" labelledBy="pricing-heading" id="pricing">
        <Reveal>
          <SectionHeading
            eyebrow="Pricing"
            id="pricing-heading"
            title="Everything above,"
            accent={`${offer.priceLine}.`}
            intro="One price, one bill, no tiers."
          />
        </Reveal>
        <PricingCard location="home" className="mt-8" />
      </Section>

      {/* ---------------------------------------------------------------- */}
      {/* 7b. FREE GUIDES — one descriptive link from the homepage to each     */}
      {/* guide that Search Console shows just off page one.                */}
      {/* ---------------------------------------------------------------- */}
      <Section className="py-14" labelledBy="guides">
        <Reveal>
          <SectionHeading
            eyebrow="Free guides"
            id="guides"
            title="Rather do it yourself?"
            accent="Start here."
            intro="Written from the grooming sites we have built. Nothing is held back to make you call."
          />
        </Reveal>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {homeGuides.map((g, i) => (
            <Reveal as="li" key={g.href} delay={i * 70}>
              <Link
                href={g.href}
                className="tf-glow tf-lift group flex h-full flex-col rounded-xl border border-tf-border bg-tf-card p-5 hover:border-tf-brown"
              >
                <span className="tf-caps text-xs text-tf-brown">{g.kind}</span>
                <span className="mt-2 font-tf-display text-lg font-bold leading-snug text-tf-ink">{g.label}</span>
                <span className="mt-1.5 flex-1 text-sm leading-relaxed text-tf-ink-soft">{g.note}</span>
                <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-tf-brown-dark">
                  Read it
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* ---------------------------------------------------------------- */}
      {/* 8. FAQ                                                            */}
      {/* ---------------------------------------------------------------- */}
      <Section width="narrow" className="py-14">
        <FaqBlock
          items={homeFaqs}
          intro={
            <>
              Video answers to the questions groomers ask most, plus the rest, are on{" "}
              <Link href={PATHS.faq} className="font-medium text-tf-brown-dark underline underline-offset-4">
                the FAQ page
              </Link>
              .
            </>
          }
        />
      </Section>

      {/* ---------------------------------------------------------------- */}
      {/* 9. FINAL CTA                                                      */}
      {/* ---------------------------------------------------------------- */}
      <Section className="py-14">
        <CtaBand location="home_footer" />
      </Section>
    </>
  );
}
