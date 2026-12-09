import { townPages } from "@/lib/site-data";
import { pageMetadata } from "@/lib/metadata";
import { TownPageContent } from "@/components/TownPageContent";

const town = townPages.find((t) => t.city === "Bartow")!;

export const metadata = pageMetadata({
  title: "Dog Grooming Near Bartow, FL | Happy Paws Pet Spa",
  description:
    "Dog and cat grooming for Bartow, FL pet owners, about 19 minutes from our Lakeland salon. Full grooms from $70, baths from $35. Call (863) 644-4223.",
  path: town.slug,
});

export default function BartowPage() {
  return <TownPageContent town={town} />;
}
