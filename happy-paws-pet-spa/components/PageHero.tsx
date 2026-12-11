import { Breadcrumbs } from "./Breadcrumbs";
import { CtaPair } from "./Cta";
import { GoogleBadge } from "./GoogleRating";
import { PawIcon } from "./icons";
import { Pic } from "./Pic";

// The top of every page below the home page: breadcrumbs, the one H1, a
// one-line promise, the call and text buttons in the first screen, and
// (where it helps) the page's main photo.
export function PageHero({
  crumbs,
  eyebrow,
  title,
  sub,
  location,
  photo,
  photoAspect = "wide",
  cta = true,
  children,
}: {
  crumbs: { name: string; path: string }[];
  eyebrow?: string;
  title: string;
  sub?: string;
  location: string;
  photo?: string;
  photoAspect?: "wide" | "square" | "portrait" | "tall";
  cta?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sky to-cream">
      <PawIcon className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rotate-12 text-denim/[0.06]" />
      <div className={`relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-8 sm:px-6 sm:py-12 ${photo ? "lg:grid-cols-[1.15fr_1fr] lg:gap-14" : ""}`}>
        <div>
          <Breadcrumbs items={crumbs} />
          {eyebrow && <p className="mt-6 text-sm font-bold uppercase tracking-[0.18em] text-denim">{eyebrow}</p>}
          <h1 className={`${eyebrow ? "mt-2" : "mt-6"} max-w-3xl text-4xl font-bold leading-[1.1] text-ink sm:text-5xl`}>{title}</h1>
          <div className="bone-rule mt-5" aria-hidden />
          {sub && <p className="mt-5 max-w-2xl text-lg text-ink-soft sm:text-xl">{sub}</p>}
          {cta && (
            <>
              <CtaPair location={`${location}_hero`} className="mt-7" />
              <GoogleBadge className="mt-6" />
            </>
          )}
          {children}
        </div>
        {photo && (
          <div className="mx-auto w-full max-w-md lg:max-w-none">
            <Pic slug={photo} aspect={photoAspect} eager sizes="(max-width: 1024px) 90vw, 42vw" className="shadow-xl shadow-navy/15" />
          </div>
        )}
      </div>
    </section>
  );
}
