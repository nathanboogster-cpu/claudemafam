import Image from "next/image";

// A slow strip of real Bark and Bork grooms. The row is duplicated so it
// loops without a seam; the copy is hidden from screen readers and carries
// empty alts. It pauses under the pointer and stands still for anyone who
// has asked for reduced motion (the row can still be scrolled by hand).
export function PhotoMarquee({ photos, className = "" }: { photos: readonly { src: string; alt: string }[]; className?: string }) {
  return (
    <div className={`bb-marquee-wrap overflow-x-auto ${className}`}>
      <div className="bb-marquee flex w-max gap-4 px-2">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex gap-4" aria-hidden={copy === 1}>
            {photos.map((ph) => (
              <li
                key={ph.src}
                className="relative h-56 w-44 shrink-0 overflow-hidden rounded-2xl border border-bb-border bg-bb-cream-deep sm:h-72 sm:w-56"
              >
                <Image src={ph.src} alt={copy === 0 ? ph.alt : ""} fill sizes="224px" className="object-cover" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
