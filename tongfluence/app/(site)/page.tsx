import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { PATHS, offer, faqs, audienceTypes, business, explainerVideo, headlineResult, resourcePath } from "@/lib/site-data";
import { blogPath } from "@/lib/blog-posts";
import { JsonLd, faqSchema, serviceSchema, videoSchema } from "@/lib/schema";
import { Section, SectionHeading } from "@/components/Section";
import { BookCallButton, SecondaryCTA } from "@/components/CTAButton";
import { ProofStrip } from "@/components/ProofStrip";
import { MeasuredResults } from "@/components/MeasuredResults";
import { ResultsRail } from "@/components/ResultsRail";
import { HeroResultChip } from "@/components/HeroResultChip";
import { PawTrail } from "@/components/PawTrail";
import { Testimonials } from "@/components/Testimonials";
import { TestimonialVideo } from "@/components/TestimonialVideo";
import { DogStrip } from "@/components/DogStrip";
import { videoPath } from "@/lib/videos";
import { Reveal } from "@/components/Reveal";
import { ExplainerVideo } from "@/components/ExplainerVideo";
import { PricingCard } from "@/components/PricingCard";
import { FaqBlock } from "@/components/FaqBlock";
import { CtaBand } from "@/components/CtaBand";
import { MapPinIcon, CheckIcon, CrossIcon, ScissorsIcon, GlobeIcon, PawIcon } from "@/components/icons";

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

const audienceIcons = [MapPinIcon, GlobeIcon, ScissorsIcon, PawIcon];

// The terms, said once under the hero button so nobody has to hunt for them.
const heroTerms = ["No contract", "Cancel anytime", "No setup fee", offer.exclusivity.replace(/\.$/, "")];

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

// Three steps, in the order a groomer lives them. The first one is the only
// thing this page asks for.
const howItWorks = [
  {
    step: "Today",
    title: "Book a quick call",
    body: "We pull up your Google profile and your site, and show you what we'd change first.",
  },
  {
    step: "Weeks 1–3",
    title: "We build it for you",
    body: "Your Google profile first, then your new website. You keep grooming.",
  },
  {
    step: "Every month",
    title: "We keep making it better",
    body: "We look at what dog owners searched to find you, and fix the biggest gap.",
  },
];

// The H1's main line rises in one word at a time. The words are plain text in
// the HTML, in order, so the heading reads the same to a crawler or a screen
// reader.
const h1Lead = ["More", "booked", "grooming", "appointments"];

// One in-body link from the homepage to each guide that Search Console shows
// between positions 4 and 25 (Sept–Nov 2026), in order of impressions. They
// sit at the foot of the page, under the last call to action, so they are
// there for Google and for a reader who is not ready, without standing
// between anyone and the booking button.
const homeGuides = [
  { href: resourcePath("dog-grooming-seo-keywords"), label: "Dog grooming keywords: what pet owners search for" },
  { href: blogPath("dog-grooming-marketing-ideas"), label: "17 dog grooming marketing and advertising ideas" },
  { href: resourcePath("dog-grooming-website-examples"), label: "Dog grooming website examples" },
  { href: resourcePath("how-to-rank-dog-grooming-business-on-google"), label: "How to rank a dog grooming business on Google" },
  { href: blogPath("dog-groomer-marketing-cost"), label: "What dog groomer marketing costs" },
  { href: blogPath("how-to-get-more-dog-grooming-appointments"), label: "How to get more dog grooming appointments" },
];

