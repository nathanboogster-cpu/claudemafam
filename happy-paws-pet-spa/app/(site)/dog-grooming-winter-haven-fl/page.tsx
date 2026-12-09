import { townPages } from "@/lib/site-data";
import { pageMetadata } from "@/lib/metadata";
import { TownPageContent } from "@/components/TownPageContent";

const town = townPages.find((t) => t.city === "Winter Haven")!;

export const metadata = pageMetadata({
  title: "Dog Grooming Near Winter Haven, FL | Happy Paws Pet Spa",
  description:
    "Dog and cat grooming for Winter Haven, FL pet owners, about 28 minutes from our Lakeland salon. Full grooms from $70, baths from $35. Call (863) 644-4223.",
  path: town.slug,
});

export default function WinterHavenPage() {
  return <TownPageContent town={town} />;
}
