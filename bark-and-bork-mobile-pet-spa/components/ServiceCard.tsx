import Link from "next/link";
import type { ReactNode } from "react";

export function ServiceCard({
  title,
  description,
  href,
  icon,
  className = "",
}: {
  title: string;
  description: string;
  href: string;
  icon: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`reveal group flex flex-col gap-3 rounded-2xl border border-bb-border bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-bb-coral hover:shadow-lg hover:shadow-bb-coral/20 motion-reduce:hover:translate-y-0 font-bb-sans ${className}`}
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-bb-coral/15 text-bb-coral-dark transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 motion-reduce:group-hover:rotate-0 motion-reduce:group-hover:scale-100">
        {icon}
      </div>
      <h3 className="font-bb-display text-lg font-bold text-bb-ink">{title}</h3>
      <p className="text-sm text-bb-ink-soft">{description}</p>
      <span className="mt-1 text-sm font-semibold text-bb-coral-dark group-hover:underline">Learn more →</span>
    </Link>
  );
}
