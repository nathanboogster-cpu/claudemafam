import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd, serviceSchema } from "@/lib/schema";
import { photo } from "@/lib/photos";
import { PATHS, areaPath, business, directionsFrom, dogPriceGroups, getArea, serviceAreas, servicePath, services } from "@/lib/site-data";
import { AreaMap } from "@/components/AreaMap";
import { ClosingBand } from "@/components/ClosingBand";
import { DirectionsButton } from "@/components/Cta";
import { FaqBlock } from "@/components/FaqBlock";
import { ArrowIcon, PinIcon } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { PriceBars } from "@/components/PriceBars";
import { QuickAnswer } from "@/components/QuickAnswer";
import { ReviewCards } from "@/components/ReviewCards";

type Props = { params: Promise<{ area: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return serviceAreas.map((a) => ({ area: a.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { area: slug } = await params;
  const area = getArea(slug);
  if (!area) return {};
  return pageMetadata({
    title: area.metaTitle,
    description: area.metaDescription,
    path: areaPath(area.slug),
    image: photo(area.photo).src,
    imageAlt: photo(area.photo).alt,
  });
}

const link = "font-semibold text-denim underline decoration-denim/40 underline-offset-4 hover:decoration-denim";
const h2 = "text-3xl font-semibold leading-tight text-ink";

export default async function AreaPage({ params }: Props) {
  const { area: slug } = await params;
  const area = getArea(slug);
  if (!area) notFound();

  const path = areaPath(area.slug);
  const loc = area.slug.replace(/-/g, "_");
  const nearby = area.nearby.map((s) => getArea(s)).filter((a): a is NonNullable<typeof a> => Boolean(a));
  const origin = `${area.city}, FL`;

  return (
    <>
      <JsonLd data={serviceSchema(services[0], { path, city: area.city })} />
      <PageHero
        crumbs={[
          { name: "Service Areas", path: PATHS.serviceAreas },
          { name: `${area.city}, ${area.state}`, path },
        ]}
        eyebrow={`${area.city}, ${area.state} · ${area.county}`}
        title={area.h1}
        sub={area.intro}
        location={loc}
        photo={area.photo}
      />

      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-12">
          <QuickAnswer
            question={`Is there a dog and cat groomer near ${area.city}, FL?`}
            answer={`${business.name} is at ${business.addressSpoken} in south Lakeland; ${area.city} is ${area.direction}. ${
              area.driveMinutes ? `It is about ${area.driveMinutes} minutes by car. ` : ""
            }It is a salon, not a mobile groomer, so owners from ${area.city} drop their pet off and pick up the same day. Full dog grooms start at $80 and cat baths are $60. Call ${business.phoneDisplay} or text ${business.textDisplay}.`}
          />

          <section>
            <h2 className={h2}>Getting here from {area.city}</h2>
            <div className="bone-rule mt-4" aria-hidden />
            <div className="mt-6 space-y-4 text-lg text-ink-soft">
              {area.gettingHere.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <DirectionsButton location={`${loc}_route`} href={directionsFrom(origin)} variant="denim" label={`Directions from ${area.city}`} />
              <p className="text-sm text-ink-soft">Opens Google Maps with today&apos;s drive time.</p>
            </div>
          </section>

          <section>
            <h2 className={h2}>{area.focus.h2}</h2>
            <div className="bone-rule mt-4" aria-hidden />
            <div className="mt-6 space-y-4 text-lg text-ink-soft">
              {area.focus.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul className="mt-6 space-y-2">
              {area.focus.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={`${link} inline-flex items-center gap-2`}>
                    {l.label} <ArrowIcon />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="space-y-8 lg:sticky lg:top-28 lg:self-start">
          <AreaMap highlight={area.slug} />
          <PriceBars title="Full dog groom, starting price by size" rows={dogPriceGroups[0].rows} />
          <p className="text-ink-soft">
            Every price, including baths and cats, is on the <Link href={PATHS.pricing} className={link}>pricing page</Link>.
          </p>
        </div>
      </div>

      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <h2 className={h2}>What we groom for {area.city} owners</h2>
          <div className="bone-rule mt-4" aria-hidden />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={servicePath(s.slug)} className="group flex h-full flex-col rounded-3xl border border-line bg-cream p-5 hover:border-denim">
                  <span className="text-xl font-semibold text-ink font-display">{s.name}</span>
                  <span className="mt-2 flex-1 text-ink-soft">{s.card.text}</span>
                  {s.card.from && <span className="mt-3 font-bold text-denim">{s.card.from}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <ReviewCards heading={`What owners say about ${business.shortName}`} />
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <h2 className={h2}>Questions from {area.city} owners</h2>
          <div className="bone-rule mt-4" aria-hidden />
          <div className="mt-8">
            <FaqBlock faqs={area.faqs} />
          </div>
        </div>
      </section>

      {nearby.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-semibold text-ink">Other towns we see pets from</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {nearby.map((a) => (
              <li key={a.slug}>
                <Link href={areaPath(a.slug)} className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-paper px-4 text-sm font-semibold text-denim hover:border-denim">
                  <PinIcon className="h-4 w-4" /> Pet grooming near {a.city}, {a.state}
                </Link>
              </li>
            ))}
            <li>
              <Link href={PATHS.serviceAreas} className="inline-flex min-h-11 items-center rounded-full border border-line bg-paper px-4 text-sm font-semibold text-denim hover:border-denim">
                All service areas
              </Link>
            </li>
          </ul>
        </section>
      )}

      <ClosingBand title={`Bringing your pet in from ${area.city}?`} location={`${loc}_closing`} />
    </>
  );
}
