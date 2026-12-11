"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

// Events also written to the site's own uncapped counter (Redis, through
// /api/track). Vercel's Hobby plan caps custom events at 2,500 a month, so
// the events that are real conversions are counted here as well.
const COUNTED = new Set(["hp_call_click", "hp_text_click", "hp_directions_click", "hp_lead_submit"]);

export function reportEvent(event: string, location: string) {
  track(event, { location });
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, location });
  if (COUNTED.has(event)) {
    fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: event, location }),
      keepalive: true,
    }).catch(() => {});
  }
  if (process.env.NODE_ENV !== "production") console.log(`[track] ${event}`, location);
}

// One listener for the whole page. Any element with data-track / data-loc
// reports a click, which keeps buttons and phone numbers server-rendered and
// lets a tag manager bind to the same attributes later.
export function ConversionTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("[data-track]");
      if (!el) return;
      reportEvent(el.getAttribute("data-track") || "", el.getAttribute("data-loc") || "unknown");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
