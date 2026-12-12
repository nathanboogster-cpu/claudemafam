import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd, serviceSchema } from "@/lib/schema";
import { postsForService } from "@/lib/blog-data";
import { photo } from "@/lib/photos";
import { PATHS, areaPath, business, getService, serviceAreas, servicePath, services, type ServiceSection } from "@/lib/site-data";
import { ClosingBand } from "@/components/ClosingBand";
import { CallButton, TextButton } from "@/components/Cta";
import { FaqBlock } from "@/components/FaqBlock";
import { GroomIncludes } from "@/components/GroomIncludes";
import { GroomRhythm } from "@/components/GroomRhythm";
import { ArrowIcon, CheckIcon, ClockIcon, PinIcon } from "@/components/icons";
import { MatScale } from "@/components/MatScale";
import { PageHero } from "@/components/PageHero";
import { Pic } from "@/components/Pic";
import { PriceBars } from "@/components/PriceBars";
import { PriceTable } from "@/components/PriceTable";
import { ProcessSteps } from "@/components/ProcessSteps";
import { QuickAnswer } from "@/components/QuickAnswer";
import { RelatedArticles } from "@/components/RelatedArticles";
import { ReviewCards } from "@/components/ReviewCards";

type Props = { params: Promise<{ service: string }> };

// Only the services in lib/site-data.ts exist; anything else is a 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ service: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { service: slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: servicePath(service.slug),
    image: photo(service.heroPhoto).src,
    imageAlt: photo(service.heroPhoto).alt,
  });
}

const link = "font-semibold text-denim underline decoration-denim/40 underline-offset-4 hover:decoration-denim";
const h2 = "text-3xl font-semibold leading-tight text-ink";
const noun: Record<string, string> = { "cat-grooming": "cat", "puppy-grooming": "puppy" };

function Section({ section, slug }: { section: ServiceSection; slug: string }) {
  const pet = noun[slug] ?? "dog";
  return (
    <section>
      <h2 className={h2}>{section.h2}</h2>
      <div className="bone-rule mt-4" aria-hidden />
      <div className="mt-6 space-y-5 text-lg text-ink-soft">
        {section.kind === "text" && section.paragraphs.map((p) => <p key={p}>{p}</p>)}

        {section.kind === "list" && (
          <>
            {section.intro && <p>{section.intro}</p>}
            <ul className="grid gap-3 sm:grid-cols-2">
              {section.items.map((item) => (
                <li key={item} className="reveal flex gap-3 rounded-2xl border border-line bg-paper p-4 text-base text-ink">
                  <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-denim" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            {section.outro && <p>{section.outro}</p>}
          </>
        )}

        {section.kind === "prices" && (
          <>
            {section.intro && <p>{section.intro}</p>}
            <div className="grid gap-5 text-base xl:grid-cols-2">
              <PriceTable caption={section.h2} rows={section.rows} firstCol="Service" />
              <PriceBars title="Starting price, compared" rows={section.rows.filter((r) => r.from >= 30)} />
            </div>
            {section.outro && <p>{section.outro}</p>}
            <p>
              <Link href={PATHS.pricing} className={`${link} inline-flex items-center gap-2`}>
                Full price list and price finder <ArrowIcon />
              </Link>
            </p>
          </>
        )}

        {section.kind === "includes" && (
          <>
            <p>{section.intro}</p>
            <div className="text-base">
              <GroomIncludes />
            </div>
            <p>{section.outro}</p>
          </>
        )}

        {section.kind === "matting" && (
          <>
            {section.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="text-base">
              <MatScale pet={pet === "cat" ? "cat" : "dog"} />
            </div>
          </>
        )}

        {section.kind === "steps" && (
          <>
            <div className="text-base">
              <ProcessSteps noun={pet} />
            </div>
            {section.outro && <p>{section.outro}</p>}
          </>
        )}

        {section.kind === "rhythm" && (
          <>
            {section.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="text-base">
              <GroomRhythm />
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default async function ServicePage({ params }: Props) {
  const { service: slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const path = servicePath(service.slug);
  const posts = postsForService(service.slug);
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <JsonLd data={serviceSchema(service, { path })} />
      <PageHero
        crumbs={[
          { name: "Services", path: PATHS.services },
          { name: service.name, path },
        ]}
        title={service.h1}
        sub={service.heroSub}
        location={service.slug.replace(/-/g, "_")}
        photo={service.heroPhoto}
        photoAspect="wide"
      />

      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-14">
        <div className="min-w-0 space-y-14">
          <QuickAnswer question={service.quickQuestion} answer={service.quickAnswer} />
          {service.sections.map((section) => (
            <Section key={section.h2} section={section} slug={service.slug} />
          ))}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl bg-denim p-6 text-white shadow-lg shadow-navy/15">
            <p className="font-display text-2xl font-semibold">Book {service.name.toLowerCase()}</p>
            <p className="mt-2 text-white/85">Call or text. Tell us the breed, the size and what they need.</p>
            <div className="mt-5 flex flex-col gap-3">
              <CallButton location={`${service.slug.replace(/-/g, "_")}_aside`} />
              <TextButton location={`${service.slug.replace(/-/g, "_")}_aside`} variant="light" />
            </div>
            <ul className="mt-5 space-y-2 text-sm text-white/90">
              <li className="flex gap-2">
                <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-amber" /> {business.hoursLong}
              </li>
              <li className="flex gap-2">
                <PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-amber" /> {business.addressLine1}, {business.addressCity}, {business.addressState}{" "}
                {business.addressZip}
              </li>
            </ul>
          </div>
          <div className="grid grid-cols-3 gap-3 lg:grid-cols-1">
            {service.sidePhotos.map((s) => (
              <Pic key={s} slug={s} aspect="square" sizes="(max-width: 1024px) 33vw, 21rem" />
            ))}
          </div>
        </aside>
      </div>

      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <ReviewCards topic={service.reviewTopic} heading={`What owners say about ${service.name.toLowerCase()} at Happy Paws`} />
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <h2 className={h2}>{service.name} questions</h2>
        <div className="bone-rule mt-4" aria-hidden />
        <div className="mt-8">
          <FaqBlock faqs={service.faqs} />
        </div>
      </section>

      <RelatedArticles posts={posts} title={`${service.name} guides`} />

      <section className="bg-paper">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold text-ink">More grooming at Happy Paws</h2>
            <ul className="mt-4 space-y-2">
              {others.map((s) => (
                <li key={s.slug}>
                  <Link href={servicePath(s.slug)} className={link}>{s.h1}</Link>
                </li>
              ))}
              <li>
                <Link href={PATHS.pricing} className={link}>Grooming prices for every size</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-ink">{service.name} for nearby towns</h2>
            <p className="mt-4 text-ink-soft">The salon is in south Lakeland. Owners also bring pets in from:</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {serviceAreas.map((a) => (
                <li key={a.slug}>
                  <Link href={areaPath(a.slug)} className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-cream px-4 text-sm font-semibold text-denim hover:border-denim">
                    <PinIcon className="h-4 w-4" /> {a.city}, {a.state}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ClosingBand title={`Book ${service.name.toLowerCase()} in Lakeland`} location={`${service.slug.replace(/-/g, "_")}_closing`} />
    </>
  );
}
