import { processSteps } from "@/lib/site-data";
import { Eyebrow } from "./Eyebrow";

export function ProcessSteps({
  eyebrow = "How It Works",
  title = "Booking Takes a Minute",
  headingId,
  className = "",
}: {
  eyebrow?: string;
  title?: string;
  headingId?: string;
  className?: string;
}) {
  return (
    <section className={className}>
      <div className="reveal text-center">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 id={headingId} className="mt-1 font-display text-3xl font-extrabold text-ink sm:text-4xl">
          {title}
        </h2>
      </div>
      <div className="relative mt-10">
        <ol className="grid gap-4 md:grid-cols-3">
          {processSteps.map((step, i) => (
            <li key={step.title} className="reveal rounded-3xl border border-border bg-white p-6 shadow-sm">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand font-display text-lg font-extrabold text-white">
                {i + 1}
              </span>
              <h3 className="mt-4 font-display text-lg font-extrabold text-ink">{step.title}</h3>
              <p className="mt-1 text-sm text-ink-soft">{step.body}</p>
            </li>
          ))}
        </ol>
        {/* A dotted trail from each numbered circle to the next. Three
            columns only; the steps stack on phones. */}
        {["left-[4.5rem]", "left-[calc((100%-2rem)/3+5.5rem)]"].map((left) => (
          <div
            key={left}
            className={`pointer-events-none absolute top-[2.625rem] hidden h-1 w-[calc((100%-2rem)/3-2.5rem)] overflow-clip md:block ${left}`}
            aria-hidden="true"
          >
            <div className="trail dot-trail h-full" />
          </div>
        ))}
      </div>
    </section>
  );
}
