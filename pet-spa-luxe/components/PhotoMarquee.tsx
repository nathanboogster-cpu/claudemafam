import Image from "next/image";

// A slow strip of the client's real photos. The row is duplicated so it loops
// without a seam; the copy is hidden from screen readers and has empty alts.
// It pauses under the pointer and stands still for anyone who has asked for
// reduced motion (the row can still be scrolled by hand).
export function PhotoMarquee({
  photos,
}: {
  photos: readonly { src: string; alt: string; portrait?: boolean }[];
}) {
  return (
    <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div className="psl-marquee-track flex w-max gap-4 px-2">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex gap-4" aria-hidden={copy === 1}>
            {photos.map((ph) => (
              <li
                key={ph.src}
                className={`relative h-44 shrink-0 overflow-hidden rounded-2xl border border-psl-border bg-psl-cream-deep sm:h-60 ${
                  ph.portrait ? "w-33 sm:w-45" : "w-44 sm:w-60"
                }`}
              >
                <Image src={ph.src} alt={copy === 0 ? ph.alt : ""} fill sizes="240px" className="object-cover" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
