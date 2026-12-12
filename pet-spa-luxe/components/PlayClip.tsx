"use client";

import { useEffect, useRef, useState } from "react";

const clip = {
  file: "puppy-playing-on-beach",
  label: "A puppy digging and playing in the sand at sunset",
} as const;

// A short, silent, looping clip of a happy dog in a little window frame. It
// carries no sound and no information, so it is built to cost nothing until
// it is on screen: only the poster image loads with the page, the video file
// is fetched when the frame scrolls into view, and it pauses again when it
// scrolls away. Visitors who ask their device for reduced motion get the
// still image and a play button instead of autoplay; everyone gets a pause
// button.
export function PlayClip({ className = "", tilt = "left" }: { className?: string; tilt?: "left" | "right" | "none" }) {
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

  const rotate = tilt === "left" ? "-rotate-2" : tilt === "right" ? "rotate-2" : "";

  return (
    <figure className={`reveal ${className}`}>
      <div className={`overflow-hidden rounded-2xl border-4 border-white bg-white shadow-xl shadow-psl-ink/20 ${rotate}`}>
        <div className="flex items-center gap-1.5 bg-psl-pink px-3 py-2" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-psl-brass-dark" />
          <span className="h-2 w-2 rounded-full bg-white/80" />
          <span className="h-2 w-2 rounded-full bg-white/50" />
        </div>
        <div className="relative aspect-video bg-psl-cream-deep">
          <video
            ref={ref}
            className="absolute inset-0 h-full w-full object-cover"
            poster={`/videos/${clip.file}.webp`}
            preload="none"
            muted
            loop
            playsInline
            disablePictureInPicture
            aria-label={clip.label}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          >
            <source src={`/videos/${clip.file}.mp4`} type="video/mp4" />
          </video>
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause video" : "Play video"}
            className="absolute bottom-2 right-2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-psl-ink/70 text-white backdrop-blur transition-colors hover:bg-psl-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
