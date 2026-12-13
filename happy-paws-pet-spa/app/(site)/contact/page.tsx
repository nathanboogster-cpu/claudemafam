import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd, profilePageSchema } from "@/lib/schema";
import { PATHS, areaPath, business, serviceAreas } from "@/lib/site-data";
import { ContactForm } from "@/components/ContactForm";
import { CallButton, DirectionsButton, EmailLink, PhoneLink, TextButton, TextLink } from "@/components/Cta";
import { HoursWeek } from "@/components/HoursWeek";
import { ChatIcon, ClockIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata = pageMetadata({
  title: "Contact Happy Paws Pet Spa | Lakeland, FL Groomer",
  exactTitle: true,
  description:
    "Call (863) 644-4223 or text (863) 393-6530 to book dog or cat grooming. Happy Paws Pet Spa, 5131 Florida Ave S #6, Lakeland, FL 33813. Open Tue–Sat 8am–5pm.",
  path: PATHS.contact,
});

const container = "mx-auto max-w-7xl px-4 sm:px-6";
const link = "font-semibold text-denim underline decoration-denim/40 underline-offset-4 hover:decoration-denim";
const row = "flex gap-4 rounded-3xl border border-line bg-paper p-5 [&>div]:min-w-0 [overflow-wrap:anywhere]";
const icon = "mt-0.5 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sky text-denim";

export default function ContactPage() {
  return (
    <>
      <JsonLd data={profilePageSchema("ContactPage", PATHS.contact, `Contact ${business.name}`)} />
      <PageHero
        crumbs={[{ name: "Contact", path: PATHS.contact }]}
        eyebrow="Contact"
        title="Contact Happy Paws Pet Spa in Lakeland, FL"
        sub="The fastest way to book is to call or text. Tell us your pet's breed, size and what they need."
        location="contact"
        cta={false}
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <CallButton location="contact_hero" />
          <TextButton location="contact_hero" />
          <DirectionsButton location="contact_hero" />
        </div>
      </PageHero>

      <section className={`${container} grid gap-10 py-14 lg:grid-cols-2 lg:gap-16`}>
        <div className="min-w-0">
          <SectionHeading eyebrow="Reach us" title="Phone, text, email and address" />
          <ul className="mt-8 space-y-4">
            <li className={row}>
              <span className={icon}><PhoneIcon /></span>
              <div>
                <h3 className="font-sans text-base font-bold text-ink">Call</h3>
                <PhoneLink location="contact_details" className={`${link} text-lg`} />
              </div>
            </li>
            <li className={row}>
              <span className={icon}><ChatIcon /></span>
              <div>
                <h3 className="font-sans text-base font-bold text-ink">Text</h3>
                <TextLink location="contact_details" className={`${link} text-lg`}>Text {business.textDisplay}</TextLink>
                <p className="mt-1 text-sm text-ink-soft">Our main line is a landline and can&apos;t receive texts, so please text this number.</p>
              </div>
            </li>
            <li className={row}>
              <span className={icon}><MailIcon /></span>
              <div>
                <h3 className="font-sans text-base font-bold text-ink">Email</h3>
                <EmailLink location="contact_details" className={`${link} text-lg`} />
              </div>
            </li>
            <li className={row}>
              <span className={icon}><PinIcon /></span>
              <div>
                <h3 className="font-sans text-base font-bold text-ink">Salon address</h3>
                <address className="text-lg not-italic text-ink-soft">
                  {business.name}
                  <br />
                  {business.addressLine1}
                  <br />
                  {business.addressCity}, {business.addressState} {business.addressZip}
                </address>
                <p className="mt-1 text-ink-soft">On South Florida Avenue (State Road 37) in south Lakeland.</p>
              </div>
            </li>
            <li className={row}>
              <span className={icon}><ClockIcon /></span>
              <div className="min-w-0 flex-1">
                <h3 className="font-sans text-base font-bold text-ink">Hours</h3>
                <p className="text-lg text-ink-soft">
                  {business.hoursLong}. Closed Sunday and Monday.
                </p>
              </div>
            </li>
          </ul>
          <div className="mt-6">
            <HoursWeek />
          </div>
        </div>

        <div className="min-w-0">
          <SectionHeading eyebrow="Send a message" title="Not urgent? Write to us" intro="We reply during salon hours. For a same-week appointment, calling or texting is quicker." />
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className={`${container} py-14`}>
          <SectionHeading eyebrow="Map" title="Find the salon" />
          <div className="mt-8 overflow-hidden rounded-3xl border border-line">
            <iframe
              title={`Map showing ${business.name} at ${business.addressLine1}, ${business.addressCity}, ${business.addressState}`}
              src={business.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[380px] w-full border-0"
            />
          </div>
          <p className="mt-6 text-ink-soft">
            Driving in from out of town? See the way in from{" "}
            {serviceAreas.map((a, i) => (
              <span key={a.slug}>
                {i > 0 && (i === serviceAreas.length - 1 ? " or " : ", ")}
                <Link href={areaPath(a.slug)} className={link}>{a.city}</Link>
              </span>
            ))}
            . Prices are on the <Link href={PATHS.pricing} className={link}>pricing page</Link> and common questions on the{" "}
            <Link href={PATHS.faq} className={link}>FAQ</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
