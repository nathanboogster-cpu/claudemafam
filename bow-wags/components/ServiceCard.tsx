import Link from "next/link";
import type { ReactNode } from "react";

export function ServiceCard({
  title,
  description,
  href,
  icon,
  cta = "Learn more",
  className = "",
}: {
  title: string;
  description: string;
  href: string;
  icon: ReactNode;
  cta?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`reveal group flex flex-col gap-3 rounded-2xl border border-bw-border bg-white p-6 shadow-sm transition-[box-shadow,translate] duration-200 hover:-translate-y-1 hover:shadow-md motion-reduce:hover:translate-y-0 font-bw-sans ${className}`}
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-bw-red/15 text-bw-red-dark transition-transform duration-200 group-hover:scale-110 motion-reduce:group-hover:scale-100">
        {icon}
      </div>
      <h3 className="font-bw-display text-lg font-bold text-bw-ink">{title}</h3>
      <p className="text-sm text-bw-ink-soft">{description}</p>
      <span className="mt-1 text-sm font-semibold text-bw-red-dark group-hover:underline">{cta} →</span>
    </Link>
  );
}
