import type { Metadata } from "next";
import { serviceAreaPages } from "@/lib/site-data";
import { AreaPageContent } from "@/components/AreaPageContent";

const area = serviceAreaPages.find((a) => a.city === "Hesperia")!;

export const metadata: Metadata = {
  title: "Mobile Dog & Cat Grooming in Hesperia, CA | Pampered Puppies",
  description:
    "Mobile dog & cat grooming in Hesperia, CA, in your driveway, or visit our Victorville salon about 10 minutes away. 35+ years' experience. Call 760-881-3171.",
  alternates: { canonical: area.slug },
};

export default function HesperiaPage() {
  return <AreaPageContent area={area} />;
}
