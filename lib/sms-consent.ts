import { business } from "@/lib/site-data";

// The exact wording of the two optional text message consent boxes. Shown in
// the contact form and sent with each lead, so the CRM keeps a record of the
// text the visitor saw when they ticked a box.
export const smsConsentText = {
  service: `I consent to receive non-marketing text messages from ${business.dbaName} (${business.legalEntity}) about my appointments, such as appointment reminders, grooming updates and service confirmations. Message frequency may vary, up to 4 messages per month. Message & data rates may apply. Text HELP for assistance, reply STOP to opt out.`,
  marketing: `I consent to receive marketing text messages from ${business.dbaName} (${business.legalEntity}), such as grooming tips, seasonal offers and rebooking reminders. Message frequency may vary, up to 4 messages per month. Message & data rates may apply. Text HELP for assistance, reply STOP to opt out.`,
};
