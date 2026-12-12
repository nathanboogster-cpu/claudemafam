import Link from "next/link";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";

// Visible breadcrumbs and the BreadcrumbList schema, built from the same
// items so they can never disagree.
export function Breadcrumbs({ items, onDark = false }: { items: { name: string; path: string }[]; onDark?: boolean }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbSchema(all)} />
      <nav aria-label="Breadcrumb" className={`text-sm ${onDark ? "text-white/80" : "text-ink-soft"}`}>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {all.map((item, i) => (
            <li key={item.path} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden>/</span>}
              {i === all.length - 1 ? (
                <span aria-current="page" className={onDark ? "text-white" : "text-ink"}>
                  {item.name}
                </span>
              ) : (
                <Link href={item.path} className="underline decoration-1 underline-offset-4 hover:decoration-2">
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
