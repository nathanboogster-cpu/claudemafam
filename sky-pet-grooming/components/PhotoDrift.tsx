import { Pic } from "./Pic";

// A slow strip of the owner's photos. It drifts to its far end and back
// (see .photo-drift in globals.css), so every photo appears once, with its
// own alt text, and nothing is duplicated. It pauses under the pointer and
// stands still for anyone who has asked for reduced motion; the row can
// always be scrolled by hand. Keep it to about eight photos: the browser
// only lazy-loads images near the screen, and a longer row leaves its far
// end unloaded until the drift gets there.
export function PhotoDrift({ slugs, className = "" }: { slugs: readonly string[]; className?: string }) {
  return (
    <div className={className} style={{ overflowX: "auto", scrollbarWidth: "none" }}>
      <ul className="photo-drift flex gap-3 px-4" style={{ width: "max-content" }}>
        {slugs.map((slug) => (
          <li
            key={slug}
            className="relative shrink-0 overflow-hidden rounded-3xl bg-sky-deep"
            style={{ width: "clamp(11rem, 19vw, 16rem)", aspectRatio: "7 / 9" }}
          >
            <Pic slug={slug} fill sizes="(min-width: 1024px) 256px, 176px" className="object-cover" />
          </li>
        ))}
      </ul>
    </div>
  );
}
