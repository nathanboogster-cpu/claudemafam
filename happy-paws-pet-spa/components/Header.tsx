import Image from "next/image";
import Link from "next/link";
import { business, PATHS, serviceNav, areaNavLinks } from "@/lib/site-data";
import { MobileNav } from "./MobileNav";
import { MobileHeaderCall } from "./MobileHeaderCall";
import { CallButton } from "./CTAButton";
import { NavDropdown } from "./NavDropdown";

export function Header() {
  return (
    <header className="sticky top-0 z-50 h-16 border-b border-border bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-4">
        <Link href={PATHS.home} className="flex min-w-0 items-center gap-2 text-ink" aria-label={`${business.name}, home`}>
          <Image
            src="/images/logo.png"
            alt={`${business.name} logo`}
            width={200}
            height={83}
            preload
            sizes="120px"
            className="h-11 w-auto shrink-0"
          />
          <span className="hidden min-w-0 leading-tight sm:block lg:hidden">
            <span className="block whitespace-nowrap font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
              Dog &amp; Cat Grooming · Lakeland
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-5 text-sm font-medium text-ink-soft">
          <NavDropdown label="Services" items={serviceNav} />
          <Link href={PATHS.pricing} className="hover:text-brand whitespace-nowrap">
            Prices
          </Link>
          <NavDropdown label="Service Areas" items={areaNavLinks} />
          <Link href={PATHS.gallery} className="hover:text-brand whitespace-nowrap">
            Gallery
          </Link>
          <Link href={PATHS.about} className="hover:text-brand whitespace-nowrap">
            About
          </Link>
          <Link href={PATHS.blog} className="hover:text-brand whitespace-nowrap">
            Blog
          </Link>
          <Link href={PATHS.contact} className="hover:text-brand whitespace-nowrap">
            Contact
          </Link>
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <CallButton location="header" variant="primary" className="px-4 py-2 text-sm" />
        </div>

        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <MobileHeaderCall />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
