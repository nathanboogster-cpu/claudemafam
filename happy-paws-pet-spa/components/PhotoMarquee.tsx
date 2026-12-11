import Image from "next/image";
import { photo as getPhoto } from "@/lib/photos";

// A slow strip of real grooms. The row is duplicated so it loops without a
// seam; the copy is hidden from screen readers. It pauses under the pointer
// and stands still for anyone who has asked for reduced motion (the row can
// still be scrolled by hand).
export function PhotoMarquee({ slugs }: { slugs: string[] }) {
  const photos = slugs.map(getPhoto);
  return (
    <div className="overflow-x-auto [scrollbar-width:none]">
      <div className="marquee-track flex w-max animate-marquee gap-4 px-2">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex gap-4" aria-hidden={copy === 1}>
            {photos.map((ph) => (
              <li key={ph.slug} className="relative h-56 w-44 shrink-0 overflow-hidden rounded-3xl bg-sky sm:h-72 sm:w-56">
                <Image src={ph.src} alt={copy === 0 ? ph.alt : ""} fill sizes="224px" className="object-cover" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
