import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd, imageGallerySchema } from "@/lib/schema";
import { photoList } from "@/lib/photos";
import { PATHS, servicePath } from "@/lib/site-data";
import { ClosingBand } from "@/components/ClosingBand";
import { PageHero } from "@/components/PageHero";

export const metadata = pageMetadata({
  title: "Dog & Cat Grooming Photos | Lakeland, FL",
  description:
    "Photos of real dogs and cats groomed at Happy Paws Pet Spa in Lakeland, FL: Yorkie cuts, teddy bear doodles, Pomeranians, Persian cats and lion cuts.",
  path: PATHS.gallery,
  image: "/photos/white-doodle-teddy-bear-cut.webp",
});

const link = "font-semibold text-denim underline decoration-denim/40 underline-offset-4 hover:decoration-denim";

const groups = [
  { id: "small-dogs", title: "Small dogs and breed cuts", tag: "small" as const, href: servicePath("dog-grooming"), linkLabel: "Dog grooming in Lakeland" },
  { id: "doodles", title: "Doodles and poodles", tag: "doodle" as const, href: servicePath("doodle-poodle-grooming"), linkLabel: "Doodle and poodle grooming" },
  { id: "cats", title: "Cats", tag: "cat" as const, href: servicePath("cat-grooming"), linkLabel: "Cat grooming and lion cuts" },
  { id: "at-work", title: "On the grooming table", tag: "team" as const, href: PATHS.about, linkLabel: "About Happy Paws Pet Spa" },
];

export default function GalleryPage() {
  // Each photo appears once, in the first group whose tag it carries.
  const used = new Set<string>();
  const sections = groups.map((g) => {
    const photos = photoList.filter((p) => p.tags.includes(g.tag) && !used.has(p.slug) && (g.tag === "team" || !p.tags.includes("team")));
    photos.forEach((p) => used.add(p.slug));
    return { ...g, photos };
  });

  return (
    <>
      <JsonLd data={imageGallerySchema(photoList)} />
      <PageHero
        crumbs={[{ name: "Gallery", path: PATHS.gallery }]}
        eyebrow="Gallery"
        title="Dog & Cat Grooming Photos from Our Lakeland Salon"
        sub="Every photo is a real pet groomed at Happy Paws Pet Spa. No stock pictures."
        location="gallery"
      />

      {sections.map((g, i) => (
        <section key={g.id} id={g.id} className={i % 2 ? "bg-paper" : ""}>
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl font-semibold text-ink">{g.title}</h2>
                <div className="bone-rule mt-4" aria-hidden />
              </div>
              <Link href={g.href} className={link}>{g.linkLabel}</Link>
            </div>
            <ul className="mt-8 columns-2 gap-4 md:columns-3 lg:columns-4 [&>li]:mb-4">
              {g.photos.map((p) => (
                <li key={p.slug} className="reveal break-inside-avoid overflow-hidden rounded-3xl bg-sky">
                  <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw" className="h-auto w-full transition duration-500 hover:scale-105" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <ClosingBand title="Want your pet to look like this?" text="Bring a photo of the cut you like, or tell us what you want when you call." location="gallery_closing" />
    </>
  );
}
