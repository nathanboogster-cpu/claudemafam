import Link from "next/link";
import { business, PATHS, SITE_URL, townPages } from "@/lib/site-data";
import { pageMetadata } from "@/lib/metadata";
import { CallButton, TextButton } from "@/components/CTAButton";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { ServiceAreaSection } from "@/components/ServiceAreaSection";
import { Eyebrow } from "@/components/Eyebrow";
import { BottomCta } from "@/components/BottomCta";

export const metadata = pageMetadata({
  title: "Pet Groomer Serving Polk County & Tampa | Happy Paws Pet Spa",
  description: "Dog and cat grooming in Lakeland for Bartow, Mulberry, Plant City, Auburndale, Winter Haven, Haines City and Tampa, with drive times. (863) 644-4223.",
  path: PATHS.serviceArea,
});

export default function ServiceAreaPage() {
  return (
    <div>
      <Breadcrumbs items={[{ name: "Home", href: PATHS.home }, { name: "Service Area", href: PATHS.serviceArea }]} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Service Area", url: `${SITE_URL}${PATHS.serviceArea}` },
        ])}
      />

      <section className="mx-auto max-w-6xl px-4 py-10">
        <Eyebrow>Service Area</Eyebrow>
        <h1 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">Grooming for Polk County and Beyond</h1>
        <p className="mt-4 max-w-2xl text-lg text-ink-soft">
          Our one salon is on Florida Ave S in Lakeland.
          <br />
          Dog and cat owners drive in from across Polk County and along I-4.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <CallButton location="service_area_top" />
          <TextButton location="service_area_top" />
        </div>
      </section>

      <section className="bg-white border-y border-border">
        <div className="mx-auto max-w-4xl px-4 py-12">
          <h2 className="font-display text-2xl font-bold text-ink">Drive Times to Our Salon</h2>
          <p className="mt-2 text-sm text-ink-soft">
            From Google Maps driving directions to {business.addressFull}. Real times vary with traffic.
          </p>
          <table className="mt-6 w-full text-sm">
            <caption className="sr-only">Drive times from each town to Happy Paws Pet Spa</caption>
            <thead>
              <tr className="border-b border-border text-left text-ink">
                <th scope="col" className="py-2 pr-4">Town</th>
                <th scope="col" className="py-2 pr-4">Distance</th>
                <th scope="col" className="py-2">Drive</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-ink-soft">
              {townPages.map((t) => (
                <tr key={t.slug}>
                  <th scope="row" className="py-2 pr-4 text-left">
                    <Link href={t.slug} className="inline-flex min-h-6 items-center font-semibold text-brand hover:underline">
                      {t.city}, FL
                    </Link>
                  </th>
                  <td className="py-2 pr-4">{t.miles} mi</td>
                  <td className="py-2">about {t.minutes} min</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <ServiceAreaSection />
      </section>

      <BottomCta title="Find the salon" location="service_area_bottom" />
    </div>
  );
}
