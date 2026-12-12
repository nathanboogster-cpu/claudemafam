import Image from "next/image";
import Link from "next/link";
import { business, PATHS, serviceNav, areaNavLinks } from "@/lib/site-data";
import { MobileNav } from "./MobileNav";
import { MobileHeaderCall } from "./MobileHeaderCall";
import { CallButton } from "./CTAButton";
import { NavDropdown } from "./NavDropdown";
import { TrackedPhoneLink } from "./TrackedPhoneLink";

export function Header() {
  return (
    <header className="sticky top-0 z-50 h-16 border-b border-border bg-cream/95 backdrop-blur supports-[backdrop-filter]:bg-cream/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 min-[360px]:gap-4">
        <Link href={PATHS.home} className="flex items-center gap-2 shrink-0 text-ink">
          <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full">
            <Image src="/images/logo-icon.png" alt="" fill className="object-cover" sizes="36px" />
          </span>
          <span className="font-display text-base font-bold leading-tight min-[360px]:text-lg sm:text-xl">
            {business.name}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-4 text-sm font-medium text-ink-soft">
          <Link href={PATHS.home} className="hover:text-terracotta-dark whitespace-nowrap">
            Home
          </Link>
          <Link href={PATHS.about} className="hover:text-terracotta-dark whitespace-nowrap">
            About
          </Link>
          <NavDropdown label="Services" items={serviceNav} />
          <NavDropdown label="Service Areas" items={areaNavLinks} />
          <Link href={PATHS.membership} className="hover:text-terracotta-dark whitespace-nowrap">
            Membership
          </Link>
          <Link href={PATHS.gallery} className="hover:text-terracotta-dark whitespace-nowrap">
            Gallery
          </Link>
          <Link href={PATHS.blog} className="hover:text-terracotta-dark whitespace-nowrap">
            Blog
          </Link>
          <Link href={PATHS.reviews} className="hover:text-terracotta-dark whitespace-nowrap">
            Reviews
          </Link>
          <Link href={PATHS.faq} className="hover:text-terracotta-dark whitespace-nowrap">
            FAQ
          </Link>
          <Link href={PATHS.contact} className="hover:text-terracotta-dark whitespace-nowrap">
            Contact
          </Link>
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <TrackedPhoneLink location="header_phone_link" className="text-sm font-semibold text-ink-soft hover:text-terracotta-dark whitespace-nowrap">
            {business.phoneDisplay}
          </TrackedPhoneLink>
          <CallButton location="header" variant="primary" className="px-4 py-2 text-sm" />
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <MobileHeaderCall />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
