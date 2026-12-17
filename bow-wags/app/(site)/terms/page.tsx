import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/metadata";
import { business, PATHS } from "@/lib/site-data";

export const metadata: Metadata = pageMetadata({
  title: "Terms",
  description:
    "Terms for using the Bow Wags website and the Bow Wags Text Messages program, Marietta, GA.",
  path: PATHS.terms,
});

const link = "font-semibold text-bw-red-dark underline underline-offset-4";
const label = "font-semibold text-bw-ink";

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms"
      name="Terms"
      path={PATHS.terms}
      updated="December 17, 2026"
      intro={[
        <>
          These terms cover your use of this website and of the {business.smsProgramName} program. {business.operatorLine}
        </>,
      ]}
      sections={[
        {
          h2: "Text message program",
          items: [
            <>
              <span className={label}>Program name:</span> {business.smsProgramName}.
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
              <span className={label}>For help:</span> text HELP for assistance, or call{" "}
              <a href={business.phoneHref} className={link}>
                {business.phoneDisplay}
              </a>{" "}
              or email{" "}
              <a href={`mailto:${business.email}`} className={link}>
                {business.email}
              </a>
              .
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
          h2: "Reservations and appointments",
          paragraphs: [
            <>
              Daycare and boarding reservations, temperament tests and grooming appointments are made by phone at{" "}
              <a href={business.phoneHref} className={link}>
                {business.phoneDisplay}
              </a>
              . Before a dog&apos;s first daycare or boarding stay, a temperament test and current vaccinations are required, as
              described on our{" "}
              <Link href={PATHS.requirements} className={link}>
                Requirements
              </Link>{" "}
              page.
            </>,
          ],
        },
        {
          h2: "Prices",
          paragraphs: [
            <>
              Prices on our{" "}
              <Link href={PATHS.rates} className={link}>
                Rates
              </Link>{" "}
              page are subject to change. Call {business.phoneDisplay} to confirm current rates, including grooming rates.
            </>,
          ],
        },
        {
          h2: "Website content",
          paragraphs: [
            "The information on this website, including blog posts, is general information about dog care. It is not veterinary advice. For your dog's health, please talk to your veterinarian.",
          ],
        },
        {
          h2: "Contact",
          paragraphs: [
            <>
              {business.name}, {business.addressFull}. Phone{" "}
              <a href={business.phoneHref} className={link}>
                {business.phoneDisplay}
              </a>
              . Email{" "}
              <a href={`mailto:${business.email}`} className={link}>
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
