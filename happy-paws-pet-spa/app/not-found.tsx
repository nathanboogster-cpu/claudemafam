import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ConversionTracking } from "@/components/ConversionTracking";
import { NotFoundContent } from "@/components/NotFoundContent";

export const metadata: Metadata = { title: { absolute: "Page not found | Happy Paws Pet Spa" }, robots: { index: false, follow: true } };

// Root not-found: the file Next uses for URLs that match no route. It renders
// in the root layout, which has no site chrome, so the header and footer are
// added here to keep a dead link useful.
export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        <NotFoundContent />
      </main>
      <Footer />
      <ConversionTracking />
    </>
  );
}
