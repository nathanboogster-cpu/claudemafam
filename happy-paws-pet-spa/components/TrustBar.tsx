import { business } from "@/lib/site-data";
import { CheckIcon } from "./icons";

// Verified trust facts only. The rating and review count come from the
// Google Business Profile (2026-12-08).
const items = [
  `${business.googleRating}★ on Google · ${business.googleReviewCount} reviews`,
  "Dogs & cats",
  "Senior dogs welcome",
  "Walk-in nail trims",
  "Woman-owned",
];

export function TrustBar({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1.5 text-xs font-semibold text-ink-soft"
        >
          <CheckIcon className="h-3.5 w-3.5 text-brand" />
          {item}
        </li>
      ))}
    </ul>
  );
}
