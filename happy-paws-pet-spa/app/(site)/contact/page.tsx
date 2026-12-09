import { business, hours, PATHS, SITE_URL } from "@/lib/site-data";
import { pageMetadata } from "@/lib/metadata";
import { CallButton, DirectionsButton, DirectionsLink, EmailLink, PhoneLink, TextButton, TextLink } from "@/components/CTAButton";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { Eyebrow } from "@/components/Eyebrow";

export const metadata = pageMetadata({
  title: "Contact Happy Paws Pet Spa | Lakeland, FL Groomer",
  description:
    "Call or text Happy Paws Pet Spa at (863) 644-4223, or visit 5131 Florida Ave S #6, Lakeland, FL 33813. Open Tuesday to Saturday, 8 to 5.",
  path: PATHS.contact,
});

export default function ContactPage() {
  return (
    <div>
      <Breadcrumbs items={[{ name: "Home", href: PATHS.home }, { name: "Contact", href: PATHS.contact }]} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Contact", url: `${SITE_URL}${PATHS.contact}` },
        ])}
      />

      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="text-center">
          <Eyebrow>Contact</Eyebrow>
          <h1 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">Contact Happy Paws Pet Spa</h1>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-ink-soft">Call or text to book. Walk in for nail trims.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <CallButton location="contact_top" />
            <TextButton location="contact_top" />
            <DirectionsButton location="contact_top" variant="ghost" />
          </div>
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
            <h2 className="font-display text-lg font-bold text-ink">Address</h2>
            <address className="mt-3 not-italic text-ink-soft">
              {business.addressLine1}
              <br />
              {business.addressCity}, {business.addressState} {business.addressZip}
            </address>
            <DirectionsLink location="contact_address" className="mt-1 inline-flex min-h-[44px] items-center" />
          </div>
          <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
            <h2 className="font-display text-lg font-bold text-ink">Hours</h2>
            <ul className="mt-3 text-sm text-ink-soft">
              {hours.rows.map((r) => (
                <li key={r.day} className="flex justify-between gap-3">
                  <span>{r.day}</span>
                  <span>{r.time}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
            <h2 className="font-display text-lg font-bold text-ink">Call or Text</h2>
            <PhoneLink location="contact_phone" className="mt-2 inline-flex min-h-[44px] items-center" />
            <TextLink location="contact_phone" className="inline-flex min-h-[44px] items-center" />
          </div>
          <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
            <h2 className="font-display text-lg font-bold text-ink">Email</h2>
            <EmailLink location="contact_email" className="mt-2 inline-flex min-h-[44px] items-center" />
            <p className="mt-1 text-sm text-ink-soft">For booking, a call or text is fastest.</p>
          </div>
        </div>

      </section>
    </div>
  );
}
