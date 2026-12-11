import type { Faq } from "@/lib/site-data";
import { JsonLd, faqSchema } from "@/lib/schema";

// Native <details> questions: they work without script and the answers are
// in the HTML for crawlers and answer engines. Pass `schema` to also emit
// FAQPage data from the very same strings.
export function FaqBlock({ faqs, schema = true, openFirst = false }: { faqs: Faq[]; schema?: boolean; openFirst?: boolean }) {
  return (
    <>
      {schema && <JsonLd data={faqSchema(faqs)} />}
      <div className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-paper">
        {faqs.map((f, i) => (
          <details key={f.question} open={openFirst && i === 0} className="group">
            <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-lg font-semibold text-ink hover:bg-sky/60 sm:px-7">
              <h3 className="font-sans text-lg font-semibold">{f.question}</h3>
              <span className="faq-plus grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sky text-xl leading-none text-denim transition-transform" aria-hidden>
                +
              </span>
            </summary>
            <p className="px-5 pb-5 text-ink-soft sm:px-7">{f.answer}</p>
          </details>
        ))}
      </div>
    </>
  );
}
