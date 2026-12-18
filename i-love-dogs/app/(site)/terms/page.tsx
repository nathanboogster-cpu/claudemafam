import Link from "next/link";
import { LegalPage, legalLink } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/metadata";
import { business, PATHS, priceNote } from "@/lib/site-data";
import { DISCLOSURE_LINE, SMS_HELP_PHONE, SMS_PROGRAM_NAME } from "@/lib/sms-consent";

export const metadata = pageMetadata({
  title: "Terms | I Love Dogs Pet Grooming",
  description:
    "Terms for the I Love Dogs Pet Grooming website and the I Love Dogs Pet Grooming Text Messages program, Bryn Mawr, PA.",
  path: PATHS.terms,
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms"
      path={PATHS.terms}
      updated="December 17, 2026"
      intro={[
        <>
          These terms cover your use of this website and the {SMS_PROGRAM_NAME} program from {business.name},{" "}
          {business.addressFull}.{DISCLOSURE_LINE ? ` ${DISCLOSURE_LINE}` : ""}
        </>,
      ]}
      sections={[
        {
          h2: "Text message program",
          items: [
            <>Program name: {SMS_PROGRAM_NAME}.</>,
            "What you'll receive: if you opt in, non-marketing texts about your appointments: appointment reminders, grooming updates and service confirmations. If you separately opt in to marketing, grooming tips, seasonal offers and rebooking reminders.",
            "Message frequency: Message frequency may vary, up to 4 messages per month.",
            "Cost: Message & data rates may apply, depending on your mobile plan.",
            "To stop: reply STOP to any message to opt out. You'll get one confirmation and no further texts.",
            <>
              For help: text HELP for assistance, or call{" "}
              <a href={business.phoneHref} className={legalLink}>
                {SMS_HELP_PHONE}
              </a>{" "}
              or email{" "}
              <a href={`mailto:${business.email}`} className={legalLink}>
                {business.email}
              </a>
              .
            </>,
            "Consent to receive texts is not required to use our services.",
            "Carriers are not liable for delayed or undelivered messages.",
            <>
              How we handle your number is explained in our{" "}
              <Link href={PATHS.privacy} className={legalLink}>
                Privacy Policy
              </Link>
              . We never sell or share mobile numbers or text consent for marketing.
            </>,
          ],
        },
        {
          h2: "Your mobile information",
          paragraphs: [
            "No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. Information sharing to subcontractors in support services, such as customer service, is permitted. All other use case categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.",
          ],
        },
        {
          h2: "Appointments",
          paragraphs: [
            <>
              Appointments are booked by phone at{" "}
              <a href={business.phoneHref} className={legalLink}>
                {business.phoneDisplay}
              </a>
              . Please call for current hours. If you&apos;d like pickup and delivery, call to confirm we cover your address.
            </>,
          ],
        },
        {
          h2: "Prices",
          paragraphs: [
            <>
              Prices shown on this website are starting prices. {priceNote} See{" "}
              <Link href={`${PATHS.dogGrooming}#pricing`} className={legalLink}>
                Dog Grooming &amp; Prices
              </Link>
              .
            </>,
          ],
        },
        {
          h2: "Website content",
          paragraphs: [
            "The information on this website is general information about grooming. It is not veterinary advice. If you're worried about your dog's health, skin, ears, nails or teeth, please see your vet.",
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
              .
            </>,
          ],
        },
      ]}
    />
  );
}
