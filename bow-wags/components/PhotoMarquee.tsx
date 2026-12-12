import Image from "next/image";

// A slow strip of real Bow Wags photos (the same files and captions the
// gallery page uses). The row is duplicated so it loops without a seam; the
// copy is hidden from screen readers. It pauses under the pointer and stands
// still for anyone who has asked for reduced motion (the row can still be
// scrolled by hand).
export function PhotoMarquee({
  photos,
  className = "",
}: {
  photos: { src: string; caption: string }[];
  className?: string;
}) {
  return (
    <div className={`overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${className}`}>
      <div className="bw-marquee-track flex w-max gap-4 px-2">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex gap-4" aria-hidden={copy === 1}>
            {photos.map((ph) => (
              <li
                key={ph.src}
                className="relative h-44 w-36 shrink-0 overflow-hidden rounded-2xl border border-bw-border bg-bw-cream-deep sm:h-60 sm:w-48"
              >
                <Image src={ph.src} alt={copy === 0 ? ph.caption : ""} fill sizes="192px" className="object-cover" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
