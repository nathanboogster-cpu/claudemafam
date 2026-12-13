"use client";

import { useEffect, useState } from "react";
import { hours, hoursNote, hoursSchema } from "@/lib/site-data";

// The salon is in Funkstown, Maryland, so "today" and "open now" are worked
// out in Eastern time, whatever the visitor's own time zone is.
const SALON_TIME_ZONE = "America/New_York";

function salonNow() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: SALON_TIME_ZONE,
    weekday: "long",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return { day: get("weekday"), minutes: (Number(get("hour")) % 24) * 60 + Number(get("minute")) };
}

const toMinutes = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3));

// "08:00" -> "8 AM", "16:00" -> "4 PM" (the same style as the hours list).
function clock(hhmm: string) {
  const h = Number(hhmm.slice(0, 2));
  const m = hhmm.slice(3);
  return `${h % 12 || 12}${m === "00" ? "" : `:${m}`} ${h < 12 ? "AM" : "PM"}`;
}

// One row per day, straight from the verified hours in lib/site-data.ts.
const week = hours.map((h) => {
  const spec = hoursSchema.find((s) => (s.dayOfWeek as readonly string[]).includes(h.day));
  return { day: h.day, short: h.day.slice(0, 3), open: spec?.opens ?? null, close: spec?.closes ?? null };
});

// The bars share one scale: 7 AM to 5 PM, an hour either side of the
// earliest opening and latest closing time.
const START = 7 * 60;
const SPAN = 10 * 60;

// The week at a glance: a bar for each open day on one shared scale. After
// the page loads, today's column is marked and a line says whether the
// salon is open right now. The hours list in the footer (and on the Contact
// page) is the plain-text version of the same numbers.
export function HoursWeek({ className = "" }: { className?: string }) {
  const [now, setNow] = useState<{ day: string; minutes: number } | null>(null);
  useEffect(() => {
    const tick = () => setNow(salonNow());
    const first = setTimeout(tick, 0);
    const every = setInterval(tick, 60_000);
    return () => {
      clearTimeout(first);
      clearInterval(every);
    };
  }, []);

  const today = now ? week.find((d) => d.day === now.day) : undefined;
  const isOpen = Boolean(
    now && today?.open && today.close && now.minutes >= toMinutes(today.open) && now.minutes < toMinutes(today.close),
  );

  // Before the page has loaded (and for crawlers) this is the site's own
  // one-line hours summary.
  let status: string = hoursNote;
  if (now && today) {
    if (isOpen && today.close) status = `Open now · closes at ${clock(today.close)}`;
    else if (today.open && now.minutes < toMinutes(today.open)) status = `Closed right now · opens today at ${clock(today.open)}`;
    else {
      const idx = week.findIndex((d) => d.day === now.day);
      const next = [1, 2, 3, 4, 5, 6, 7].map((n) => week[(idx + n) % 7]).find((d) => d.open);
      if (next?.open) status = `Closed right now · opens ${next.day} at ${clock(next.open)}`;
    }
  }

  return (
    <div className={`rounded-3xl border border-sp-border bg-white p-5 text-left shadow-sm font-sp-sans sm:p-6 ${className}`}>
      <p className="flex items-start gap-2.5 text-sm font-semibold text-sp-ink sm:text-base" aria-live="polite">
        <span
          className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${now && isOpen ? "bg-emerald-500" : "bg-sp-purple"}`}
          aria-hidden="true"
        />
        <span className="min-w-0">{status}</span>
      </p>
      <ul className="mt-5 grid grid-cols-7 gap-1.5 sm:gap-3" aria-label="Opening hours by day">
        {week.map((d) => {
          const isToday = now?.day === d.day;
          return (
            <li key={d.day} className="min-w-0 text-center">
              <p className={`text-xs font-semibold sm:text-sm ${isToday ? "text-sp-purple-dark" : "text-sp-ink-soft"}`}>
                <abbr title={d.day} className="no-underline">
                  {d.short}
                </abbr>
              </p>
              <div
                className={`relative mx-auto mt-2 h-24 w-full max-w-9 rounded-full bg-sp-cream-deep sm:h-28 ${
                  isToday ? "ring-2 ring-sp-purple ring-offset-2 ring-offset-white" : ""
                }`}
                aria-hidden="true"
              >
                {d.open && d.close ? (
                  <span
                    className="grow-y absolute inset-x-0 rounded-full bg-sp-purple-dark"
                    style={{
                      top: `${((toMinutes(d.open) - START) / SPAN) * 100}%`,
                      height: `${((toMinutes(d.close) - toMinutes(d.open)) / SPAN) * 100}%`,
                    }}
                  />
                ) : null}
                {isToday && now && now.minutes > START && now.minutes < START + SPAN ? (
                  <span
                    className="absolute -inset-x-1 h-1 rounded-full bg-white ring-1 ring-sp-ink/50"
                    style={{ top: `${((now.minutes - START) / SPAN) * 100}%` }}
                  />
                ) : null}
              </div>
              <p className="mt-2 text-[10px] leading-tight tracking-tight text-sp-ink-soft min-[380px]:text-[11px] min-[380px]:tracking-normal sm:text-xs">
                {d.open && d.close ? (
                  <>
                    <span className="whitespace-nowrap">{clock(d.open)}–</span>
                    <wbr />
                    <span className="whitespace-nowrap">{clock(d.close)}</span>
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
