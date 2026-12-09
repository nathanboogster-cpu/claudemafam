import { townPages } from "@/lib/site-data";
import { pageMetadata } from "@/lib/metadata";
import { TownPageContent } from "@/components/TownPageContent";

const town = townPages.find((t) => t.city === "Haines City")!;

export const metadata = pageMetadata({
  title: "Dog Grooming Near Haines City, FL | Happy Paws Pet Spa",
  description:
    "Dog and cat grooming for Haines City, FL pet owners, about 42 minutes from our Lakeland salon. Full grooms from $70, baths from $35. Call (863) 644-4223.",
  path: town.slug,
});

export default function HainesCityPage() {
  return <TownPageContent town={town} />;
}
