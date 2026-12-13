import type { ReactNode } from "react";
import { trustPoints } from "@/lib/site-data";
import { CheckIcon } from "./icons";
import { Eyebrow } from "./Eyebrow";

export function WhyChooseUs({
  eyebrow = "Why Choose Us",
  title = "Why Main Line Dog Owners Call Us",
  className = "",
  media,
}: {
  eyebrow?: string;
  title?: string;
  className?: string;
  // Optional picture or clip. It takes the first column on wide screens and
  // the same cards flow in the other two.
  media?: ReactNode;
}) {
  return (
    <section className={className}>
      <div className="reveal text-center">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">{title}</h2>
      </div>
      <div className={`mt-8 grid gap-4 sm:grid-cols-2 ${media ? "" : "stagger "}lg:grid-cols-3`}>
        {media ? <div className="mx-auto w-full max-w-md sm:col-span-2 lg:col-span-1 lg:row-span-3 lg:max-w-none lg:self-center">{media}</div> : null}
        {trustPoints.map((point) => (
          <div key={point.title} className="reveal flex items-start gap-3 rounded-2xl border border-border bg-white p-5 shadow-sm">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand">
              <CheckIcon className="h-4 w-4" />
            </span>
            <div>
              <h3 className="font-semibold text-ink">{point.title}</h3>
              <p className="mt-1 text-sm text-ink-soft">{point.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
