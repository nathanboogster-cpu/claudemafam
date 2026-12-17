import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/metadata";
import { BOOKING_URL, business, DISCLOSURE_LINE, PATHS, SMS_PROGRAM_NAME } from "@/lib/site-data";

export const metadata = pageMetadata({
  title: "Terms | Sky Pet Grooming",
  description:
    "Terms for using the Sky Pet Grooming website and the Sky Pet Grooming Text Messages program. Mobile pet grooming based in San Bruno, CA.",
  path: PATHS.terms,
});

const link = "font-semibold text-brand underline underline-offset-4";
const label = "font-semibold text-ink";

const phoneLink = (
  <a href={business.phone.href} className={link}>
    {business.phone.display}
  </a>
);

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms"
      path={PATHS.terms}
      updated="December 17, 2026"
      intro={[
        <>
          These terms cover your use of this website and of the {SMS_PROGRAM_NAME} program. {DISCLOSURE_LINE}
        </>,
      ]}
      sections={[
        {
          h2: "Text message program",
          items: [
            <>
              <span className={label}>Program name:</span> {SMS_PROGRAM_NAME}.
            </>,
            <>
              <span className={label}>What you&apos;ll receive:</span> if you opt in, non-marketing texts about your
              appointments: appointment reminders, grooming updates and service confirmations. If you separately opt in to
              marketing, grooming tips, seasonal offers and rebooking reminders.
            </>,
            <>
              <span className={label}>Message frequency:</span> Message frequency may vary, up to 4 messages per month.
            </>,
            <>
              <span className={label}>Cost:</span> Message &amp; data rates may apply, depending on your mobile plan.
            </>,
            <>
              <span className={label}>To stop:</span> reply STOP to any message to opt out. You&apos;ll get one confirmation
              and no further texts.
            </>,
            <>
              <span className={label}>For help:</span> text HELP for assistance, or call or text {phoneLink}.
            </>,
            "Consent to receive texts is not required to use our services.",
            "Carriers are not liable for delayed or undelivered messages.",
            <>
              How we handle your number is explained in our{" "}
              <Link href={PATHS.privacy} className={link}>
                Privacy Policy
              </Link>
              . We never sell or share mobile numbers or text consent for marketing.
            </>,
          ],
        },
        {
          h2: "Mobile information",
          paragraphs: [
            "No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. Information sharing to subcontractors in support services, such as customer service, is permitted. All other use case categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.",
          ],
        },
        {
          h2: "Appointments and booking",
          paragraphs: [
            <>
              {business.name} is a mobile grooming service: our van comes to your home. Appointments are booked online on
              our{" "}
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={link}>
                MoeGo booking page
              </a>{" "}
              or by calling {phoneLink}.
            </>,
          ],
        },
        {
          h2: "Prices",
          paragraphs: [
            "Prices mentioned on this website are a guide and may change. You'll see the current price for your pet and services on our booking page before you confirm an appointment.",
          ],
        },
        {
          h2: "Website content",
          paragraphs: [
            "The information on this website, including blog posts, is general information about pet grooming and care. It is not veterinary advice. For your pet's health, please talk to your veterinarian.",
          ],
        },
        {
          h2: "Contact",
          paragraphs: [
            <>
              {business.name}, mobile pet grooming based in San Bruno, CA. Call or text {phoneLink}.
            </>,
          ],
        },
      ]}
    />
  );
}
