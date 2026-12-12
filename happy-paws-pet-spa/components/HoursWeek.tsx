"use client";

import { useEffect, useState } from "react";
import { hours } from "@/lib/site-data";

// Salon time, whatever the visitor's own time zone is.
function salonNow() {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "long", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return { day: get("weekday"), minutes: (Number(get("hour")) % 24) * 60 + Number(get("minute")) };
}

const toMinutes = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3));

// The week at a glance: a bar for each open day on a 6am to 8pm scale. After
// the page loads, today's column is marked and a line says whether the salon
// is open right now. The plain hours list in the footer is the text version.
export function HoursWeek({ onDark = false }: { onDark?: boolean }) {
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

  const START = 6 * 60;
  const SPAN = 14 * 60;
  const today = now ? hours.find((h) => h.day === now.day) : undefined;
  const isOpen = Boolean(today?.open && now && now.minutes >= toMinutes(today.open) && now.minutes < toMinutes(today.close!));

  let status = "Open Tuesday to Saturday, 8am–5pm";
  if (now && today) {
    if (isOpen) status = "Open now · closes at 5pm";
    else if (today.open && now.minutes < toMinutes(today.open)) status = "Closed right now · opens today at 8am";
    else {
      const idx = hours.findIndex((h) => h.day === now.day);
      const next = [1, 2, 3, 4, 5, 6, 7].map((n) => hours[(idx + n) % 7]).find((h) => h.open);
      status = `Closed right now · opens ${next?.day} at 8am`;
    }
  }

  return (
    <div className={`rounded-3xl p-5 sm:p-6 ${onDark ? "bg-white/10 ring-1 ring-white/20" : "border border-line bg-paper"}`}>
      <p className={`flex items-center gap-2.5 text-base font-bold ${onDark ? "text-white" : "text-ink"}`} aria-live="polite">
        <span className={`h-3 w-3 rounded-full ${now ? (isOpen ? "bg-emerald-400" : "bg-amber") : "bg-amber"}`} aria-hidden />
        {status}
      </p>
      <ul className="mt-5 grid grid-cols-7 gap-1.5 sm:gap-2.5" aria-label="Opening hours by day">
        {hours.map((h) => {
          const isToday = now?.day === h.day;
          return (
            <li key={h.day} className="text-center">
              <p className={`text-xs font-bold sm:text-sm ${isToday ? (onDark ? "text-amber" : "text-denim") : onDark ? "text-white/80" : "text-ink-soft"}`}>
                <abbr title={h.day} className="no-underline">{h.short}</abbr>
              </p>
              <div className={`relative mx-auto mt-2 h-28 w-full max-w-10 overflow-hidden rounded-full ${onDark ? "bg-white/10" : "bg-sky"} ${isToday ? "ring-2 ring-amber ring-offset-2 ring-offset-transparent" : ""}`}>
                {h.open && (
                  <span
                    className={`absolute inset-x-0 rounded-full ${onDark ? "bg-amber" : "bg-denim"}`}
                    style={{ top: `${((toMinutes(h.open) - START) / SPAN) * 100}%`, height: `${((toMinutes(h.close) - toMinutes(h.open)) / SPAN) * 100}%` }}
                  />
                )}
                {isToday && now && now.minutes > START && now.minutes < START + SPAN && (
                  <span className="absolute inset-x-0 h-0.5 bg-white shadow" style={{ top: `${((now.minutes - START) / SPAN) * 100}%` }} aria-hidden />
                )}
              </div>
              <p className={`mt-2 text-[11px] leading-tight sm:text-xs ${onDark ? "text-white/80" : "text-ink-soft"}`}>{h.open ? "8–5" : "Closed"}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
