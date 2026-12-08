import Image from "next/image";
import type { DogPhoto } from "@/lib/dog-photos";
import { Section, Eyebrow } from "./Section";
import { TrustPills } from "./TrustPills";
import { Reveal } from "./Reveal";
import { BookCallButton, SecondaryCTA } from "./CTAButton";

// The top of every commercial and resource page: the H1 that matches the
// page's search intent, a one-paragraph statement of what the page answers,
// and the above-the-fold CTA.
export function PageHero({
  eyebrow,
  title,
  accent,
  intro,
  location,
  primaryLabel = "Book a call",
  secondary,
  meta,
  image,
  media,
  pills = false,
}: {
  eyebrow: string;
  title: string;
  /** Closing words set in the tan accent. */
  accent?: string;
  intro: React.ReactNode;
  location: string;
  primaryLabel?: string;
  secondary?: { href: string; label: string };
  meta?: React.ReactNode;
  /** A client-groomed dog beside the copy, credited to the business. */
  image?: DogPhoto;
  /** A video or other proof: beside the copy on desktop, under the H1 on a phone. Wins over `image`. */
  media?: React.ReactNode;
  /** Show the compact trust pills under the intro. */
  pills?: boolean;
}) {
  const head = (
    <>
      <Eyebrow className="tf-rise">{eyebrow}</Eyebrow>
      <h1
        className="tf-rise mt-4 font-tf-display text-[2rem] font-bold leading-[1.1] tracking-[-0.02em] text-tf-ink sm:text-5xl lg:text-[3.4rem]"
        style={{ "--i": 1 } as React.CSSProperties}
      >
        {title}
        {accent ? <span className="tf-accent"> {accent}</span> : null}
      </h1>
    </>
  );

  const body = (
    <>
      <div className="tf-rise mt-5 text-lg leading-relaxed text-tf-ink-soft" style={{ "--i": 2 } as React.CSSProperties}>
        {intro}
      </div>
      {meta ? <div className="mt-5 text-sm text-tf-ink-soft">{meta}</div> : null}
      <div className="tf-rise mt-8 flex flex-col gap-3 sm:flex-row" style={{ "--i": 3 } as React.CSSProperties}>
        <BookCallButton location={location} label={primaryLabel} />
        {secondary ? <SecondaryCTA href={secondary.href} label={secondary.label} location={location} /> : null}
      </div>
      {pills ? <TrustPills variant="compact" className="mt-7" /> : null}
    </>
  );

  return (
    <div className="tf-hero tf-hero-soft">
      <div aria-hidden="true" className="tf-backdrop">
        <div className="tf-aurora" />
        <div className="tf-dots" />
      </div>
      <Section className="pt-6 pb-10 sm:pt-8">
        {media ? (
          // On a phone the media sits straight under the H1, above the intro
          // and buttons. From lg up it takes the right column, centred against
          // the copy.
          <div className="grid lg:grid-cols-2 lg:gap-x-12">
            <div className="lg:col-start-1 lg:row-start-1 lg:self-end">{head}</div>
            <div
              className="tf-rise mt-6 min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:self-center"
              style={{ "--i": 2 } as React.CSSProperties}
            >
              {media}
            </div>
            <div className="lg:col-start-1 lg:row-start-2">{body}</div>
          </div>
        ) : (
          <div className={image ? "grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-center lg:gap-14" : ""}>
            <div className="max-w-3xl">
              {head}
              {body}
            </div>
            {image ? (
              <Reveal className="tf-reveal-photo hidden lg:block" delay={120}>
                <figure className="m-0">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes="20rem"
                    priority
                    className="aspect-[4/5] h-auto w-full rounded-2xl border border-tf-border object-cover"
                  />
                  <figcaption className="mt-2 text-xs text-tf-ink-soft">Groomed at {image.credit}.</figcaption>
                </figure>
              </Reveal>
            ) : null}
          </div>
        )}
      </Section>
    </div>
  );
}
