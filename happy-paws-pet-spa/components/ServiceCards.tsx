import Link from "next/link";
import { servicePath, services } from "@/lib/site-data";
import { ArrowIcon } from "./icons";
import { Pic } from "./Pic";

export function ServiceCards() {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {services.map((s) => (
        <li key={s.slug} className="reveal">
          <Link href={servicePath(s.slug)} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-paper shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
            <div className="relative">
              <Pic slug={s.heroPhoto} aspect="wide" rounded="rounded-none" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="transition duration-500 group-hover:scale-105" />
              {s.card.from && (
                <span className="absolute bottom-3 left-3 rounded-full bg-amber px-3 py-1 text-sm font-bold text-ink shadow">{s.card.from}</span>
              )}
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-xl font-semibold text-ink">{s.card.title}</h3>
              <p className="mt-2 flex-1 text-ink-soft">{s.card.text}</p>
              <span className="mt-4 inline-flex items-center gap-2 font-bold text-denim underline-offset-4 group-hover:underline">
                {s.card.linkLabel} <ArrowIcon />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
