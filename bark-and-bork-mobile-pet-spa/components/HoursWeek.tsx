"use client";

import { useEffect, useState } from "react";
import { hours, hoursSchema, hoursNote } from "@/lib/site-data";

// Business time (Compton, CA), whatever the visitor's own time zone is.
function businessNow() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    weekday: "long",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return { day: get("weekday"), minutes: (Number(get("hour")) % 24) * 60 + Number(get("minute")) };
}

const toMinutes = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3));
const hour12 = (mins: number) => ((Math.floor(mins / 60) + 11) % 12) + 1;
const clock = (mins: number) => `${hour12(mins)}${mins % 60 ? `:${String(mins % 60).padStart(2, "0")}` : ""} ${mins >= 720 ? "PM" : "AM"}`;

// Each day's open/close minutes, read from the same verified hours the
// schema markup uses.
const week = hours.map((h) => {
  const spec = hoursSchema.find((s) => (s.dayOfWeek as readonly string[]).includes(h.day));
  return { day: h.day, open: spec ? toMinutes(spec.opens) : null, close: spec ? toMinutes(spec.closes) : null };
});

// The week at a glance: a bar for each day on a 7am to 9pm scale. After the
// page loads, today's column is marked and a line says whether booking
// hours are running right now. The plain hours list beside it is the text
// version.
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

  const START = 7 * 60;
  const SPAN = 14 * 60;
  const todayIdx = now ? week.findIndex((d) => d.day === now.day) : -1;
  const today = todayIdx >= 0 ? week[todayIdx] : undefined;
  const isOpen = Boolean(today && now && today.open !== null && today.close !== null && now.minutes >= today.open && now.minutes < today.close);

  let status: string = hoursNote;
  if (now && today) {
    if (isOpen) status = `Open now · until ${clock(today.close!)}`;
    else if (today.open !== null && now.minutes < today.open) status = `Closed right now · opens today at ${clock(today.open)}`;
    else {
      const next = [1, 2, 3, 4, 5, 6, 7].map((n) => week[(todayIdx + n) % 7]).find((d) => d.open !== null);
      if (next) status = `Closed right now · opens ${next === week[(todayIdx + 1) % 7] ? "tomorrow" : next.day} at ${clock(next.open!)}`;
    }
  }

  return (
    <div className={`reveal rounded-2xl border border-bb-border bg-white p-4 shadow-sm font-bb-sans sm:p-5 ${className}`}>
      <p className="flex items-center gap-2.5 text-sm font-bold text-bb-ink" aria-live="polite">
        <span className="relative flex h-3 w-3 shrink-0" aria-hidden="true">
          {isOpen ? <span className="bb-pulse-ring absolute inset-0 rounded-full bg-bb-teal" /> : null}
          <span className={`relative h-3 w-3 rounded-full ${isOpen ? "bg-bb-teal-dark" : "bg-bb-coral"}`} />
        </span>
        {status}
      </p>
      <ul className="mt-4 grid grid-cols-7 gap-1 sm:gap-2" aria-label="Hours by day">
        {week.map((d) => {
          const isToday = now?.day === d.day;
          return (
            <li key={d.day} className="min-w-0 text-center">
              <p className={`text-[10px] font-bold min-[380px]:text-xs ${isToday ? "text-bb-coral-dark" : "text-bb-ink-soft"}`}>
                <abbr title={d.day} className="no-underline">
                  {d.day.slice(0, 3)}
                </abbr>
              </p>
              <div
                className={`relative mx-auto mt-2 h-24 w-full max-w-9 overflow-clip rounded-full bg-bb-cream-deep ${
                  isToday ? "ring-2 ring-bb-coral-dark ring-offset-2 ring-offset-white" : ""
                }`}
              >
                {d.open !== null && d.close !== null && (
                  <span
                    className="grow-y absolute inset-x-0 rounded-full bg-bb-coral-dark"
                    style={{ top: `${((d.open - START) / SPAN) * 100}%`, height: `${((d.close - d.open) / SPAN) * 100}%` }}
                  />
                )}
                {isToday && now && now.minutes > START && now.minutes < START + SPAN && (
                  <span className="absolute inset-x-0 h-0.5 bg-white shadow" style={{ top: `${((now.minutes - START) / SPAN) * 100}%` }} aria-hidden="true" />
                )}
              </div>
              <p className="mt-2 text-[11px] leading-tight text-bb-ink-soft">
                {d.open !== null && d.close !== null ? `${hour12(d.open)}–${hour12(d.close)}` : "Closed"}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
