import Link from "next/link";
import { business, PATHS, photos, SITE_URL } from "@/lib/site-data";
import { pageMetadata } from "@/lib/metadata";
import { CallButton, TextButton } from "@/components/CTAButton";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { CheckIcon } from "@/components/icons";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Eyebrow } from "@/components/Eyebrow";
import { StatBand } from "@/components/StatBand";
import { BottomCta } from "@/components/BottomCta";
import { Photo } from "@/components/Photo";
import { RecentWork } from "@/components/RecentWork";

export const metadata = pageMetadata({
  title: "About Happy Paws Pet Spa | Dog & Cat Groomer, Lakeland FL",
  description:
    "Happy Paws Pet Spa is a woman-owned dog and cat grooming salon on Florida Ave S in Lakeland, FL, owned by Laura Schulhofer. 4.6 stars on Google.",
  path: PATHS.about,
});

const howWeGroom = [
  "Dogs of every size, from Chihuahuas to Cane Corsos, and cats of every breed.",
  "Every haircut includes ears, glands, nails, foot pads and dematting.",
  "Very old dogs, and dogs other salons have turned away, when we can groom them safely.",
  "Prices on our website, so you know roughly what to expect.",
];

export default function AboutPage() {
  return (
    <div>
      <Breadcrumbs items={[{ name: "Home", href: PATHS.home }, { name: "About", href: PATHS.about }]} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "About", url: `${SITE_URL}${PATHS.about}` },
        ])}
      />

      <section className="mx-auto max-w-6xl px-4 py-10 grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <Eyebrow>About</Eyebrow>
          <h1 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">About Happy Paws Pet Spa</h1>
          <p className="mt-4 text-lg text-ink-soft">
            Who will be grooming your pet?
            <br />
            A woman-owned Lakeland salon that grooms dogs and cats, owned by {business.owner}.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <CallButton location="about_top" />
            <TextButton location="about_top" />
          </div>
        </div>
        {photos.about ? <Photo photo={photos.about} aspect="portrait" preload /> : null}
      </section>

      <StatBand />

      <section className="bg-white border-b border-border">
        <div className="mx-auto max-w-6xl px-4 py-12 grid gap-10 md:grid-cols-2">
          <div>
            <Eyebrow>Our Salon</Eyebrow>
            <h2 className="mt-1 font-display text-2xl font-bold text-ink">A Lakeland Salon for Dogs and Cats</h2>
            <p className="mt-4 text-ink-soft leading-relaxed">
              Happy Paws Pet Spa is on Florida Ave S in Lakeland, and pet owners come to us from across Polk County and along I-4. We have
              more than 300 reviews on Google, where cat grooming, Yorkie cuts, lion cuts and senior dogs are some of the things people
              mention most.
            </p>
            <p className="mt-4 text-ink-soft leading-relaxed">
              {business.owner} owns the salon. Laura and her team take on the pets other places won&rsquo;t: very old dogs, cats that need
              a lion cut, and dogs that have been turned away elsewhere, as long as they can groom them safely.
            </p>
          </div>
          <div>
            <Eyebrow>Our Approach</Eyebrow>
            <h2 className="mt-1 font-display text-2xl font-bold text-ink">How We Groom</h2>
            <ul className="mt-4 space-y-3">
              {howWeGroom.map((item) => (
                <li key={item} className="flex items-start gap-2 text-ink-soft">
                  <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-brand" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink-soft">
              <Link href={PATHS.services} className="font-semibold text-brand hover:underline">
                See all our services →
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <RecentWork offset={2} />
      </section>

      <section className="bg-white border-y border-border">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <WhyChooseUs />
        </div>
      </section>

      <BottomCta title="Come meet us in Lakeland" location="about_bottom" />
    </div>
  );
}
