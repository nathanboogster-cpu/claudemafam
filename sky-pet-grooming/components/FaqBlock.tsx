import { Eyebrow } from "./Eyebrow";

export function FaqBlock({
  items,
  eyebrow = "FAQ",
  title = "Frequently Asked Questions",
  className = "",
}: {
  items: { question: string; answer: string }[];
  eyebrow?: string;
  title?: string;
  className?: string;
}) {
  return (
    <section className={className}>
      <div className="reveal text-center">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-1 font-display text-3xl font-extrabold text-ink sm:text-4xl">
          {title}
        </h2>
      </div>
      <div className="mx-auto mt-8 max-w-3xl space-y-3">
        {items.map((item) => (
          <details
            key={item.question}
            className="reveal group rounded-2xl border border-border bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-md open:shadow-md"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-ink">
              {item.question}
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-deep text-xl leading-none text-brand transition-transform duration-300 group-open:rotate-45 group-open:bg-accent-light group-open:text-accent-dark" aria-hidden="true">
                +
              </span>
            </summary>
            <p className="mt-3 text-sm text-ink-soft leading-relaxed">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
