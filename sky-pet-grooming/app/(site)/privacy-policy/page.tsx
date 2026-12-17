import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/metadata";
import { business, DISCLOSURE_LINE, PATHS, SMS_PROGRAM_NAME } from "@/lib/site-data";

export const metadata = pageMetadata({
  title: "Privacy Policy | Sky Pet Grooming",
  description:
    "How Sky Pet Grooming, mobile pet grooming based in San Bruno, CA, collects, uses and protects your information, including the Sky Pet Grooming Text Messages program.",
  path: PATHS.privacy,
});

const link = "font-semibold text-brand underline underline-offset-4";

const phoneLink = (
  <a href={business.phone.href} className={link}>
    {business.phone.display}
  </a>
);

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      path={PATHS.privacy}
      updated="December 17, 2026"
      intro={[
        <>
          This Privacy Policy explains what information {business.name} collects when you use this website, contact us or
          book a mobile grooming appointment, and how we use and protect it. {DISCLOSURE_LINE}
        </>,
      ]}
      sections={[
        {
          h2: "What we collect",
          items: [
            <>
              <strong className="text-ink">Information you give us:</strong> your name, mobile phone number, email address
              and message when you use the form on this website, plus whether you ticked either text message consent box.
            </>,
            <>
              <strong className="text-ink">When you call, text or book:</strong> the details you share so we can groom your
              pet at your home, such as your name, phone number, address, your pet&apos;s details and your appointment
              details.
            </>,
            <>
              <strong className="text-ink">Website use:</strong> anonymous page-view statistics and counts of clicks on our
              Book Online and Call buttons (which button and where on the page, not who clicked). Our website host also keeps
              standard technical logs, such as IP address and browser type.
            </>,
          ],
        },
        {
          h2: "How we use it",
          items: [
            "To answer your messages, calls and texts.",
            "To schedule and provide mobile grooming appointments at your home.",
            "To send the text messages you agreed to, as described below.",
            "To keep this website working and to understand which pages are useful.",
            "To meet legal obligations.",
          ],
        },
        {
          h2: "Text messages",
          paragraphs: [
            `Our text message program is called ${SMS_PROGRAM_NAME}. If you give us your mobile number and tick the non-marketing consent box, or text us first, we may text you about your appointments (appointment reminders, grooming updates and service confirmations). If you tick the separate marketing box, we may also text you grooming tips, seasonal offers and rebooking reminders.`,
            "Message frequency may vary, up to 4 messages per month. Message & data rates may apply. Text HELP for assistance, reply STOP to opt out. Consent to receive texts is not required to use our services.",
            "No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. Information sharing to subcontractors in support services, such as customer service, is permitted. All other use case categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.",
          ],
        },
        {
          h2: "Who we share information with",
          paragraphs: [
            "We do not sell your personal information. We share it only with service providers that help us run the business, such as our website host, our online booking system and the customer messaging system we use to answer messages and send texts, and only so they can provide that service to us. We may also disclose information if the law requires it.",
          ],
        },
        {
          h2: "Cookies and analytics",
          items: [
            "This website does not set its own cookies.",
            "We use Vercel Web Analytics, which counts page views without cookies and without identifying you.",
            "Our Book Online buttons open our booking page on MoeGo (booking.moego.pet), a separate site with its own privacy policy. Information you enter there is handled by MoeGo for us.",
            "Links to Google, such as to our reviews, take you to Google's site, which has its own privacy policy.",
          ],
        },
        {
          h2: "Your choices",
          items: [
            "Ticking either text message box is optional. You can use our services without agreeing to texts.",
            "Reply STOP to any text to stop receiving texts. Text HELP for assistance.",
            <>To ask what information we have about you, or to correct or delete it, call or text {phoneLink}.</>,
          ],
        },
        {
          h2: "Contact",
          paragraphs: [
            <>
              {business.name}, mobile pet grooming based in San Bruno, CA. Call or text {phoneLink}. See also our{" "}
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
