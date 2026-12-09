import { CallButton, TextButton } from "./CTAButton";

// Sticky Call + Text bar for small screens only (Laura books by call or
// text). `globals.css` reserves matching bottom padding on <body> so this
// never covers page content, and it sits below the mobile menu overlay (z-40).
export function StickyMobileCTA() {
  return (
    <div id="sticky-cta" className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-border bg-white p-2 md:hidden">
      <CallButton location="sticky_mobile_bar" variant="primary" label="Call Now" className="flex-[2]" />
      <TextButton location="sticky_mobile_bar" variant="secondary" label="Text Us" className="flex-1 px-3" />
    </div>
  );
}
