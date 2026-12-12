import Link from "next/link";
import { business, nav, PATHS } from "@/lib/site-data";
import { CallButton, PhoneLink } from "./Cta";
import { ChevronIcon, ClockIcon, PhoneIcon, PinIcon } from "./icons";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";

export function Header() {
  return (
    <header className="sticky top-0 z-50">
      {/* Top bar: the facts the old site hid on its Contact page. */}
      <div className="bg-navy text-sm text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
          <p className="flex items-center gap-2">
            <PinIcon className="h-4 w-4 text-amber" />
            <span className="hidden sm:inline">Dog &amp; cat grooming in Lakeland, FL</span>
            <span className="sm:hidden">South Lakeland, FL</span>
          </p>
          <p className="flex items-center gap-4">
            <span className="flex items-center gap-2">
              <ClockIcon className="h-4 w-4 text-amber" />
              {business.hoursShort}
            </span>
            <PhoneLink location="topbar" className="hidden items-center gap-2 font-semibold underline-offset-4 hover:underline md:flex">
              <PhoneIcon className="h-4 w-4 text-amber" />
              {business.phoneDisplay}
            </PhoneLink>
          </p>
        </div>
      </div>

      <div className="border-b border-line bg-paper">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
          <Logo height={56} />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1 text-[15px] font-semibold text-ink">
              {nav.map((item) => (
                <li key={item.href} className="group relative">
                  <Link href={item.href} className="flex min-h-11 items-center gap-1 rounded-full px-3 hover:bg-sky hover:text-denim">
                    {item.label}
                    {"children" in item && <ChevronIcon className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />}
                  </Link>
                  {"children" in item && (
                    <ul className="invisible absolute left-0 top-full z-10 w-64 rounded-2xl border border-line bg-paper p-2 opacity-0 shadow-xl transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link href={child.href} className="block rounded-xl px-3 py-2.5 font-medium hover:bg-sky hover:text-denim">
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
              <li>
                <Link href={PATHS.contact} className="flex min-h-11 items-center rounded-full px-3 hover:bg-sky hover:text-denim">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden sm:block">
              <CallButton location="header" label={business.phoneDisplay} className="!min-h-11 whitespace-nowrap !px-5 !py-2" />
            </span>
            {/* Phones: a one-tap call button in the header, always in view. */}
            <PhoneLink location="header_mobile" className="grid h-11 w-11 place-items-center rounded-full bg-amber text-ink sm:hidden">
              <PhoneIcon />
              <span className="sr-only">Call {business.phoneDisplay}</span>
            </PhoneLink>
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}
