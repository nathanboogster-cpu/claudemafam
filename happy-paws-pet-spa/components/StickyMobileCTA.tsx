import { business } from "@/lib/site-data";
import { trackAttrs } from "@/lib/track";
import { ChatIcon, PhoneIcon } from "./icons";

// Phones only: Call and Text, pinned to the bottom of the screen. It slides
// in once the visitor starts scrolling (see .sticky-cta in globals.css), so
// it never sits on top of the hero buttons.
export function StickyMobileCTA() {
  return (
    <div className="sticky-cta fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 px-3 py-2.5 backdrop-blur md:hidden">
      <div className="grid grid-cols-2 gap-2.5">
        <a href={business.phoneHref} {...trackAttrs("call", "sticky_bar")} className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-amber text-base font-bold text-ink">
          <PhoneIcon /> Call
        </a>
        <a href={business.smsHref} {...trackAttrs("text", "sticky_bar")} className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-denim text-base font-bold text-white">
          <ChatIcon /> Text to Book
        </a>
      </div>
    </div>
  );
}
