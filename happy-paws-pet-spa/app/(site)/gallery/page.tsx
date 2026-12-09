import Link from "next/link";
import { galleryPhotos, PATHS, SITE_URL } from "@/lib/site-data";
import { pageMetadata } from "@/lib/metadata";
import { CallButton, TextButton } from "@/components/CTAButton";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { Eyebrow } from "@/components/Eyebrow";
import { GalleryPhotoCard } from "@/components/GalleryPhotoCard";
import { StatBand } from "@/components/StatBand";
import { BottomCta } from "@/components/BottomCta";

export const metadata = pageMetadata({
  title: "Dog & Cat Grooming Photos | Happy Paws Pet Spa, Lakeland FL",
  description:
    "Real dogs and cats groomed at Happy Paws Pet Spa in Lakeland, FL: breed cuts, doodles, cat haircuts and more. Call (863) 644-4223.",
  path: PATHS.gallery,
});

export default function GalleryPage() {
  return (
    <div>
      <Breadcrumbs items={[{ name: "Home", href: PATHS.home }, { name: "Gallery", href: PATHS.gallery }]} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Gallery", url: `${SITE_URL}${PATHS.gallery}` },
        ])}
      />

      <section className="mx-auto max-w-6xl px-4 py-10 text-center">
        <Eyebrow>Recent Work</Eyebrow>
        <h1 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">Grooming Gallery</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-ink-soft">
          Wondering what a groom will look like on your pet?
          <br />
          Here are real dogs and cats, groomed at our Lakeland salon.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <CallButton location="gallery_top" />
          <TextButton location="gallery_top" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-12">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {galleryPhotos.map((p) => (
            <GalleryPhotoCard
              key={p.src}
              photo={p}
              label="Groomed at Happy Paws"
              aspect="portrait"
              sizes="(max-width: 640px) 50vw, 33vw"
            />
          ))}
        </div>
        <p className="mt-8 text-center text-ink-soft">
          Want this for your pet?{" "}
          <Link href={PATHS.pricing} className="font-semibold text-brand hover:underline">
            See our prices
          </Link>{" "}
          or{" "}
          <Link href={PATHS.services} className="font-semibold text-brand hover:underline">
            browse our services
          </Link>
          .
        </p>
      </section>

      <StatBand />

      <BottomCta title="Like what you see?" body="Call or text to book your pet's groom." location="gallery_bottom" />
    </div>
  );
}
