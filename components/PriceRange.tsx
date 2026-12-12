import { dogPricing } from "@/lib/site-data";

// "$55–65" -> [55, 65]
function bounds(price: string) {
  const nums = price.match(/\d+/g)?.map(Number) ?? [];
  return nums.length === 2 ? (nums as [number, number]) : null;
}

const all = [bounds(dogPricing.small), bounds(dogPricing.large)];
const scaleMax = Math.max(...all.flatMap((b) => b ?? [0]));

// A thin bar under a starting-price figure. Both size cards share one scale
// (the highest listed figure fills the track), so the two can be compared at
// a glance: the pale part runs up to the low end of the starting range and
// the solid part covers the range itself. Decorative only; the price printed
// above it is the text version.
export function PriceRange({ price, className = "" }: { price: string; className?: string }) {
  const b = bounds(price);
  if (!b || !scaleMax) return null;
  const [low, high] = b;
  return (
    <div className={`grow-x relative h-2.5 overflow-hidden rounded-full bg-white ${className}`} aria-hidden="true">
      <span className="absolute inset-y-0 left-0 rounded-full bg-terracotta/25" style={{ width: `${(high / scaleMax) * 100}%` }} />
      <span
        className="absolute inset-y-0 rounded-full bg-terracotta"
        style={{ left: `${(low / scaleMax) * 100}%`, width: `${((high - low) / scaleMax) * 100}%` }}
      />
    </div>
  );
}
