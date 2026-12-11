import type { Metadata } from "next";
import { NotFoundContent } from "@/components/NotFoundContent";

export const metadata: Metadata = { title: { absolute: "Page not found | Happy Paws Pet Spa" }, robots: { index: false, follow: true } };

// Handles notFound() thrown inside the (site) group (an unknown blog or town
// slug) and renders within the site layout. URLs that match no route at all
// are served by app/not-found.tsx instead.
export default function NotFound() {
  return <NotFoundContent />;
}
