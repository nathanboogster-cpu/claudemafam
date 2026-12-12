import { bookingSteps } from "@/lib/site-data";
import { PawIcon } from "./icons";

// Three steps joined by a dotted trail that draws itself as it scrolls in.
export function ProcessSteps({ noun = "pet" }: { noun?: string }) {
  return (
    <ol className="relative grid gap-6 md:grid-cols-3">
      <svg className="absolute left-0 right-0 top-9 hidden h-2 w-full md:block" viewBox="0 0 100 2" preserveAspectRatio="none" aria-hidden>
        <line x1="16" y1="1" x2="84" y2="1" stroke="#f5a623" strokeWidth="3" strokeDasharray="0.5 2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
      {bookingSteps.map((step, i) => (
        <li key={step.title} className="reveal relative rounded-3xl border border-line bg-paper p-6 text-center">
          <span className="relative mx-auto grid place-items-center rounded-full bg-denim text-white ring-8 ring-cream" style={{ width: 72, height: 72 }}>
            <PawIcon className="absolute h-14 w-14 text-white/15" />
            <span className="relative font-display text-3xl font-semibold">{i + 1}</span>
          </span>
          <h3 className="mt-4 text-xl font-semibold text-ink">{step.title}</h3>
          <p className="mt-2 text-ink-soft">{step.text.replace("your pet", `your ${noun}`).replace("pet's", `${noun}'s`).replace("comfortable pet", `comfortable ${noun}`)}</p>
        </li>
      ))}
    </ol>
  );
}
