import type { CSSProperties } from "react";
import Image from "next/image";
import type { Photo } from "@/lib/site-data";

// A slow strip of the client's own photos. Each photo crosses the strip on
// its own timer (see .marquee in globals.css), so the row loops without a
// duplicated copy. It pauses under the pointer. With reduced motion it is a
// plain row that can be scrolled by hand.
export function PhotoMarquee({ photos, className = "" }: { photos: Photo[]; className?: string }) {
  return (
    <div className={`marquee ${className}`}>
      <ul
        className="h-56 [--step:12rem] sm:h-72 sm:[--step:15rem]"
        style={{ "--n": photos.length, "--d": `${photos.length * 6}s` } as CSSProperties}
      >
        {photos.map((p, i) => (
          <li
            key={p.src}
            className="relative h-full w-44 shrink-0 overflow-hidden rounded-2xl border border-border bg-cream-deep sm:w-56"
            style={{ "--i": i } as CSSProperties}
          >
            <Image src={p.src} alt={p.alt} fill sizes="224px" className="object-cover" />
          </li>
        ))}
      </ul>
    </div>
  );
}
