"use client";

import { useEffect, useRef } from "react";
import { EVENTS, trackEvent } from "@/lib/track";

// Fires calendar_view once, the first time the booking calendar is actually
// on screen. The booking itself happens inside GoHighLevel's iframe and is
// counted there; this is the last step this site can see, so "reached the
// calendar" can be told apart from "landed on the booking page".
export function CalendarViewTracker({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          trackEvent(EVENTS.calendarView, { location: "book_calendar" });
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref}>{children}</div>;
}
