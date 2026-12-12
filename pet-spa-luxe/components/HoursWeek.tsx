"use client";

import { useEffect, useState } from "react";
import { hours, hoursSchema } from "@/lib/site-data";

// Pet Spa Luxe is based in El Sobrante, California, so "today" and "open
// now" are worked out in Pacific time, whatever the visitor's own time zone.
const BUSINESS_TIME_ZONE = "America/Los_Angeles";

function businessNow() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: BUSINESS_TIME_ZONE,
    weekday: "long",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return { day: get("weekday"), minutes: (Number(get("hour")) % 24) * 60 + Number(get("minute")) };
}

const toMinutes = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3));
const hour12 = (minutes: number) => ((Math.floor(minutes / 60) + 11) % 12) + 1;

// One entry per day: the display text from `hours` and the open/close
// minutes from `hoursSchema`, so the strip can never disagree with either.
const week = hours.map((h) => {
  const spec = hoursSchema.find((s) => (s.dayOfWeek as readonly string[]).includes(h.day));
  const [openLabel, closeLabel] = h.time.split(" – ");
  return {
    day: h.day,
    short: h.day.slice(0, 3),
    openLabel,
    closeLabel,
    open: spec ? toMinutes(spec.opens) : null,
    close: spec ? toMinutes(spec.closes) : null,
  };
});

// The week at a glance: a bar for each day on a 6 AM to 10 PM scale. After
// the page loads, today's column is marked and a line says whether Pet Spa
// Luxe is open right now. The written hours next to it are the text version.
export function HoursWeek({ className = "" }: { className?: string }) {
  const [now, setNow] = useState<{ day: string; minutes: number } | null>(null);
  useEffect(() => {
    const tick = () => setNow(businessNow());
    const first = setTimeout(tick, 0);
    const every = setInterval(tick, 60_000);
    return () => {
      clearTimeout(first);
      clearInterval(every);
    };
  }, []);

  const START = 6 * 60;
  const SPAN = 16 * 60;
  const todayIdx = now ? week.findIndex((d) => d.day === now.day) : -1;
  const today = todayIdx >= 0 ? week[todayIdx] : undefined;
  const isOpen = Boolean(now && today && today.open !== null && today.close !== null && now.minutes >= today.open && now.minutes < today.close);

  let status = "";
  if (now && today) {
    if (isOpen) status = `Open now · closes at ${today.closeLabel}`;
    else if (today.open !== null && now.minutes < today.open) status = `Closed now · opens today at ${today.openLabel}`;
    else {
      const next = [1, 2, 3, 4, 5, 6, 7].map((n) => week[(todayIdx + n) % 7]).find((d) => d.open !== null);
      if (next) status = `Closed now · opens ${next.day} at ${next.openLabel}`;
    }
  }

  return (
    <div className={`reveal rounded-2xl border border-psl-border bg-white p-5 font-psl-sans ${className}`}>
      <ul className="grid grid-cols-7 gap-1.5 sm:gap-3">
        {week.map((d) => {
          const isToday = now?.day === d.day;
          return (
            <li key={d.day} className="min-w-0 text-center">
              <p className={`text-xs font-bold sm:text-sm ${isToday ? "text-psl-brass-dark" : "text-psl-ink-soft"}`}>
                <abbr title={d.day} className="no-underline">
                  {d.short}
                </abbr>
              </p>
              <div
                className={`relative mx-auto mt-2 h-24 w-full max-w-9 overflow-hidden rounded-full bg-psl-cream-deep ${
                  isToday ? "ring-2 ring-psl-brass-dark ring-offset-2 ring-offset-white" : ""
                }`}
                aria-hidden="true"
              >
                {d.open !== null && d.close !== null && (
                  <span
                    className="absolute inset-x-0 rounded-full bg-gradient-to-b from-psl-brass to-psl-brass-dark"
                    style={{ top: `${((d.open - START) / SPAN) * 100}%`, height: `${((d.close - d.open) / SPAN) * 100}%` }}
                  />
                )}
                {isToday && now && now.minutes > START && now.minutes < START + SPAN && (
                  <span className="absolute inset-x-0 h-0.5 bg-white shadow" style={{ top: `${((now.minutes - START) / SPAN) * 100}%` }} />
                )}
              </div>
              <p className="mt-2 text-[11px] leading-tight text-psl-ink-soft sm:text-xs">
                {d.open !== null && d.close !== null ? `${hour12(d.open)}–${hour12(d.close)}` : "Closed"}
              </p>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 flex min-h-6 items-center justify-center gap-2.5 text-sm font-semibold text-psl-ink" aria-live="polite">
        {status && (
          <>
            <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${isOpen ? "bg-emerald-500" : "bg-psl-brass"}`} aria-hidden="true" />
            {status}
          </>
        )}
      </p>
    </div>
  );
}
