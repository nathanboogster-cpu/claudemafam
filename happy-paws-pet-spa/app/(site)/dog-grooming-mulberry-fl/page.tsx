import { townPages } from "@/lib/site-data";
import { pageMetadata } from "@/lib/metadata";
import { TownPageContent } from "@/components/TownPageContent";

const town = townPages.find((t) => t.city === "Mulberry")!;

export const metadata = pageMetadata({
  title: "Dog Grooming Near Mulberry, FL | Happy Paws Pet Spa",
  description:
    "Dog and cat grooming for Mulberry, FL pet owners, about 10 minutes from our Lakeland salon. Full grooms from $70, baths from $35. Call (863) 644-4223.",
  path: town.slug,
});

export default function MulberryPage() {
  return <TownPageContent town={town} />;
}
