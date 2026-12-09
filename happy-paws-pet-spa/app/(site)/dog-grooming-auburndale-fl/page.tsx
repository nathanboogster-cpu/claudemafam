import { townPages } from "@/lib/site-data";
import { pageMetadata } from "@/lib/metadata";
import { TownPageContent } from "@/components/TownPageContent";

const town = townPages.find((t) => t.city === "Auburndale")!;

export const metadata = pageMetadata({
  title: "Dog Grooming Near Auburndale, FL | Happy Paws Pet Spa",
  description:
    "Dog and cat grooming for Auburndale, FL pet owners, about 24 minutes from our Lakeland salon. Full grooms from $70, baths from $35. Call (863) 644-4223.",
  path: town.slug,
});

export default function AuburndalePage() {
  return <TownPageContent town={town} />;
}
