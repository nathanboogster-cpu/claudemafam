import { townPages } from "@/lib/site-data";
import { pageMetadata } from "@/lib/metadata";
import { TownPageContent } from "@/components/TownPageContent";

const town = townPages.find((t) => t.city === "Plant City")!;

export const metadata = pageMetadata({
  title: "Dog Grooming Near Plant City, FL | Happy Paws Pet Spa",
  description:
    "Dog and cat grooming for Plant City, FL pet owners, about 18 minutes from our Lakeland salon. Full grooms from $70, baths from $35. Call (863) 644-4223.",
  path: town.slug,
});

export default function PlantCityPage() {
  return <TownPageContent town={town} />;
}
