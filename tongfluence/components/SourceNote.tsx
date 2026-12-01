import { SOURCES } from "@/lib/site-data";

// A one-line citation under a passage that states how Google works. The
// link goes to Google's own page, so the claim can be checked at its source.
export function SourceNote({ source, className = "" }: { source: keyof typeof SOURCES; className?: string }) {
  const s = SOURCES[source];
  return (
    <p className={`text-xs leading-relaxed text-tf-ink-soft ${className}`}>
      Source:{" "}
      <a
        href={s.href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-tf-brown-dark underline underline-offset-4 hover:text-tf-brown-darker"
      >
        {s.label}
      </a>
    </p>
  );
}
