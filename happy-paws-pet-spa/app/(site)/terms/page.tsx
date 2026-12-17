import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { PATHS, business } from "@/lib/site-data";
import { LegalPage } from "@/components/LegalPage";

export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description:
    "Terms for using the Happy Paws Pet Spa website and text message program in Lakeland, FL: message frequency, STOP and HELP, pricing and appointments.",
  path: PATHS.terms,
});

const link = "font-semibold text-denim underline underline-offset-4";

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      name="Terms"
      path={PATHS.terms}
      updated="December 11, 2026"
      updatedIso="2026-12-11"
      intro={
        <>
          These terms cover your use of this website and of the {business.name} text message program. By using the site or opting in to texts you
          agree to them. {business.name} is a DBA of {business.legalEntity}
        </>
      }
      sections={[
        {
          h2: "Text message program",
          items: [
            <>
              <strong>Program name:</strong> {business.name} Text Messages.
            </>,
            <>
              <strong>What you&apos;ll receive:</strong> if you opt in, non-marketing texts about your appointments: appointment reminders, grooming
              updates and service confirmations. If you separately opt in to marketing, grooming tips, seasonal offers and rebooking reminders.
            </>,
            <>
              <strong>Message frequency:</strong> Message frequency may vary, up to 4 messages per month.
            </>,
            <>
              <strong>Cost:</strong> Message &amp; data rates may apply, depending on your mobile plan.
            </>,
            <>
              <strong>To stop:</strong> reply STOP to any message to opt out. You&apos;ll get one confirmation and no further texts.
            </>,
            <>
              <strong>For help:</strong> text HELP for assistance, or call{" "}
              <a href={business.phoneHref} data-track="hp_call_click" data-loc="terms" className={link}>{business.phoneDisplay}</a> or email{" "}
              <a href={business.emailHref} data-track="hp_email_click" data-loc="terms" className={link}>{business.email}</a>.
            </>,
            "Consent to receive texts is not required to use our services.",
            "Carriers are not liable for delayed or undelivered messages.",
            <>
              How we handle your number is explained in our <Link href={PATHS.privacy} className={link}>Privacy Policy</Link>. We never sell or share
              mobile numbers or text consent for marketing.
            </>,
          ],
        },
        {
          h2: "Prices and appointments",
          paragraphs: [
            <>
              Prices shown on this site are starting prices and a guide. Breed, behavior and coat condition change the price, and the exact price is
              confirmed when we see your pet. See the <Link href={PATHS.pricing} className={link}>pricing page</Link>.
            </>,
            "Appointments are booked by phone or text. If you need to change or cancel, please let us know as early as you can so we can offer the time to another pet.",
          ],
        },
        {
          h2: "Website content",
          paragraphs: [
            "The grooming guides on this site are general information, not veterinary advice. For anything about your pet's health, ask your vet.",
            `The text, photos and logo on this site belong to ${business.name} and may not be reused without permission.`,
          ],
        },
        {
          h2: "Contact",
          paragraphs: [
            `${business.name}, ${business.addressLine1}, ${business.addressCity}, ${business.addressState} ${business.addressZip}. Phone ${business.phoneDisplay}. Email ${business.email}.`,
          ],
        },
      ]}
    />
  );
}
