import { Eyebrow } from "./Eyebrow";

export function FaqBlock({
  items,
  eyebrow = "FAQ",
  title = "Frequently Asked Questions",
  className = "",
  rule = false,
}: {
  items: { question: string; answer: string }[];
  eyebrow?: string;
  title?: string;
  className?: string;
  // Adds the short accent rule under the heading (used on the home page,
  // where every section heading has one).
  rule?: boolean;
}) {
  return (
    <section className={`font-sp-sans ${className}`}>
      {title ? (
        <div className="reveal text-center">
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          <h2 className="mt-1 font-sp-display text-2xl font-bold text-sp-ink sm:text-3xl">{title}</h2>
          {rule ? <span className="sp-rule grow-x grow-x-center mx-auto mt-4" aria-hidden="true" /> : null}
        </div>
      ) : null}
      <div className="mx-auto mt-8 max-w-3xl space-y-3">
        {items.map((item) => (
          <details key={item.question} className="reveal group rounded-2xl border border-sp-border bg-white p-5 shadow-sm transition-colors duration-300 hover:border-sp-purple/60 open:border-sp-purple/60">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-sp-ink">
              {item.question}
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sp-purple/15 text-lg leading-none text-sp-purple-dark transition-transform duration-300 group-open:rotate-45" aria-hidden="true">
                +
              </span>
            </summary>
            <p className="mt-3 text-sm text-sp-ink-soft leading-relaxed">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