const specialisation = [
  {
    generic: "Asks you what a full groom is",
    specific: "Knows a full groom, a bath and tidy and a deshed are three different searches",
  },
  {
    generic: "Builds one page called “Services”",
    specific: "Builds a page for each service, because that is how dog owners search",
  },
  {
    generic: "Puts a street address on a mobile groomer’s site",
    specific: "Lists your service areas, the way a mobile groomer should",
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
      {/* 1. HERO — who it is for, what they get, the price, one action.   */}
      {/* ---------------------------------------------------------------- */}
      <div className="tf-hero">
        <div aria-hidden="true" className="tf-backdrop">
          <div className="tf-aurora" />
          <div className="tf-dots" />
          <PawTrail className="bottom-2 right-0 hidden h-20 w-[46%] text-tf-brown lg:block" />
        </div>
      <Section className="pt-8 pb-12 sm:pt-12 sm:pb-14">
        {/* Three cells. On a phone they stack in DOM order: headline, then the
            video, then the button and the terms. On desktop the video sits to
            the right of both text cells. The hero animates in with CSS alone,
            so it does not wait for JavaScript. */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:grid-rows-[auto_auto] lg:gap-x-16 lg:gap-y-6">
          <div className="lg:col-start-1 lg:row-start-1">
            {/* The small first line is part of the H1, so the page still says
                what Tongfluence is in its main heading while the big line
                says what a groomer gets. */}
            <h1 className="font-tf-display font-bold text-tf-ink">
              <span className="tf-rise tf-caps flex items-center gap-3 text-xs font-semibold text-tf-brown">
                <span aria-hidden="true" className="tf-rule block h-px w-5 shrink-0 bg-current" />
                The dog grooming marketing agency
              </span>{" "}
              <span className="mt-4 block text-[2.15rem] leading-[1.05] tracking-[-0.02em] sm:text-6xl lg:text-[3.6rem]">
                {h1Lead.map((w, i) => (
                  <span key={w}>
                    <span className="tf-word" style={{ "--i": i + 1 } as React.CSSProperties}>
                      {w}
                    </span>{" "}
                  </span>
                ))}
                <span className="tf-word tf-accent tf-swoosh" style={{ "--i": h1Lead.length + 1 } as React.CSSProperties}>
                  from Google.
                  <svg className="tf-swoosh-line" viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M3 9 C 70 1, 190 1, 297 6" pathLength={1} />
                  </svg>
                </span>
              </span>
            </h1>
            <p
              className="tf-rise mt-6 max-w-2xl text-base leading-relaxed text-tf-ink-soft sm:text-lg"
              style={{ "--i": 6 } as React.CSSProperties}
            >
              We help dog groomers show up higher on Google Maps, so more local dog owners find you and
              book. Your website, your Google profile and your reviews, all done for you.
            </p>
            <p
              className="tf-rise mt-4 font-tf-display text-xl font-bold text-tf-ink sm:text-2xl"
              style={{ "--i": 7 } as React.CSSProperties}
            >
              {offer.priceLine}. <span className="tf-accent">That&rsquo;s the whole price.</span>
            </p>
          </div>

          {/* The walkthrough video is the hero visual. The chip on its corner
              turns through one measured result per client. */}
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
                <Link
                  href={videoPath("how-tongfluence-works")}
                  className="inline-block py-1 font-medium text-tf-brown-dark underline underline-offset-4"
                >
                  How it works, start to finish
                </Link>
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-start-1 lg:row-start-2">
            <div className="tf-rise flex flex-col gap-3 sm:flex-row" style={{ "--i": 8 } as React.CSSProperties}>
              <BookCallButton location="hero" className="tf-pulse" />
              <SecondaryCTA href={PATHS.testimonials} label="See client results" location="hero" />
            </div>
            <ul
              className="tf-rise mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-tf-ink"
              style={{ "--i": 9 } as React.CSSProperties}
            >
              {heroTerms.map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5">
                  <CheckIcon className="h-4 w-4 text-tf-brown-dark" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* 2. RESULTS — four measured figures, straight under the hero.      */}
      {/* ---------------------------------------------------------------- */}
      {headlineResult ? <ResultsRail /> : null}

      {/* ---------------------------------------------------------------- */}
      {/* 3. WHAT GROOMERS SAY — the video, then their messages.            */}
      {/* ---------------------------------------------------------------- */}
      <Section className="pt-14 pb-16" labelledBy="testimonials">
        <Reveal>
          <SectionHeading eyebrow="What clients say" id="testimonials" title="Groomers," accent="in their own words." />
        </Reveal>
        <div className="mx-auto mt-8 max-w-3xl">
          <TestimonialVideo location="home_testimonials" />
        </div>
        <div className="mt-10">
          <Testimonials />
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <BookCallButton location="home_testimonials" />
          <SecondaryCTA href={PATHS.testimonials} label="All testimonials" location="home_testimonials" />
        </div>
      </Section>

      {/* ---------------------------------------------------------------- */}
      {/* 4. THE REPORTS behind the numbers.                                */}
      {/* ---------------------------------------------------------------- */}
      {headlineResult ? (
        <Section width="narrow" className="pb-16" labelledBy="measured">
          <Reveal>
            <SectionHeading eyebrow="Measured" id="measured" title="The numbers," accent="straight from Google." />
          </Reveal>
          <div className="mt-8">
            <MeasuredResults location="home_measured" />
          </div>
        </Section>
      ) : null}

      {/* ---------------------------------------------------------------- */}
      {/* 5. THE OFFER — said once, in full.                                */}
      {/* ---------------------------------------------------------------- */}
      <Section className="pb-16" labelledBy="pricing-heading" id="pricing">
        <Reveal>
          <SectionHeading
            eyebrow="The offer"
            id="pricing-heading"
            title="Everything you need to get found."
            accent={`${offer.priceLine}.`}
          />
        </Reveal>
        <PricingCard location="home" className="mt-8" />
      </Section>

      {/* ---------------------------------------------------------------- */}
      {/* 6. HOW IT WORKS — three steps.                                    */}
      {/* ---------------------------------------------------------------- */}
      <Section className="pb-16" labelledBy="how">
        <Reveal>
          <SectionHeading eyebrow="How it works" id="how" title="Three steps." accent="You only do the first one." />
        </Reveal>
        <ol className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-3">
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
        <div className="mt-8">
          <BookCallButton location="home_how_it_works" />
        </div>
      </Section>

      {/* ---------------------------------------------------------------- */}
      {/* 7. WHY GROOMERS ONLY                                              */}
      {/* ---------------------------------------------------------------- */}
      <Section className="py-16 sm:py-20" labelledBy="specialised" band="dark">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Why only groomers"
                id="specialised"
                title="We only work with groomers."
                accent="So we already know your business."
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
            <ul className="space-y-5">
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
      {/* 8. THE CLIENTS — names and markets, then their dogs.              */}
      {/* ---------------------------------------------------------------- */}
      <Section className="pt-16 pb-16">
        <ProofStrip />
        <Reveal className="mt-8">
          <DogStrip />
          <p className="mt-3 text-xs text-tf-ink-soft">Real dogs, groomed by our clients. No stock photos.</p>
        </Reveal>
      </Section>

      {/* ---------------------------------------------------------------- */}
      {/* 9. FAQ                                                            */}
      {/* ---------------------------------------------------------------- */}
      <Section width="narrow" className="pb-14">
        <FaqBlock
          items={homeFaqs}
          intro={
            <>
              More answers, on video, are on{" "}
              <Link href={PATHS.faq} className="font-medium text-tf-brown-dark underline underline-offset-4">
                the FAQ page
              </Link>
              .
            </>
          }
        />
      </Section>

      {/* ---------------------------------------------------------------- */}
      {/* 10. FINAL CTA                                                     */}
      {/* ---------------------------------------------------------------- */}
      <Section className="py-14">
        <CtaBand location="home_footer" />
      </Section>

      {/* ---------------------------------------------------------------- */}
      {/* 11. FREE GUIDES — under the last call to action, on purpose.      */}
      {/* ---------------------------------------------------------------- */}
      <Section className="pb-14" labelledBy="guides">
        <h2 id="guides" className="tf-caps text-xs text-tf-brown">
          Free guides for groomers
        </h2>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
          {homeGuides.map((g) => (
            <li key={g.href}>
              <Link
                href={g.href}
                className="inline-block py-2 font-medium text-tf-brown-dark underline underline-offset-4 hover:text-tf-brown-darker"
              >
                {g.label}
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
