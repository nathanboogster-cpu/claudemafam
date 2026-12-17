import type { Metadata } from "next";
import Link from "next/link";
import { business, PATHS } from "@/lib/site-data";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | Pampered Puppies, Victorville CA",
  description:
    "How Pampered Puppies in Victorville, CA collects and uses your information, including text message consent. We never sell or share mobile numbers for marketing.",
  alternates: { canonical: PATHS.privacy },
};

const link = "font-semibold text-terracotta underline underline-offset-4 hover:text-terracotta-dark";

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      name="Privacy Policy"
      path={PATHS.privacy}
      updated="December 17, 2026"
      intro={
        <>
          This policy explains what {business.name} (&quot;we&quot;, &quot;us&quot;) collects when you use this website, call or text us, or book
          a grooming appointment, and what we do with it. {business.dbaName} is a DBA of {business.legalEntity}.
        </>
      }
      sections={[
        {
          h2: "What we collect",
          items: [
            "Contact details you give us: your name, mobile phone number and email address.",
            "Details about your pet that you share so we can groom them: breed, size, coat condition and any notes you send.",
            "Messages you send through the contact form, by text or by email.",
            "Basic, anonymous website statistics: which pages are viewed and how many visitors tap the call or book buttons. These counts are not tied to your name.",
          ],
        },
        {
          h2: "How we use it",
          items: [
            "To answer your questions and book, confirm or change appointments.",
            "To send appointment reminders and grooming updates if you have asked for them.",
            "To send offers and rebooking reminders, only if you have separately agreed to marketing texts.",
            "To understand which parts of the website are useful, so we can improve it.",
          ],
        },
        {
          h2: "Text messages",
          paragraphs: [
            <>
              Our text message program is called <strong>{business.name} Text Messages</strong>. If you give us your mobile number and tick the
              non-marketing consent box, or text us first, we may text you about your appointments (appointment reminders, grooming updates and
              service confirmations). If you tick the separate marketing box, we may also text you grooming tips, seasonal offers and rebooking
              reminders.
            </>,
            "Message frequency may vary, up to 4 messages per month. Message & data rates may apply. Text HELP for assistance, reply STOP to opt out. Consent to receive texts is not required to use our services.",
            <>
              <strong>
                No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. Information sharing to
                subcontractors in support services, such as customer service, is permitted. All other use case categories exclude text messaging
                originator opt-in data and consent; this information will not be shared with any third parties.
              </strong>
            </>,
          ],
        },
        {
          h2: "Who we share information with",
          paragraphs: [
            "We share information only with the companies that help us run the business, such as the providers of our website hosting, our online booking, our messaging software and email. They may use it only to provide those services to us. We may also disclose information when the law requires it.",
            "We do not sell your personal information.",
          ],
        },
        {
          h2: "Cookies and analytics",
          paragraphs: [
            "This site uses privacy-friendly analytics that count page views and button taps without advertising cookies and without building a profile of you. Online booking opens on our booking provider's site, and the map on our contact page is provided by Google; each is subject to its own privacy policy.",
          ],
        },
        {
          h2: "Your choices",
          items: [
            "Reply STOP to any text to stop receiving texts from us.",
            "Ask us to correct or delete the contact details we hold about you.",
            "Ask us what information we hold about you.",
          ],
        },
        {
          h2: "Contact us",
          paragraphs: [
            <>
              {business.name}, {business.addressFull}. Phone{" "}
              <a href={business.phoneHref} className={link}>
                {business.phoneDisplay}
              </a>
              , email{" "}
              <a href={`mailto:${business.email}`} className={link}>
                {business.email}
              </a>
              . See also our{" "}
              <Link href={PATHS.terms} className={link}>
                Terms
              </Link>
              .
            </>,
          ],
        },
      ]}
    />
  );
}
