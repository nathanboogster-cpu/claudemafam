import { PATHS } from "@/lib/site-data";
import { CallButton, LinkButton } from "./Cta";
import { PawIcon } from "./icons";

export function NotFoundContent() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <PawIcon className="h-20 w-20 text-denim" />
      <h1 className="mt-6 text-4xl font-semibold text-ink">We couldn&apos;t find that page</h1>
      <p className="mt-4 text-lg text-ink-soft">The page may have moved when we rebuilt the site. Everything you need is a tap away.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <CallButton location="not_found" />
        <LinkButton href={PATHS.home} label="Back to the home page" />
        <LinkButton href={PATHS.services} label="See our services" />
      </div>
    </section>
  );
}
