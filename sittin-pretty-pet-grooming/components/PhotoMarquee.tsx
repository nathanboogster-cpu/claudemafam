import Image from "next/image";

// A slow strip of real client photos (the same `photos` used everywhere
// else on the site, never stock). The row is duplicated so it loops
// without a seam; the copy is hidden from screen readers. It pauses under
// the pointer and stands still for anyone who has asked for reduced motion
// (the row can still be scrolled by hand).
export function PhotoMarquee({ items }: { items: readonly { src: string; alt: string }[] }) {
  return (
    <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div className="sp-marquee flex w-max gap-4 px-2">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex gap-4" aria-hidden={copy === 1}>
            {items.map((ph) => (
              <li
                key={ph.src}
                className="relative h-52 w-40 shrink-0 overflow-hidden rounded-2xl border border-sp-border bg-sp-cream-deep sm:h-64 sm:w-48"
              >
                <Image src={ph.src} alt={copy === 0 ? ph.alt : ""} fill sizes="192px" className="object-cover" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
