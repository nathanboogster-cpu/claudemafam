import Image from "next/image";

// Real client photos only, with the same verified service + location captions
// the Gallery page uses for them. The two "Representative Photo" stock shots
// on the Gallery page are deliberately left out of this strip.
const photos = [
  { src: "/images/gallery-lab.jpg", alt: "Full Groom, Mobile Visit" },
  { src: "/images/gallery-yorkie.jpg", alt: "Full Groom, Victorville Studio" },
  { src: "/images/gallery-goldendoodle.jpg", alt: "Bath & Brush, Mobile Visit" },
  { src: "/images/gallery-bernedoodle.jpg", alt: "Full Groom, Victorville Studio" },
  { src: "/images/gallery-orange-tabby.jpg", alt: "Cat Grooming, Mobile Visit" },
  { src: "/images/gallery-pomeranian.jpg", alt: "Full Groom, Mobile Visit" },
  { src: "/images/gallery-studio-goldendoodle.jpg", alt: "Full Groom, Victorville Studio" },
  { src: "/images/gallery-german-shepherd.jpg", alt: "Mobile Groom, Mobile Visit" },
  { src: "/images/gallery-tuxedo-cat.jpg", alt: "Cat Grooming, Mobile Visit" },
  { src: "/images/gallery-two-dogs-couch.jpg", alt: "Full Groom, Victorville Studio" },
  { src: "/images/gallery-bichon.jpg", alt: "Full Groom, Victorville Studio" },
] as const;

// A slow strip of real grooms. The row is duplicated so it loops without a
// seam; the copy is hidden from screen readers. It pauses under the pointer
// and stands still for anyone who has asked for reduced motion (the row can
// still be scrolled by hand).
export function PhotoMarquee({ className = "" }: { className?: string }) {
  return (
    <div
      className={`overflow-x-auto [scrollbar-width:none] [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] ${className}`}
    >
      <div className="marquee-track flex w-max gap-4 px-2">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex gap-4" aria-hidden={copy === 1}>
            {photos.map((ph) => (
              <li
                key={ph.src}
                className="relative h-52 w-40 shrink-0 overflow-hidden rounded-2xl border border-border bg-cream-deep sm:h-64 sm:w-52"
              >
                <Image src={ph.src} alt={copy === 0 ? ph.alt : ""} fill sizes="208px" className="object-cover" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
