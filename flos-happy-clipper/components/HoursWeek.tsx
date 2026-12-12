"use client";

import { useEffect, useState } from "react";
import { business, hours, hoursNote, hoursSchema } from "@/lib/site-data";

// The salon's own time zone, from the state in its verified address (the
// whole of New Jersey keeps Eastern time). "Open now" is always worked out
// in salon time, whatever time zone the visitor is in.
const STATE_TIME_ZONE = { NJ: "America/New_York" } as const;
const SALON_TIME_ZONE = STATE_TIME_ZONE[business.addressState];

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

// "17:00" -> "5 PM", "09:30" -> "9:30 AM"
function clock(hhmm: string) {
  const h = Number(hhmm.slice(0, 2));
  const m = hhmm.slice(3);
  return `${h % 12 || 12}${m === "00" ? "" : `:${m}`} ${h < 12 ? "AM" : "PM"}`;
}
// "09:00" -> "9"
const short = (hhmm: string) => clock(hhmm).replace(/ [AP]M$/, "");

// Every day of the week from the verified hours list, with open/close times
// taken from the same data the schema uses — nothing is typed in here.
const week = hours.map((h) => {
  const spec = hoursSchema.find((s) => (s.dayOfWeek as readonly string[]).includes(h.day));
  return { day: h.day, abbr: h.day.slice(0, 3), open: spec?.opens, close: spec?.closes };
});

// The bars sit on a 7 AM to 7 PM scale.
const START = 7 * 60;
const SPAN = 12 * 60;

// The week at a glance: a bar for each open day. After the page loads,
// today's column is marked and a line says whether the salon's posted hours
// have it open right now. Before that (and without JavaScript) it shows the
// plain hours note. The full hours list in the footer is the text version.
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

  let status: string = hoursNote;
  if (now && today) {
    if (isOpen && today.close) {
      status = `Open now · closes at ${clock(today.close)}`;
    } else if (today.open && now.minutes < toMinutes(today.open)) {
      status = `Closed now · opens today at ${clock(today.open)}`;
    } else {
      const idx = week.findIndex((d) => d.day === now.day);
      const next = [1, 2, 3, 4, 5, 6, 7].map((n) => week[(idx + n) % 7]).find((d) => d.open);
      if (next?.open) status = `Closed now · opens ${next.day} at ${clock(next.open)}`;
    }
  }

  return (
    <div className={`fh-reveal rounded-2xl border border-fh-border bg-white p-5 text-left shadow-sm sm:p-6 ${className}`}>
      <p className="flex items-center gap-2.5 font-fh-sans text-sm font-bold text-fh-ink sm:text-base">
        <span className="relative flex h-3 w-3 shrink-0" aria-hidden="true">
          {isOpen ? <span className="fh-pulse-ring absolute inset-0 rounded-full bg-fh-blue-dark" /> : null}
          <span className={`relative h-3 w-3 rounded-full ${isOpen ? "bg-fh-blue-dark" : "bg-fh-pink-dark"}`} />
        </span>
        {status}
      </p>
      <ul className="mt-5 grid grid-cols-7 gap-1.5 sm:gap-3" aria-label="Opening hours by day">
        {week.map((d) => {
          const isToday = now?.day === d.day;
          return (
            <li key={d.day} className="min-w-0 text-center">
              <p className={`text-xs font-bold sm:text-sm ${isToday ? "text-fh-pink-dark" : "text-fh-ink-soft"}`}>
                <abbr title={d.day} className="no-underline">
                  {d.abbr}
                </abbr>
              </p>
              <div
                className={`relative mx-auto mt-2 h-24 w-full max-w-10 overflow-clip rounded-full bg-fh-pink/15 ${
                  isToday ? "ring-2 ring-fh-ink ring-offset-2 ring-offset-white" : ""
                }`}
              >
                {d.open && d.close ? (
                  <span
                    className="fh-grow-y absolute inset-x-0 rounded-full bg-fh-pink-dark"
                    style={{
                      top: `${((toMinutes(d.open) - START) / SPAN) * 100}%`,
                      height: `${((toMinutes(d.close) - toMinutes(d.open)) / SPAN) * 100}%`,
                    }}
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
              <p className="mt-2 text-[11px] leading-tight text-fh-ink-soft sm:text-xs">
                {d.open && d.close ? `${short(d.open)}–${short(d.close)}` : "Closed"}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
