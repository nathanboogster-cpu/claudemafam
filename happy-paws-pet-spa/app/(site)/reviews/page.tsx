import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { PATHS, business, googleRating, reviews, servicePath } from "@/lib/site-data";
import { ClosingBand } from "@/components/ClosingBand";
import { RatingPanel, ReviewTopics } from "@/components/GoogleRating";
import { PageHero } from "@/components/PageHero";
import { PhotoMarquee } from "@/components/PhotoMarquee";
import { QuickAnswer } from "@/components/QuickAnswer";
import { ReviewCards } from "@/components/ReviewCards";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata = pageMetadata({
  title: "Happy Paws Pet Spa Reviews | Lakeland, FL Groomer",
  exactTitle: true,
  description:
    "Happy Paws Pet Spa in Lakeland, FL is rated 4.6 stars from 311 Google reviews. See what owners mention most and read every review on Google.",
  path: PATHS.reviews,
});

const container = "mx-auto max-w-7xl px-4 sm:px-6";
const link = "font-semibold text-denim underline decoration-denim/40 underline-offset-4 hover:decoration-denim";

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Reviews", path: PATHS.reviews }]}
        eyebrow="Reviews"
        title="Happy Paws Pet Spa Reviews"
        sub={`${googleRating.rating} stars from ${googleRating.count} Google reviews, as of ${googleRating.asOfLabel}.`}
        location="reviews"
      />

      <section className={`${container} py-12 sm:py-14`}>
        <QuickAnswer
          question="Is Happy Paws Pet Spa a good groomer?"
          answer={`${business.name} in Lakeland, FL has a ${googleRating.rating}-star rating from ${googleRating.count} reviews on Google (${googleRating.asOfLabel}). The topics reviewers mention most are cat grooming, Yorkie cuts, lion cuts and senior dog grooming. Every review can be read on the salon's Google listing.`}
        />
      </section>

      <section className={`${container} grid gap-6 pb-16 sm:pb-20 lg:grid-cols-[minmax(0,22rem)_1fr]`}>
        <RatingPanel />
        <ReviewTopics />
      </section>

      {reviews.length > 0 && (
        <section className="bg-paper">
          <div className={`${container} py-16 sm:py-20`}>
            <ReviewCards limit={12} heading="In owners' own words" />
          </div>
        </section>
      )}

      <section className="bg-paper">
        <div className={`${container} grid gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <SectionHeading eyebrow="Where these numbers come from" title="Read them at the source" />
            <div className="mt-6 space-y-4 text-lg text-ink-soft">
              <p>
                The rating and the review count on this page are the ones Google shows on our listing. We update them here by hand, so the listing
                itself is always the most current.
              </p>
              <p>
                Reviews on Google are written by customers and we can&apos;t edit them. That&apos;s the point: you get the full picture, including
                the occasional visit that didn&apos;t go the way we wanted.
              </p>
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Been in recently?" title="Tell other owners how it went" />
            <div className="mt-6 space-y-4 text-lg text-ink-soft">
              <p>
                A short, honest review helps the next owner decide. Mention what your pet had done, for example a{" "}
                <Link href={servicePath("dog-grooming")} className={link}>full dog groom</Link>, a{" "}
                <Link href={servicePath("doodle-poodle-grooming")} className={link}>doodle groom</Link> or a{" "}
                <Link href={servicePath("cat-grooming")} className={link}>cat lion cut</Link>.
              </p>
              <p>
                <a href={business.reviewUrl} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center justify-center rounded-full bg-amber px-6 font-bold text-ink shadow-[0_6px_0_0_var(--color-amber-deep)] hover:translate-y-0.5 hover:shadow-[0_3px_0_0_var(--color-amber-deep)]">
                  Write a Google review
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <PhotoMarquee slugs={["yorkie-cut-pink-bow", "white-persian-cat-groomed", "tuxedo-cat-dragon-cut", "white-doodle-teddy-bear-cut", "westie-smiling-bandana", "long-haired-cat-after-groom", "pomeranian-mix-flag-bandana", "apricot-poodle-mix-bow-tie"]} />

      <ClosingBand title="See for yourself" text={`Book a groom and judge the result. Call ${business.phoneDisplay} or text ${business.textDisplay}.`} location="reviews_closing" />
    </>
  );
}
