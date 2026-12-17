import Image from "next/image";
import Link from "next/link";
import { areaPath, business, hours, PATHS, serviceAreas, servicePath, services } from "@/lib/site-data";
import { DirectionsLink, EmailLink, PhoneLink, TextLink } from "./Cta";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from "./icons";

const linkClass = "underline-offset-4 hover:text-amber hover:underline";

export function Footer() {
  return (
    <footer className="paw-texture bg-navy text-white/85">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Link href={PATHS.home} aria-label={`${business.name} home`} className="inline-block rounded-2xl bg-white px-4 py-3">
            <Image src={business.logo} alt={`${business.name} logo`} width={152} height={64} />
          </Link>
          <p className="mt-4 max-w-xs">
            {business.name} is a dog and cat grooming salon on South Florida Avenue in {business.addressCity}, {business.addressState}.
          </p>
          {/* Name, address and phone exactly as they appear on the Google listing. */}
          <address className="mt-5 space-y-3 not-italic">
            <p className="flex gap-3">
              <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-amber" />
              <DirectionsLink location="footer" className={linkClass}>
                {business.addressLine1}
                <br />
                {business.addressCity}, {business.addressState} {business.addressZip}
              </DirectionsLink>
            </p>
            <p className="flex gap-3">
              <PhoneIcon className="mt-0.5 h-5 w-5 shrink-0 text-amber" />
              <span>
                <PhoneLink location="footer" className={`font-bold text-white ${linkClass}`} /> · <TextLink location="footer" className={linkClass}>text {business.textDisplay}</TextLink>
              </span>
            </p>
            <p className="flex gap-3">
              <MailIcon className="mt-0.5 h-5 w-5 shrink-0 text-amber" />
              <EmailLink location="footer" className={linkClass} />
            </p>
          </address>
        </div>

        <nav aria-label="Services">
          <h2 className="font-sans text-sm font-bold uppercase tracking-[0.18em] text-amber">Grooming</h2>
          <ul className="mt-4 space-y-2.5">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={servicePath(s.slug)} className={linkClass}>
                  {s.name}
                </Link>
              </li>
            ))}
            <li><Link href={PATHS.services} className={linkClass}>All services</Link></li>
            <li><Link href={PATHS.pricing} className={linkClass}>Prices</Link></li>
          </ul>
        </nav>

        <nav aria-label="Service areas">
          <h2 className="font-sans text-sm font-bold uppercase tracking-[0.18em] text-amber">Areas we serve</h2>
          <ul className="mt-4 space-y-2.5">
            <li><Link href={PATHS.home} className={linkClass}>Lakeland, FL</Link></li>
            {serviceAreas.map((a) => (
              <li key={a.slug}>
                <Link href={areaPath(a.slug)} className={linkClass}>
                  {a.city}, {a.state}
                </Link>
              </li>
            ))}
            <li><Link href={PATHS.serviceAreas} className={linkClass}>All service areas</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-sm font-bold uppercase tracking-[0.18em] text-amber">Hours</h2>
          <ul className="mt-4 space-y-1.5">
            {hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-4">
                <span>{h.day}</span>
                <span className={h.open ? "text-white" : "text-white/60"}>{h.open ? "8am–5pm" : "Closed"}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-center gap-2 text-sm">
            <ClockIcon className="h-4 w-4 text-amber" /> Booking is by call or text.
          </p>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-sm sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {[
                ["Gallery", PATHS.gallery],
                ["Reviews", PATHS.reviews],
                ["About", PATHS.about],
                ["FAQ", PATHS.faq],
                ["Blog", PATHS.blog],
                ["Contact", PATHS.contact],
                ["Privacy Policy", PATHS.privacy],
                ["Terms", PATHS.terms],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className={linkClass}>{label}</Link>
                </li>
              ))}
              <li><a href={business.facebookUrl} target="_blank" rel="noopener" className={linkClass}>Facebook</a></li>
              <li><a href={business.instagramUrl} target="_blank" rel="noopener" className={linkClass}>Instagram</a></li>
            </ul>
          </nav>
          <p className="text-white/65">
            © {new Date().getFullYear()} {business.name}. Website by{" "}
            <a href="https://www.tongfluence.com/" target="_blank" rel="noopener" className={linkClass}>Tongfluence</a>.
            <span className="mt-1 block">{business.name} is a DBA of {business.legalEntity}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
