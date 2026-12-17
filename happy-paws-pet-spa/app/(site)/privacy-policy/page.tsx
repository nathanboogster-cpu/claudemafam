import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { PATHS, business } from "@/lib/site-data";
import { LegalPage } from "@/components/LegalPage";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Happy Paws Pet Spa in Lakeland, FL collects and uses your information, including text message consent. We never sell or share mobile numbers for marketing.",
  path: PATHS.privacy,
});

const link = "font-semibold text-denim underline underline-offset-4";

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      name="Privacy Policy"
      path={PATHS.privacy}
      updated="December 11, 2026"
      updatedIso="2026-12-11"
      intro={
        <>
          This policy explains what {business.name} (&quot;we&quot;, &quot;us&quot;) collects when you use this website, call or text us, or book
          a grooming appointment, and what we do with it. {business.name} is a DBA of {business.legalEntity}
        </>
      }
      sections={[
        {
          h2: "What we collect",
          items: [
            "Contact details you give us: your name, mobile phone number and email address.",
            "Details about your pet that you share so we can groom them: breed, size, coat condition and any notes you send.",
            "Messages you send through the contact form, by text or by email.",
            "Basic, anonymous website statistics: which pages are viewed and how many visitors tap the call, text or directions buttons. These counts are not tied to your name.",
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
              Our text message program is called <strong>{business.name} Text Messages</strong>. If you give us your mobile number and tick a consent
              box, or text us first, we may text you about your appointment (reminders and grooming updates). If you tick the separate marketing
              box, we may also text you offers and rebooking reminders, up to 4 messages per month.
            </>,
            "Message frequency varies. Message and data rates may apply. Reply STOP at any time to opt out, or HELP for help. Consent to receive texts is not required to use our services.",
            <>
              <strong>
                We do not sell, rent or share your mobile number or your text message consent with third parties or affiliates for marketing or
                promotional purposes.
              </strong>{" "}
              Text messaging originator opt-in data and consent are never shared with any third party, apart from the service providers that
              deliver our messages on our behalf.
            </>,
          ],
        },
        {
          h2: "Who we share information with",
          paragraphs: [
            "We share information only with the companies that help us run the business, such as the providers of our website hosting, our appointment and messaging software, and email. They may use it only to provide those services to us. We may also disclose information when the law requires it.",
            "We do not sell your personal information.",
          ],
        },
        {
          h2: "Cookies and analytics",
          paragraphs: [
            "This site uses privacy-friendly analytics that count page views and button taps without advertising cookies and without building a profile of you. The map on our contact page is provided by Google and is subject to Google's own privacy policy.",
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
              {business.name}, {business.addressLine1}, {business.addressCity}, {business.addressState} {business.addressZip}. Phone{" "}
              <a href={business.phoneHref} data-track="hp_call_click" data-loc="privacy" className={link}>{business.phoneDisplay}</a>, email{" "}
              <a href={business.emailHref} data-track="hp_email_click" data-loc="privacy" className={link}>{business.email}</a>. See also our{" "}
              <Link href={PATHS.terms} className={link}>Terms</Link>.
            </>,
          ],
        },
      ]}
    />
  );
}
