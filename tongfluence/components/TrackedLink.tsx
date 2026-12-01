"use client";

import Link from "next/link";
import { trackEvent, type TrackEventName } from "@/lib/track";

// A text link that counts its clicks. For the links to /book and the email
// address that sit inside running copy or the footer, where the tracked
// buttons in CTAButton.tsx would be the wrong shape. External and mailto
// targets render as a plain anchor.
export function TrackedLink({
  href,
  event,
  location,
  className,
  children,
}: {
  href: string;
  event: TrackEventName;
  location: string;
  className?: string;
  children: React.ReactNode;
}) {
  const onClick = () => trackEvent(event, { location, destination: href });
  if (/^(mailto:|https?:)/.test(href)) {
    return (
      <a href={href} onClick={onClick} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} onClick={onClick} className={className}>
      {children}
    </Link>
  );
}
