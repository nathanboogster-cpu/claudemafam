import Link from "next/link";
import { LegalPage, legalLink } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/metadata";
import { business, PATHS } from "@/lib/site-data";
import { DISCLOSURE_LINE, SMS_PROGRAM_NAME } from "@/lib/sms-consent";

export const metadata = pageMetadata({
  title: "Privacy Policy | I Love Dogs Pet Grooming",
  description:
    "How I Love Dogs Pet Grooming in Bryn Mawr, PA collects, uses and protects your information, including the I Love Dogs Pet Grooming Text Messages program.",
  path: PATHS.privacy,
});

const contactLinks = (
  <>
    call{" "}
    <a href={business.phoneHref} className={legalLink}>
      {business.phoneDisplay}
    </a>{" "}
    or email{" "}
    <a href={`mailto:${business.email}`} className={legalLink}>
      {business.email}
    </a>
  </>
);

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      path={PATHS.privacy}
      updated="December 17, 2026"
      intro={[
        <>
          This Privacy Policy explains what information {business.name} collects when you use this website, contact us
          or book a groom, and how we use and protect it.{DISCLOSURE_LINE ? ` ${DISCLOSURE_LINE}` : ""}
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
              <strong className="text-ink">When you call, email or visit:</strong> the details you share so we can groom
              your dog, such as your contact details, your dog&apos;s information, your appointment details and, if you use
              pickup and delivery, your address.
            </>,
            <>
              <strong className="text-ink">Website use:</strong> anonymous page-view statistics and counts of clicks on our
              Call and Get Directions links (which link and where on the page, not who clicked). Our website host also keeps
              standard technical logs, such as IP address and browser type.
            </>,
          ],
        },
        {
          h2: "How we use it",
          items: [
            "To answer your messages and calls.",
            "To schedule and provide grooming, and pickup and delivery when you ask for it.",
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
            "We do not sell your personal information. We share it only with service providers that help us run the business, such as our website host and the customer messaging system we use to answer messages and send texts, and only so they can provide that service to us. We may also disclose information if the law requires it.",
          ],
        },
        {
          h2: "Cookies and analytics",
          items: [
            "This website does not set its own cookies.",
            "We use Vercel Web Analytics, which counts page views without cookies and without identifying you, and we keep anonymous counts of clicks on our Call and Get Directions links.",
            "Get Directions links open Google Maps, and our Facebook and Yelp links take you to those sites. Each has its own privacy policy.",
          ],
        },
        {
          h2: "Your choices",
          items: [
            "Ticking either text message box is optional. You can use our services without agreeing to texts.",
            "Reply STOP to any text to stop receiving texts. Text HELP for assistance.",
            <>To ask what information we have about you, or to correct or delete it, {contactLinks}.</>,
          ],
        },
        {
          h2: "Contact",
          paragraphs: [
            <>
              {business.name}, {business.addressFull}. Phone{" "}
              <a href={business.phoneHref} className={legalLink}>
                {business.phoneDisplay}
              </a>
              . Email{" "}
              <a href={`mailto:${business.email}`} className={legalLink}>
                {business.email}
              </a>
              . See also our{" "}
              <Link href={PATHS.terms} className={legalLink}>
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
