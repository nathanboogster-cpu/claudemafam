import Image from "next/image";
import { photo as getPhoto } from "@/lib/photos";

const aspects = {
  square: "aspect-square",
  portrait: "aspect-[4/5]",
  tall: "aspect-[3/4]",
  wide: "aspect-[4/3]",
} as const;

// A real client photo in an aspect-locked frame (no layout shift), served by
// next/image as responsive AVIF/WebP. `eager` is for the one hero image per
// page that is the largest thing on screen.
export function Pic({
  slug,
  aspect = "portrait",
  sizes = "(max-width: 768px) 100vw, 40vw",
  eager = false,
  className = "",
  rounded = "rounded-3xl",
  position = "object-center",
}: {
  slug: string;
  aspect?: keyof typeof aspects;
  sizes?: string;
  eager?: boolean;
  className?: string;
  rounded?: string;
  position?: string;
}) {
  const ph = getPhoto(slug);
  return (
    <div className={`${aspects[aspect]} relative overflow-hidden bg-sky ${rounded} ${className}`}>
      <Image
        src={ph.src}
        alt={ph.alt}
        fill
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        className={`object-cover ${position}`}
      />
    </div>
  );
}
