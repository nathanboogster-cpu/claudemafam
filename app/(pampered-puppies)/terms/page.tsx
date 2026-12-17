import type { Metadata } from "next";
import Link from "next/link";
import { business, PATHS } from "@/lib/site-data";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions | Pampered Puppies, Victorville CA",
  description:
    "Terms for using the Pampered Puppies website and text message program in Victorville, CA: message frequency, STOP and HELP, pricing and appointments.",
  alternates: { canonical: PATHS.terms },
};

const link = "font-semibold text-terracotta underline underline-offset-4 hover:text-terracotta-dark";

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      name="Terms"
      path={PATHS.terms}
      updated="December 17, 2026"
      intro={
        <>
          These terms cover your use of this website and of the {business.name} text message program. By using the site or opting in to texts you
          agree to them. {business.dbaName} is a DBA of {business.legalEntity}.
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
          h2: "Prices and appointments",
          paragraphs: [
            <>
              Prices shown on this site are starting prices and a guide. Breed, coat condition and temperament change the price, and the exact price
              is confirmed when we see your pet. See our{" "}
              <Link href={PATHS.dog} className={link}>
                dog grooming services
              </Link>
              .
            </>,
            "Appointments are booked online or by phone. If you need to change or cancel, please let us know as early as you can so we can offer the time to another pet.",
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
          paragraphs: [`${business.name}, ${business.addressFull}. Phone ${business.phoneDisplay}. Email ${business.email}.`],
        },
      ]}
    />
  );
}
