import Link from "next/link";
import { business, googleRating, PATHS } from "@/lib/site-data";
import { StarIcon } from "./icons";

// Five stars filled to the rating: 4.6 of 5 is 92% of the row.
export function Stars({ className = "h-5 w-5" }: { className?: string }) {
  const pct = (googleRating.rating / 5) * 100;
  return (
    <span className="relative inline-flex" role="img" aria-label={`${googleRating.rating} out of 5 stars`}>
      <span className="flex text-ink/15">
        {[0, 1, 2, 3, 4].map((i) => (
          <StarIcon key={i} className={className} />
        ))}
      </span>
      <span className="absolute inset-0 flex overflow-hidden text-amber" style={{ width: `${pct}%` }}>
        {[0, 1, 2, 3, 4].map((i) => (
          <StarIcon key={i} className={`${className} shrink-0`} />
        ))}
      </span>
    </span>
  );
}

/** The small badge used in heroes: ★ 4.6 on Google · 311 reviews. */
export function GoogleBadge({ onDark = false, className = "" }: { onDark?: boolean; className?: string }) {
  return (
    <Link
      href={PATHS.reviews}
      className={`inline-flex min-h-11 items-center gap-2.5 rounded-full px-4 py-2 text-sm font-bold ${
        onDark ? "bg-white/10 text-white ring-1 ring-white/25 hover:bg-white/15" : "bg-paper text-ink shadow-sm ring-1 ring-line hover:ring-denim"
      } ${className}`}
    >
      <Stars className="h-4 w-4" />
      <span>
        {googleRating.rating} on Google · {googleRating.count} reviews
      </span>
    </Link>
  );
}

// The headline figure, the star row and the count, with the date the numbers
// were read off the listing. Visible text only: no rating schema.
export function RatingPanel() {
  return (
    <div className="reveal rounded-3xl border border-line bg-paper p-6 text-center sm:p-8">
      <p className="text-sm font-bold uppercase tracking-[0.16em] text-denim">Google rating</p>
      <p className="mt-2 font-display text-7xl font-semibold leading-none tabular-nums text-ink">{googleRating.rating}</p>
      <div className="mt-3 flex justify-center">
        <Stars className="h-8 w-8" />
      </div>
      <p className="mt-3 text-lg font-semibold text-ink">from {googleRating.count} Google reviews</p>
      <p className="mt-1 text-sm text-ink-soft">As shown on our Google listing, {googleRating.asOfLabel}.</p>
      <div className="mt-5 flex flex-col gap-2.5">
        <a href={business.mapsUrl} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center justify-center rounded-full bg-denim px-5 font-bold text-white hover:bg-denim-deep">
          Read the reviews on Google
        </a>
        <a href={business.reviewUrl} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-denim px-5 font-bold text-denim hover:bg-sky">
          Leave us a review
        </a>
      </div>
    </div>
  );
}

// "Review topics" as Google lists them on the profile, with the number of
// reviews that mention each. Ranked bars, one hue, the count at the tip.
export function ReviewTopics() {
  const max = Math.max(...googleRating.topics.map((t) => t.mentions));
  return (
    <figure className="reveal rounded-3xl border border-line bg-paper p-6 sm:p-8">
      <figcaption>
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-denim">What reviewers mention</p>
        <p className="mt-1 text-ink-soft">Topics Google pulls out of our reviews, and how many reviews mention each.</p>
      </figcaption>
      <ul className="mt-5 space-y-4">
        {googleRating.topics.map((t) => (
          <li key={t.label}>
            <Link href={t.href} className="group block">
              <span className="flex items-baseline justify-between gap-3">
                <span className="font-semibold text-ink underline decoration-line decoration-2 underline-offset-4 group-hover:decoration-denim">{t.label}</span>
                <span className="text-sm text-ink-soft">
                  <span className="font-bold tabular-nums text-ink">{t.mentions}</span> reviews
                </span>
              </span>
              <span className="mt-2 block h-4 rounded-r bg-sky">
                <span className="grow-x block h-4 rounded-r bg-denim group-hover:bg-denim-deep" style={{ width: `${(t.mentions / max) * 100}%` }} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-ink-soft">Read off the Google listing, {googleRating.asOfLabel}.</p>
    </figure>
  );
}
