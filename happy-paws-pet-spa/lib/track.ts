// Conversion events. Links carry `data-track` and `data-loc` attributes and
// one delegated listener (components/ConversionTracking.tsx) reports them, so
// buttons and phone numbers stay server-rendered. Every tel:, sms:, mailto:
// and directions link on the site carries these attributes.
export const EVENTS = {
  call: "hp_call_click",
  text: "hp_text_click",
  directions: "hp_directions_click",
  email: "hp_email_click",
  lead: "hp_lead_submit",
} as const;

export type EventName = (typeof EVENTS)[keyof typeof EVENTS];

/** Spread onto an <a> to make its clicks count: {...trackAttrs("call", "hero")} */
export function trackAttrs(event: keyof typeof EVENTS, location: string) {
  return { "data-track": EVENTS[event], "data-loc": location };
}
