import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PATHS, photos, priceGroups, servicePages, servicePath, SITE_URL, townPages } from "@/lib/site-data";
import { blogPostPath, getBlogPost } from "@/lib/blog-data";
import { pageMetadata } from "@/lib/metadata";
import { CallButton, TextButton } from "@/components/CTAButton";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd, breadcrumbSchema, serviceSchema } from "@/lib/schema";
import { Eyebrow } from "@/components/Eyebrow";
import { Photo } from "@/components/Photo";
import { BottomCta } from "@/components/BottomCta";
import { CheckIcon, PinIcon } from "@/components/icons";
import { PriceTable } from "@/components/PriceTable";

export function generateStaticParams() {
  return servicePages.map((s) => ({ service: s.slug }));
}

export const dynamicParams = false;

const getService = (slug: string) => servicePages.find((s) => s.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ service: string }> }): Promise<Metadata> {
  const { service: slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({ title: service.seoTitle, description: service.description, path: servicePath(service.slug) });
}

export default async function ServicePage({ params }: { params: Promise<{ service: string }> }) {
  const { service: slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const pageUrl = `${SITE_URL}${servicePath(service.slug)}`;
  const photo = photos[service.photo];
  const guide = getBlogPost(service.guideSlug);
  const others = servicePages.filter((s) => s.slug !== service.slug);
  const group = priceGroups.find((g) => g.id === service.priceGroup);
  const loc = `service_${service.slug.replace(/-/g, "_")}`;

  return (
    <div>
      <Breadcrumbs
        items={[
          { name: "Home", href: PATHS.home },
          { name: "Services", href: PATHS.services },
          { name: service.name, href: servicePath(service.slug) },
        ]}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Services", url: `${SITE_URL}${PATHS.services}` },
          { name: service.name, url: pageUrl },
        ])}
      />
      <JsonLd
        data={serviceSchema({
          pageUrl,
          name: service.schemaName,
          description: service.description,
          offers: group?.rows,
        })}
      />

      <section className="mx-auto max-w-6xl px-4 py-10 grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <Eyebrow>Happy Paws Pet Spa · Lakeland</Eyebrow>
          <h1 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">{service.name} in Lakeland, FL</h1>
          <p className="mt-4 text-lg text-ink-soft">
            {service.hook}
            <br />
            {service.intro}
          </p>
          <p className="mt-4 font-display text-2xl font-bold text-brand">{`From ${service.fromPrice}`}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <CallButton location={`${loc}_top`} />
            <TextButton location={`${loc}_top`} />
          </div>
        </div>
        {photo ? <Photo photo={photo} aspect="square" preload sizes="(max-width: 768px) 100vw, 50vw" /> : null}
      </section>

      <section className="bg-white border-y border-border">
        <div className="mx-auto max-w-6xl px-4 py-12 grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink">What&rsquo;s Included</h2>
            <ul className="mt-4 space-y-3">
              {service.included.map((item) => (
                <li key={item} className="flex items-start gap-2 text-ink-soft">
                  <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-brand" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-ink">Good to Know</h2>
            <ul className="mt-4 space-y-3">
              {service.goodToKnow.map((item) => (
                <li key={item} className="flex items-start gap-2 text-ink-soft">
                  <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-brand" />
                  {item}
                </li>
              ))}
            </ul>
            {guide ? (
              <p className="mt-4 text-sm text-ink-soft">
                More in our guide:{" "}
                <Link href={blogPostPath(guide.slug)} className="font-semibold text-brand hover:underline">
                  {guide.title}
                </Link>
              </p>
            ) : null}
          </div>
        </div>
      </section>

      {group ? (
        <section className="mx-auto max-w-3xl px-4 py-12">
          <h2 className="font-display text-2xl font-bold text-ink">Prices</h2>
          <div className="mt-6">
            <PriceTable ids={[group.id]} />
          </div>
          <p className="mt-2 text-sm text-ink-soft">
            <Link href={PATHS.pricing} className="font-semibold text-brand hover:underline">
              See our full price list →
            </Link>
          </p>
        </section>
      ) : null}

      <section className="bg-white border-y border-border">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="font-display text-xl font-bold text-ink text-center">Our Other Grooming Services</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s) => (
              <Link
                key={s.slug}
                href={servicePath(s.slug)}
                className="rounded-xl border border-border bg-cream p-4 text-sm font-semibold text-brand hover:bg-cream-deep"
              >
                {s.name} →
              </Link>
            ))}
          </div>
          <h2 className="mt-10 font-display text-xl font-bold text-ink text-center">{service.name} Near You</h2>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <Link href={PATHS.home} className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-border bg-white px-4 text-sm font-semibold text-brand hover:bg-cream-deep">
              <PinIcon className="h-4 w-4" /> Lakeland
            </Link>
            {townPages.map((t) => (
              <Link
                key={t.slug}
                href={t.slug}
                className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-border bg-white px-4 text-sm font-semibold text-brand hover:bg-cream-deep"
              >
                <PinIcon className="h-4 w-4" /> {t.city}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <BottomCta title={`Book ${service.name.toLowerCase()} in Lakeland`} location={`${loc}_bottom`} />
    </div>
  );
}
