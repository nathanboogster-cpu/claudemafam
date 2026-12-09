import { townPages } from "@/lib/site-data";
import { pageMetadata } from "@/lib/metadata";
import { TownPageContent } from "@/components/TownPageContent";

const town = townPages.find((t) => t.city === "Tampa")!;

export const metadata = pageMetadata({
  title: "Dog Grooming Near Tampa, FL | Happy Paws Pet Spa",
  description:
    "Dog and cat grooming for Tampa, FL pet owners, about 36 minutes from our Lakeland salon. Full grooms from $70, baths from $35. Call (863) 644-4223.",
  path: town.slug,
});

export default function TampaPage() {
  return <TownPageContent town={town} />;
}
