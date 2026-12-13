import { Pic } from "./Pic";

// A slow strip of the owner's photos. It drifts to its far end and back
// (see .photo-drift in globals.css), so every photo appears once, with its
// own alt text, and nothing is duplicated. It pauses under the pointer and
// stands still for anyone who has asked for reduced motion; the row can
// always be scrolled by hand.
export function PhotoDrift({ slugs, className = "" }: { slugs: readonly string[]; className?: string }) {
  return (
    <div className={`overflow-x-auto [scrollbar-width:none] ${className}`}>
      <ul className="photo-drift flex w-max gap-3 px-3 sm:gap-4 sm:px-4">
        {slugs.map((slug) => (
          <li key={slug} className="relative h-56 w-44 shrink-0 overflow-hidden rounded-3xl bg-sky-deep sm:h-72 sm:w-56">
            <Pic slug={slug} fill sizes="224px" className="object-cover" />
          </li>
        ))}
      </ul>
    </div>
  );
}
