import Link from "next/link";
import { business } from "@/lib/site-data";
import { trackAttrs } from "@/lib/track";
import { ArrowIcon, ChatIcon, PhoneIcon, PinIcon } from "./icons";

type Variant = "amber" | "denim" | "outline" | "light";

const variants: Record<Variant, string> = {
  amber: "bg-amber text-ink shadow-[0_6px_0_0_var(--color-amber-deep)] hover:translate-y-0.5 hover:shadow-[0_3px_0_0_var(--color-amber-deep)] focus-visible:outline-amber-deep",
  denim: "bg-denim text-white hover:bg-denim-deep focus-visible:outline-denim",
  outline: "border-2 border-denim text-denim hover:bg-sky focus-visible:outline-denim",
  light: "border-2 border-white/80 text-white hover:bg-white/10 focus-visible:outline-white",
};

const baseClasses =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2";

// Every Call button on the site. `location` names where the button sits, so
// the analytics report can say which spot on which page produced the call.
export function CallButton({ location, variant = "amber", label, className = "" }: { location: string; variant?: Variant; label?: string; className?: string }) {
  return (
    <a href={business.phoneHref} {...trackAttrs("call", location)} className={`${baseClasses} ${variants[variant]} ${className}`}>
      <PhoneIcon />
      {label ?? `Call ${business.phoneDisplay}`}
    </a>
  );
}

// Laura books by call or text. The second button opens a text to the salon's
// text number, because the main line is a landline.
export function TextButton({ location, variant = "outline", label = "Text Us to Book", className = "" }: { location: string; variant?: Variant; label?: string; className?: string }) {
  return (
    <a href={business.smsHref} {...trackAttrs("text", location)} className={`${baseClasses} ${variants[variant]} ${className}`}>
      <ChatIcon />
      {label}
    </a>
  );
}

export function DirectionsButton({ location, href = business.directionsUrl, variant = "outline", label = "Get Directions", className = "" }: { location: string; href?: string; variant?: Variant; label?: string; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener" {...trackAttrs("directions", location)} className={`${baseClasses} ${variants[variant]} ${className}`}>
      <PinIcon />
      {label}
    </a>
  );
}

export function LinkButton({ href, label, variant = "outline", className = "" }: { href: string; label: string; variant?: Variant; className?: string }) {
  return (
    <Link href={href} className={`${baseClasses} ${variants[variant]} ${className}`}>
      {label}
      <ArrowIcon />
    </Link>
  );
}

/** The standard pair: Call, then Text. */
export function CtaPair({ location, onDark = false, className = "" }: { location: string; onDark?: boolean; className?: string }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${className}`}>
      <CallButton location={location} />
      <TextButton location={location} variant={onDark ? "light" : "outline"} />
    </div>
  );
}

// In-copy phone numbers, the footer, the header: every tel: link counts.
export function PhoneLink({ location, className = "", children }: { location: string; className?: string; children?: React.ReactNode }) {
  return (
    <a href={business.phoneHref} {...trackAttrs("call", location)} className={className}>
      {children ?? business.phoneDisplay}
    </a>
  );
}

export function TextLink({ location, className = "", children }: { location: string; className?: string; children?: React.ReactNode }) {
  return (
    <a href={business.smsHref} {...trackAttrs("text", location)} className={className}>
      {children ?? "text us"}
    </a>
  );
}

export function EmailLink({ location, className = "" }: { location: string; className?: string }) {
  return (
    <a href={business.emailHref} {...trackAttrs("email", location)} className={className}>
      {business.email}
    </a>
  );
}

export function DirectionsLink({ location, href = business.directionsUrl, className = "", children }: { location: string; href?: string; className?: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener" {...trackAttrs("directions", location)} className={className}>
      {children}
    </a>
  );
}
