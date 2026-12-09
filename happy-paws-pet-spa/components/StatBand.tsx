import { business } from "@/lib/site-data";

const stats = [
  { value: `${business.googleRating}★`, label: "Google rating" },
  { value: business.googleReviewCount, label: "Google reviews" },
  { value: "Dogs & Cats", label: "Every breed" },
  { value: "Tue–Sat", label: "8am – 5pm" },
] as const;

export function StatBand({ className = "" }: { className?: string }) {
  return (
    <div className={`bg-brand-dark ${className}`}>
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-10 sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-display text-3xl font-bold text-accent sm:text-4xl">{stat.value}</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-cream">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
