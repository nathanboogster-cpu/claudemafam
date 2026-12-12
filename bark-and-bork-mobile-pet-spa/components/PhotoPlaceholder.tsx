import Image from "next/image";
import { PawIcon } from "@/components/PawIcon";

// Renders a real photo when `src` is supplied; otherwise an honest,
// aspect-locked placeholder — never stock imagery presented as real Bark and
// Bork photography. No real photos have been supplied for this build, so
// every usage currently renders the placeholder branch.
export function PhotoPlaceholder({
  caption,
  aspect = "square",
  className = "",
  src,
  priority = false,
  reveal = false,
}: {
  caption: string;
  aspect?: "square" | "video" | "portrait" | "wide";
  className?: string;
  src?: string;
  // Set true for above-the-fold hero images so they're eagerly fetched and
  // preloaded instead of lazy-loaded, improving LCP.
  priority?: boolean;
  // Rise-and-fade in on scroll. Leave off for hero / above-the-fold images.
  reveal?: boolean;
}) {
  const aspectClass = {
    square: "aspect-square",
    video: "aspect-video",
    portrait: "aspect-[3/4]",
    wide: "aspect-[16/6]",
  }[aspect];

  if (src) {
    return (
      <div className={`${aspectClass} ${className} ${reveal && !priority ? "reveal" : ""} group relative overflow-hidden rounded-2xl border border-bb-border`}>
        <Image
          src={src}
          alt={caption}
          fill
          className={`object-cover ${reveal && !priority ? "transition-transform duration-700 group-hover:scale-105 motion-reduce:group-hover:scale-100" : ""}`}
          sizes="(max-width: 768px) 100vw, 50vw"
          priority={priority}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={caption}
      className={`${aspectClass} ${className} flex flex-col items-center justify-center gap-2 rounded-2xl border border-bb-border bg-gradient-to-br from-bb-cream-deep to-bb-coral/10 text-bb-ink-soft p-4 text-center font-bb-sans`}
    >
      <PawIcon className="h-8 w-8 opacity-50" />
      <span className="text-xs font-medium opacity-70">{caption}</span>
    </div>
  );
}
