"use client";

import { useEffect, useRef, useState } from "react";

export const clips = {
  fetch: {
    file: "golden-retriever-playing-fetch",
    label: "A golden retriever jumping for a ball in a sunny park",
  },
  doodle: {
    file: "doodle-carried-after-groom",
    label: "A fluffy doodle in a bandana being carried over its owner's shoulder",
  },
  beach: {
    file: "puppy-playing-on-beach",
    label: "A puppy digging and playing in the sand at sunset",
  },
} as const;

// The short looping clips from Laura's previous site, shown the same way it
// showed them: inside a little window frame. They carry no sound and no
// information, so they are built to cost nothing until they are on screen:
// only the poster image loads with the page, the video file is fetched when
// the frame scrolls into view, and it pauses again when it scrolls away.
// Visitors who ask their device for reduced motion get the still image and a
// play button instead of autoplay; everyone gets a pause button.
export function PlayClip({ clip, className = "", tilt = "left" }: { clip: keyof typeof clips; className?: string; tilt?: "left" | "right" | "none" }) {
  const { file, label } = clips[clip];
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

  const rotate = tilt === "left" ? "sm:-rotate-2" : tilt === "right" ? "sm:rotate-2" : "";

  return (
    <figure className={`reveal relative ${className}`}>
      <div className={`overflow-hidden rounded-3xl border-4 border-paper bg-paper shadow-xl shadow-navy/15 ${rotate}`}>
        <div className="flex items-center gap-1.5 bg-denim px-4 py-2.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-amber" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
        </div>
        <div className="relative aspect-video bg-sky">
          <video
            ref={ref}
            className="absolute inset-0 h-full w-full object-cover"
            poster={`/videos/${file}.webp`}
            preload="none"
            muted
            loop
            playsInline
            disablePictureInPicture
            aria-label={label}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          >
            <source src={`/videos/${file}.mp4`} type="video/mp4" />
          </video>
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause video" : "Play video"}
            className="absolute bottom-3 right-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy/70 text-white backdrop-blur hover:bg-navy"
          >
            {playing ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" /></svg>
            )}
          </button>
        </div>
      </div>
    </figure>
  );
}
