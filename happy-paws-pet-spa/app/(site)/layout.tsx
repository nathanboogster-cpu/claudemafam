import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyMobileCTA } from "@/components/StickyMobileCTA";
import { ConversionTracking } from "@/components/ConversionTracking";
import { JsonLd, localBusinessSchema, webSiteSchema } from "@/lib/schema";

// Chrome and site-wide structured data for the public site. The business
// (PetGroomer) and WebSite entities are emitted once here, on every page;
// page-level schema refers back to them by @id.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={localBusinessSchema()} />
      <JsonLd data={webSiteSchema()} />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-denim focus:px-5 focus:py-2.5 focus:font-bold focus:text-white"
      >
        Skip to content
      </a>
      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <StickyMobileCTA />
      <ConversionTracking />
    </>
  );
}
