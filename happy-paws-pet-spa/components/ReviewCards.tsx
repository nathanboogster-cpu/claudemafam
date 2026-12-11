import { business, googleRating, PATHS, reviews, type Review } from "@/lib/site-data";
import Link from "next/link";
import { Stars } from "./GoogleRating";

// Real Google reviews, word for word, from the `reviews` list in
// lib/site-data.ts. While that list is empty this shows the rating as Google
// reports it and sends people to read the reviews at the source. Nothing is
// paraphrased or made up to fill the space.
export function ReviewCards({ topic, limit = 3, heading = "What owners say" }: { topic?: Review["topic"]; limit?: number; heading?: string }) {
  const matching = topic ? reviews.filter((r) => r.topic === topic) : reviews;
  const shown = (matching.length ? matching : reviews).slice(0, limit);

  return (
    <section aria-labelledby="owner-reviews">
      <h2 id="owner-reviews" className="text-3xl font-semibold text-ink">{heading}</h2>
      <div className="bone-rule mt-4" aria-hidden />
      {shown.length > 0 ? (
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {shown.map((r) => (
            <li key={`${r.name}-${r.date}`} className="reveal flex flex-col rounded-3xl border border-line bg-paper p-6">
              <span className="flex text-amber" role="img" aria-label="5 out of 5 stars">★★★★★</span>
              <blockquote className="mt-3 flex-1 text-ink">“{r.text}”</blockquote>
              <p className="mt-4 text-sm font-semibold text-ink-soft">
                {r.name}, Google review, {r.date}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <div className="reveal mt-8 flex flex-col gap-5 rounded-3xl border border-line bg-paper p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-display text-5xl font-semibold tabular-nums text-ink">{googleRating.rating}</span>
              <Stars className="h-7 w-7" />
            </div>
            <p className="mt-2 text-ink-soft">
              {googleRating.count} owners have reviewed {business.name} on Google ({googleRating.asOfLabel}).
            </p>
          </div>
          <div className="flex flex-col gap-2.5 sm:items-end">
            <a href={business.mapsUrl} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center justify-center rounded-full bg-denim px-6 font-bold text-white hover:bg-denim-deep">
              Read the reviews on Google
            </a>
            <Link href={PATHS.reviews} className="font-semibold text-denim underline underline-offset-4">
              About our reviews
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}
