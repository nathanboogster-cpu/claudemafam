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
    <section className={`font-bw-sans ${className}`}>
      {title ? (
        <div className="reveal text-center">
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          <h2 className="mt-1 font-bw-display text-2xl font-bold text-bw-ink sm:text-3xl">{title}</h2>
        </div>
      ) : null}
      <div className="mx-auto mt-8 max-w-3xl space-y-3">
        {items.map((item) => (
          <details key={item.question} className="reveal group rounded-2xl border border-bw-border bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-bw-ink">
              {item.question}
              <span className="shrink-0 text-xl leading-none text-bw-red-dark transition-transform duration-200 group-open:rotate-45" aria-hidden="true">
                +
              </span>
            </summary>
            <p className="mt-3 text-sm text-bw-ink-soft leading-relaxed">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
