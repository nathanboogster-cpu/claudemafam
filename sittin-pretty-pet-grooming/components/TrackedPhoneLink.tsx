"use client";

import { trackEvent } from "@/lib/track";
import { business } from "@/lib/site-data";

// A plain phone link that counts its taps, for the places the styled
// CallButton is the wrong shape: the header, the footer, and phone numbers
// set large in the page copy. It fires the same event as CallButton, with
// its own `location`, so every way of calling from the site is counted.
export function TrackedPhoneLink({
  location,
  className,
  children,
}: {
  location: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a href={business.phoneHref} onClick={() => trackEvent("sp_call_click", { location })} className={className}>
      {children}
    </a>
  );
}
