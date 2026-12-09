import { business, hours } from "@/lib/site-data";
import { DirectionsLink, PhoneLink, TextLink } from "./CTAButton";

export function StudioInfoCard({ className = "", location }: { className?: string; location: string }) {
  return (
    <div className={`rounded-2xl border border-border bg-white p-6 shadow-sm ${className}`}>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">Salon</p>
          <address className="mt-1 not-italic text-sm text-ink">
            {business.addressLine1}
            <br />
            {business.addressCity}, {business.addressState} {business.addressZip}
          </address>
          <DirectionsLink location={location} className="mt-1 inline-flex min-h-[44px] items-center text-sm" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">Call or Text</p>
          <PhoneLink location={location} className="mt-1 inline-flex min-h-[44px] items-center text-sm" />
          <TextLink location={location} className="inline-flex min-h-[44px] items-center text-sm" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">Hours</p>
          <p className="mt-1 text-sm text-ink">{hours.long}</p>
        </div>
      </div>
    </div>
  );
}
