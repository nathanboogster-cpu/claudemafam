"use client";

import { useEffect, useState } from "react";
import { hours, hoursSchema } from "@/lib/site-data";

// Bow Wags' own time (Marietta, GA), whatever the visitor's time zone is.
function facilityNow() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    weekday: "long",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return { day: get("weekday"), minutes: (Number(get("hour")) % 24) * 60 + Number(get("minute")) };
}

const toMinutes = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3));

// "06:30" -> "6:30am", "17:00" -> "5pm"
function shortTime(hhmm: string) {
  const h = Number(hhmm.slice(0, 2));
  const m = hhmm.slice(3);
  return `${h % 12 === 0 ? 12 : h % 12}${m === "00" ? "" : `:${m}`}${h < 12 ? "am" : "pm"}`;
}

// One entry per day, built only from the published hours in site-data: the
// display string ("6:30 AM – 6:30 PM") plus the open/close times from the
// same record the schema uses.
const week = hours.map((h) => {
  const spec = hoursSchema.find((s) => (s.dayOfWeek as readonly string[]).includes(h.day));
  const [openLabel, closeLabel] = h.time.split(" – ");
  return spec
    ? { day: h.day, open: toMinutes(spec.opens), close: toMinutes(spec.closes), opens: spec.opens, closes: spec.closes, openLabel, closeLabel }
    : { day: h.day, open: null, close: null, opens: null, closes: null, openLabel: null, closeLabel: null };
});

const START = 6 * 60; // the strip runs 6 AM to 7 PM
const SPAN = 13 * 60;

// The week at a glance: a bar for each open day on a shared 6 AM to 7 PM
// scale. After the page loads, today's column is marked and a line says
// whether Bow Wags is open right now. The hours list / hours sentence already
// on the page is the plain-text version of the same data.
export function HoursWeek({ className = "" }: { className?: string }) {
  const [now, setNow] = useState<{ day: string; minutes: number } | null>(null);
  useEffect(() => {
    const tick = () => setNow(facilityNow());
    const first = setTimeout(tick, 0);
    const every = setInterval(tick, 60_000);
    return () => {
      clearTimeout(first);
      clearInterval(every);
    };
  }, []);

  const todayIdx = now ? week.findIndex((d) => d.day === now.day) : -1;
  const today = todayIdx >= 0 ? week[todayIdx] : undefined;
  const isOpen = Boolean(now && today && today.open !== null && now.minutes >= today.open && now.minutes < today.close);

  let status = "Open Monday to Saturday";
  if (now && today) {
    if (isOpen) status = `Open now · closes at ${today.closeLabel}`;
    else if (today.open !== null && now.minutes < today.open) status = `Closed right now · opens today at ${today.openLabel}`;
    else {
      const next = [1, 2, 3, 4, 5, 6, 7].map((n) => week[(todayIdx + n) % 7]).find((d) => d.open !== null);
      status = `Closed right now · opens ${next?.day} at ${next?.openLabel}`;
    }
  }

  return (
    <div className={`reveal rounded-2xl border border-bw-border bg-white p-5 text-left shadow-sm sm:p-6 ${className}`}>
      <p className="flex items-center gap-2.5 text-sm font-bold text-bw-ink sm:text-base" aria-live="polite">
        <span className="relative flex h-3 w-3 shrink-0" aria-hidden="true">
          {isOpen ? <span className="bw-pulse-ring absolute inset-0 rounded-full bg-bw-teal" /> : null}
          <span className={`relative h-3 w-3 rounded-full ${isOpen ? "bg-bw-teal" : "bg-bw-red"}`} />
        </span>
        {status}
      </p>
      <ul className="mt-5 grid grid-cols-7 gap-1 sm:gap-2.5" aria-label="Opening hours by day">
        {week.map((d) => {
          const isToday = now?.day === d.day;
          return (
            <li key={d.day} className="min-w-0 text-center">
              <p className={`text-xs font-bold sm:text-sm ${isToday ? "text-bw-red-dark" : "text-bw-ink-soft"}`}>
                <abbr title={d.day} className="no-underline">
                  {d.day.slice(0, 3)}
                </abbr>
              </p>
              <div
                className={`relative mx-auto mt-2 h-24 w-full max-w-9 overflow-hidden rounded-full bg-bw-cream-deep/70 ${
                  isToday ? "ring-2 ring-bw-red-dark ring-offset-2 ring-offset-white" : ""
                }`}
              >
                {d.open !== null ? (
                  <span
                    className="absolute inset-x-0 rounded-full bg-bw-teal"
                    style={{ top: `${((d.open - START) / SPAN) * 100}%`, height: `${((d.close - d.open) / SPAN) * 100}%` }}
                  />
                ) : null}
                {isToday && now && now.minutes > START && now.minutes < START + SPAN ? (
                  <span
                    className="absolute inset-x-0 h-0.5 bg-white shadow"
                    style={{ top: `${((now.minutes - START) / SPAN) * 100}%` }}
                    aria-hidden="true"
                  />
                ) : null}
              </div>
              <p className="mt-2 text-[10px] leading-tight text-bw-ink-soft sm:text-xs">
                {d.opens !== null ? (
                  <>
                    <span className="block">{shortTime(d.opens)}</span>
                    <span className="block">{shortTime(d.closes)}</span>
                  </>
                ) : (
                  "Closed"
                )}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
