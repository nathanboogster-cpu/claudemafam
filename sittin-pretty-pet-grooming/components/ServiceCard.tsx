import Link from "next/link";
import type { ReactNode } from "react";

export function ServiceCard({
  title,
  description,
  href,
  icon,
}: {
  title: string;
  description: string;
  href: string;
  icon: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="reveal group flex flex-col gap-3 rounded-2xl border border-sp-border bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-sp-purple/60 hover:shadow-lg hover:shadow-sp-purple/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sp-purple-dark motion-reduce:hover:translate-y-0 font-sp-sans"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sp-purple/15 text-sp-purple-dark transition-colors duration-300 group-hover:bg-sp-purple-dark group-hover:text-white">
        {icon}
      </div>
      <h3 className="font-sp-display text-lg font-bold text-sp-ink">{title}</h3>
      <p className="text-sm text-sp-ink-soft">{description}</p>
      <span className="mt-1 text-sm font-semibold text-sp-purple-dark group-hover:underline">Learn more →</span>
    </Link>
  );
}
