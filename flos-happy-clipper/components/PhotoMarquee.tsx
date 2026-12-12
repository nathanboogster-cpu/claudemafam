import Image from "next/image";

// A slow strip of real grooms from the salon. The row is repeated so it
// loops without a seam on wide screens; only the first copy is exposed to
// screen readers (the repeats are aria-hidden with empty alts). It pauses
// under the pointer and stands still for anyone who has asked for reduced
// motion — the row can still be scrolled by hand.
export function PhotoMarquee({ photos, className = "" }: { photos: { src?: string; alt: string }[]; className?: string }) {
  const real = photos.filter((p): p is { src: string; alt: string } => Boolean(p.src));
  return (
    <div className={`fh-marquee-mask overflow-x-auto [scrollbar-width:none] ${className}`}>
      <div className="fh-marquee flex w-max">
        {[0, 1, 2, 3].map((copy) => (
          <ul key={copy} className="flex gap-4 pr-4" aria-hidden={copy > 0 ? true : undefined}>
            {real.map((p) => (
              <li
                key={p.src}
                className="relative h-56 w-44 shrink-0 overflow-hidden rounded-2xl border border-fh-border bg-fh-cream-deep shadow-sm sm:h-72 sm:w-56"
              >
                <Image src={p.src} alt={copy === 0 ? p.alt : ""} fill sizes="224px" className="object-cover" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
