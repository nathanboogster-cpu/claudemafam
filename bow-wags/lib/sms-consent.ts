import { business } from "./site-data";

// Exact opt-in wording registered for A2P 10DLC (US texting). Don't reword:
// carriers compare it with the registered campaign. The form shows these
// strings and /api/lead sends them with each submission, so the CRM keeps a
// record of exactly what the visitor agreed to.
export const SMS_CONSENT_SERVICE = `I consent to receive non-marketing text messages from ${business.smsConsentName} about my appointments, such as appointment reminders, grooming updates and service confirmations. Message frequency may vary, up to 4 messages per month. Message & data rates may apply. Text HELP for assistance, reply STOP to opt out.`;

export const SMS_CONSENT_MARKETING = `I consent to receive marketing text messages from ${business.smsConsentName}, such as grooming tips, seasonal offers and rebooking reminders. Message frequency may vary, up to 4 messages per month. Message & data rates may apply. Text HELP for assistance, reply STOP to opt out.`;
