"use client";

import { useRef } from "react";
import { EVENTS, trackEvent } from "@/lib/track";

// Client testimonial montage, self-hosted from /public/videos.
// Clips come from recorded client calls (Fathom); clients approved their use.
// Client video is blurred and only first names are shown, at the owner's request.
export function TestimonialVideo({ location }: { location: string }) {
  const played = useRef(false);

  return (
    <figure>
      <div className="tf-video overflow-hidden border border-tf-border bg-tf-paper-deep" style={{ aspectRatio: "16 / 9" }}>
        <video
          className="h-full w-full"
          controls
          playsInline
          preload="none"
          poster="/videos/client-testimonials-poster.jpg"
          onPlay={() => {
            if (played.current) return;
            played.current = true;
            trackEvent(EVENTS.videoPlay, { location, media: "client-testimonials" });
          }}
          onEnded={() => trackEvent(EVENTS.videoComplete, { location, media: "client-testimonials" })}
        >
          <source src="/videos/client-testimonials.mp4" type="video/mp4" />
        </video>
      </div>
      <figcaption className="mt-3 text-sm text-tf-ink-soft">
        Unscripted moments from our calls with clients, shared with their permission. Client video is blurred
        for their privacy.
      </figcaption>
    </figure>
  );
}
