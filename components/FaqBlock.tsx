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
        <h2 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
          {title}
        </h2>
      </div>
      <div className="reveal-group mx-auto mt-8 max-w-3xl space-y-3">
        {items.map((item) => (
          <details
            key={item.question}
            className="group rounded-2xl border border-border bg-white p-5 shadow-sm transition-[border-color,box-shadow] duration-300 hover:border-terracotta/40 hover:shadow-md open:border-terracotta/40"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
              {item.question}
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-terracotta-light/40 text-lg leading-none text-terracotta-dark transition-transform duration-300 group-open:rotate-45 group-open:bg-gold group-open:text-ink" aria-hidden="true">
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
