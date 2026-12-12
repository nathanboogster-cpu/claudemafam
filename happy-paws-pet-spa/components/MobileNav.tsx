"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { business, nav, PATHS } from "@/lib/site-data";
import { trackAttrs } from "@/lib/track";
import { ChatIcon, CloseIcon, MenuIcon, PhoneIcon } from "./icons";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink"
      >
        {open ? <CloseIcon /> : <MenuIcon />}
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>

      <div
        id="mobile-menu"
        hidden={!open}
        // Close the menu as soon as any link inside it is followed.
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setOpen(false);
        }}
        className="fixed inset-x-0 bottom-0 top-[6.75rem] z-40 overflow-y-auto bg-paper px-5 pb-28 pt-4"
      >
        <nav aria-label="Mobile">
          <ul className="divide-y divide-line">
            {nav.map((item) => (
              <li key={item.href} className="py-2">
                <Link href={item.href} className="flex min-h-11 items-center text-lg font-bold text-ink">
                  {item.label}
                </Link>
                {"children" in item && (
                  <ul className="mb-2 grid grid-cols-2 gap-x-3">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link href={child.href} className="flex min-h-11 items-center text-[15px] text-ink-soft">
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li className="py-2">
              <Link href={PATHS.contact} className="flex min-h-11 items-center text-lg font-bold text-ink">
                Contact
              </Link>
            </li>
          </ul>
        </nav>
        <div className="mt-5 grid gap-3">
          <a href={business.phoneHref} {...trackAttrs("call", "mobile_menu")} className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-amber font-bold text-ink">
            <PhoneIcon /> Call {business.phoneDisplay}
          </a>
          <a href={business.smsHref} {...trackAttrs("text", "mobile_menu")} className="flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-denim font-bold text-denim">
            <ChatIcon /> Text Us to Book
          </a>
        </div>
        <p className="mt-4 text-center text-sm text-ink-soft">
          {business.addressLine1}, {business.addressCity} · {business.hoursShort}
        </p>
      </div>
    </div>
  );
}
