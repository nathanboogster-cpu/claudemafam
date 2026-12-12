import { PawIcon } from "./icons";

// The page's main question, answered in two or three plain sentences near
// the top. This is the passage search engines lift for featured snippets and
// AI assistants quote, so it names the business, the place and the figures.
export function QuickAnswer({ question, answer, className = "" }: { question: string; answer: string; className?: string }) {
  return (
    <aside aria-label="Quick answer" className={`reveal relative overflow-hidden rounded-3xl border-2 border-denim/15 bg-paper p-6 shadow-sm sm:p-8 ${className}`}>
      <PawIcon className="absolute -right-5 -top-5 h-28 w-28 rotate-12 text-sky" />
      <p className="relative text-xs font-bold uppercase tracking-[0.18em] text-denim">Quick answer</p>
      <h2 className="relative mt-2 text-2xl font-semibold text-ink">{question}</h2>
      <p className="relative mt-3 text-lg text-ink-soft">{answer}</p>
    </aside>
  );
}
