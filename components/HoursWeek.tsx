"use client";

import { useEffect, useState } from "react";
import { hours } from "@/lib/site-data";

// Studio time, whatever the visitor's own time zone is.
function studioDay() {
  return new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", weekday: "long" }).format(new Date());
}

// "10:00am" -> minutes after midnight.
function toMinutes(t: string) {
  const m = t.trim().match(/^(\d{1,2}):(\d{2})(am|pm)$/i);
  if (!m) return null;
  const h = (Number(m[1]) % 12) + (m[3].toLowerCase() === "pm" ? 12 : 0);
  return h * 60 + Number(m[2]);
}

// "10:00am" -> "10", "5:30pm" -> "5:30".
const short = (t: string) => t.trim().replace(/(am|pm)$/i, "").replace(/:00$/, "");

const START = 8 * 60;
const SPAN = 11 * 60;

const days = hours.map((h) => {
  const [from, to] = h.time.split("–");
  const open = to ? toMinutes(from) : null;
  const close = to ? toMinutes(to) : null;
  const isOpen = open !== null && close !== null;
  return {
    day: h.day,
    abbr: h.day.slice(0, 3),
    time: h.time,
    label: isOpen ? `${short(from)}–${short(to)}` : "Closed",
    top: isOpen ? ((open - START) / SPAN) * 100 : 0,
    height: isOpen ? ((close - open) / SPAN) * 100 : 0,
    isOpen,
  };
});

// The week at a glance: a bar for each open day on a shared 8am to 7pm scale.
// After the page loads, today's column is marked. The plain hours list right
// below it is the text version, and stays the source of truth.
export function HoursWeek({ className = "" }: { className?: string }) {
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => {
    const tick = () => setToday(studioDay());
    const first = setTimeout(tick, 0);
    const every = setInterval(tick, 60_000);
    return () => {
      clearTimeout(first);
      clearInterval(every);
    };
  }, []);

  const todayRow = days.find((d) => d.day === today);

  return (
    <div className={className}>
      <ul className="grid grid-cols-7 gap-1.5" aria-hidden="true">
        {days.map((d) => {
          const isToday = d.day === today;
          return (
            <li key={d.day} className="min-w-0 text-center">
              <p className={`text-xs font-semibold ${isToday ? "text-terracotta-dark" : "text-ink-soft"}`}>{d.abbr}</p>
              <div
                className={`relative mx-auto mt-1.5 h-20 w-full max-w-8 overflow-hidden rounded-full bg-cream-deep ${isToday ? "ring-2 ring-gold ring-offset-2 ring-offset-white" : ""}`}
              >
                {d.isOpen && (
                  <span className="absolute inset-x-0 rounded-full bg-terracotta" style={{ top: `${d.top}%`, height: `${d.height}%` }} />
                )}
              </div>
              <p className="mt-1.5 text-[11px] leading-tight text-ink-soft">{d.label}</p>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 min-h-5 text-sm font-semibold text-ink" aria-live="polite">
        {todayRow && (
          <>
            <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-gold-dark align-middle" aria-hidden="true" />
            Today ({todayRow.day}): {todayRow.time}
          </>
        )}
      </p>
    </div>
  );
}
