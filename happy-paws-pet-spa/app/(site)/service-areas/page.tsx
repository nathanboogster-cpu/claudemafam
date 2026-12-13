import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { PATHS, areaPath, business, directionsFrom, serviceAreas, servicePath } from "@/lib/site-data";
import { AreaMap } from "@/components/AreaMap";
import { ClosingBand } from "@/components/ClosingBand";
import { DirectionsButton } from "@/components/Cta";
import { ArrowIcon } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { Pic } from "@/components/Pic";
import { QuickAnswer } from "@/components/QuickAnswer";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata = pageMetadata({
  title: "Pet Grooming Near Lakeland, FL: Towns We Serve",
  description:
    "Happy Paws Pet Spa is in south Lakeland, FL. Owners bring dogs and cats from Bartow, Mulberry, Auburndale, Winter Haven and Plant City. Call (863) 644-4223.",
  path: PATHS.serviceAreas,
});

const container = "mx-auto max-w-7xl px-4 sm:px-6";
const link = "font-semibold text-denim underline decoration-denim/40 underline-offset-4 hover:decoration-denim";

export default function ServiceAreasPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Service Areas", path: PATHS.serviceAreas }]}
        eyebrow="Service areas"
        title="Dog & Cat Grooming for Lakeland and Nearby Towns"
        sub="One salon in south Lakeland. Owners bring their pets in from across the city and from the towns around it."
        location="service_areas"
      />

      <section className={`${container} py-12 sm:py-14`}>
        <QuickAnswer
          question="Which towns does Happy Paws Pet Spa groom for?"
          answer={`${business.name} is a salon at ${business.addressSpoken} in south Lakeland, FL, not a mobile groomer. Most customers live in Lakeland. Others drive in from ${serviceAreas
            .map((a) => a.city)
            .join(", ")
            .replace(/, ([^,]*)$/, " and $1")}. Everyone drops off at the same salon on South Florida Avenue.`}
        />
      </section>

      <section className={`${container} grid items-start gap-10 pb-16 sm:pb-20 lg:grid-cols-2 lg:gap-16`}>
        <div>
          <SectionHeading
            eyebrow="The map"
            title="Where the salon is, and who drives in"
            intro="The amber pin is the salon. Tap a town to see the way in from there and what owners from that town usually book."
          />
          <p className="mt-6 text-ink-soft">
            In Lakeland itself? Start with <Link href={servicePath("dog-grooming")} className={link}>dog grooming in Lakeland</Link> or{" "}
            <Link href={servicePath("cat-grooming")} className={link}>cat grooming in Lakeland</Link>, or go straight to{" "}
            <Link href={PATHS.contact} className={link}>the map and our hours</Link>.
          </p>
          <div className="mt-7">
            <DirectionsButton location="service_areas_map" variant="denim" />
          </div>
        </div>
        <AreaMap />
      </section>

      <section className="bg-paper">
        <div className={`${container} py-16 sm:py-20`}>
          <SectionHeading eyebrow="Town by town" title="Coming from one of these towns?" />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {serviceAreas.map((a) => (
              <li key={a.slug} className="reveal flex flex-col overflow-hidden rounded-3xl border border-line bg-cream">
                <Pic slug={a.photo} aspect="wide" rounded="rounded-none" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-2xl font-semibold text-ink">
                    {a.city}, {a.state}
                  </h3>
                  <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-denim">{a.direction}</p>
                  <p className="mt-3 flex-1 text-ink-soft">{a.metaDescription.split(". ")[0]}.</p>
                  <div className="mt-5 flex flex-col gap-2">
                    <Link href={areaPath(a.slug)} className={`${link} inline-flex items-center gap-2`}>
                      Pet grooming near {a.city} <ArrowIcon />
                    </Link>
                    <a
                      href={directionsFrom(`${a.city}, FL`)}
                      target="_blank"
                      rel="noopener"
                      data-track="hp_directions_click"
                      data-loc={`service_areas_${a.slug.replace(/-/g, "_")}`}
                      className="text-sm font-semibold text-ink-soft underline underline-offset-4 hover:text-denim"
                    >
                      Live drive time from {a.city}
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingBand title="Wherever you're driving from, booking is the same" text={`Call ${business.phoneDisplay} or text ${business.textDisplay}, then drop off at ${business.addressSpoken}, Lakeland.`} location="service_areas_closing" />
    </>
  );
}
