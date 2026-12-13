import Link from "next/link";
import { PinIcon } from "@/components/icons";

export function ServiceAreaCard({
  city,
  state,
  description,
  href,
}: {
  city: string;
  state: string;
  description: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="reveal group flex flex-col gap-2 rounded-2xl border border-sp-border bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-sp-purple/60 hover:shadow-lg hover:shadow-sp-purple/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sp-purple-dark motion-reduce:hover:translate-y-0 font-sp-sans"
    >
      <div className="flex items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 font-sp-display text-lg font-bold text-sp-ink">
          <PinIcon className="h-4 w-4 shrink-0 text-sp-purple" />
          {city}, {state}
        </p>
        <span className="text-sp-purple-dark transition-transform group-hover:translate-x-1" aria-hidden="true">
          →
        </span>
      </div>
      <p className="text-sm text-sp-ink-soft">{description}</p>
    </Link>
  );
}
