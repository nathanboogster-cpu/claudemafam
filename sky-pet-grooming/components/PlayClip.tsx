"use client";

import { useEffect, useRef, useState } from "react";

// A free stock clip (Pexels), not one of the owner's photos: a puppy playing
// on a beach. It says nothing about the business, so it has no caption.
const FILE = "puppy-playing-on-beach";
const LABEL = "A puppy digging and playing in the sand at sunset";

// A short, silent, looping clip in a little window frame. It carries no
// information, so it is built to cost nothing until it is on screen: only the
// poster image loads with the page, the video file is fetched when the frame
// scrolls into view, and it pauses again when it scrolls away. Visitors who
// ask their device for reduced motion get the still image and a play button
// instead of autoplay; everyone gets a pause button.
export function PlayClip({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const stopped = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !stopped.current) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  function toggle() {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      stopped.current = false;
      video.play().catch(() => {});
    } else {
      stopped.current = true;
      video.pause();
    }
  }

  // Sizes and positions are inline styles so this home-page-only block adds
  // nothing to the stylesheet every page inlines.
  return (
    <figure className={`reveal ${className}`}>
      <div className="overflow-hidden rounded-3xl bg-white shadow-xl" style={{ border: "4px solid #fff", rotate: "-1.5deg" }}>
        <div className="flex items-center gap-1.5 bg-brand px-4 py-2.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-accent" />
          <span className="h-2.5 w-2.5 rounded-full bg-white" style={{ opacity: 0.7 }} />
          <span className="h-2.5 w-2.5 rounded-full bg-white" style={{ opacity: 0.4 }} />
        </div>
        <div className="relative bg-sky-deep" style={{ aspectRatio: "16 / 9" }}>
          <video
            ref={ref}
            className="absolute h-full w-full object-cover"
            style={{ inset: 0 }}
            poster={`/videos/${FILE}.webp`}
            preload="none"
            muted
            loop
            playsInline
            disablePictureInPicture
            aria-label={LABEL}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          >
            <source src={`/videos/${FILE}.mp4`} type="video/mp4" />
          </video>
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause video" : "Play video"}
            className="absolute inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-dark text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            style={{ right: 12, bottom: 12 }}
          >
            {playing ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                <rect x="6" y="5" width="4" height="14" rx="1" />
                <rect x="14" y="5" width="4" height="14" rx="1" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </figure>
  );
}
