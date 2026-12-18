import { business } from "./site-data";

// A2P 10DLC (US texting) values for the I Love Dogs Pet Grooming Text
// Messages program. Carriers compare this wording with the registered
// campaign, so don't reword it.
//
// LEGAL_NAME is the business's legal name from its IRS letter. It isn't known
// yet. Filling it in is the ONLY edit needed later: the footer and both
// policy pages then show "I Love Dogs Pet Grooming is a DBA of <LEGAL_NAME>.",
// and both consent checkboxes name "I Love Dogs Pet Grooming (<LEGAL_NAME>)".
// While it is empty there is no disclosure line and the checkboxes name
// "I Love Dogs Pet Grooming".
export const LEGAL_NAME = "";

export const SMS_CONSENT_NAME = LEGAL_NAME ? `${business.name} (${LEGAL_NAME})` : business.name;

export const DISCLOSURE_LINE = LEGAL_NAME ? `${business.name} is a DBA of ${LEGAL_NAME}.` : "";

export const SMS_PROGRAM_NAME = "I Love Dogs Pet Grooming Text Messages";

// Phone number as registered for HELP replies and contact in the text program.
export const SMS_HELP_PHONE = "(610) 525-7387";

// The form shows these strings and /api/lead sends them with each
// submission, so the CRM keeps a record of exactly what the visitor saw.
export const SMS_CONSENT_SERVICE = `I consent to receive non-marketing text messages from ${SMS_CONSENT_NAME} about my appointments, such as appointment reminders, grooming updates and service confirmations. Message frequency may vary, up to 4 messages per month. Message & data rates may apply. Text HELP for assistance, reply STOP to opt out.`;

export const SMS_CONSENT_MARKETING = `I consent to receive marketing text messages from ${SMS_CONSENT_NAME}, such as grooming tips, seasonal offers and rebooking reminders. Message frequency may vary, up to 4 messages per month. Message & data rates may apply. Text HELP for assistance, reply STOP to opt out.`;
