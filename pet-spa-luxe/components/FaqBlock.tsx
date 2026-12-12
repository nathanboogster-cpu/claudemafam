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
    <section className={`font-psl-sans ${className}`}>
      {title ? (
        <div className="text-center">
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          <h2 className="mt-1 font-psl-display text-2xl font-bold text-psl-ink sm:text-3xl">
            {title}
          </h2>
        </div>
      ) : null}
      <div className="mx-auto mt-8 max-w-3xl space-y-3">
        {items.map((item) => (
          <details
            key={item.question}
            className="reveal group rounded-2xl border border-psl-border bg-white shadow-sm transition-shadow hover:shadow-md open:shadow-md"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-2xl p-5 font-semibold text-psl-ink transition-colors hover:text-psl-brass-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-psl-brass-dark">
              {item.question}
              <span
                className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-psl-cream-deep text-base leading-none text-psl-brass-dark transition-transform duration-300 group-open:rotate-45"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <p className="-mt-2 px-5 pb-5 text-sm text-psl-ink-soft leading-relaxed">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
