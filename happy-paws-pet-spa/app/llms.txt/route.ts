import {
  SITE_URL,
  PATHS,
  business,
  googleRating,
  services,
  serviceAreas,
  servicePath,
  areaPath,
  blogPostPath,
  dogPriceGroups,
  catPrices,
  priceNote,
} from "@/lib/site-data";
import { blogPosts } from "@/lib/blog-data";

// /llms.txt: a plain-text summary of the business for AI assistants, in the
// llmstxt.org layout (a title, a one-paragraph summary, then link lists). It
// is built from the same data file as the pages, so it can never disagree
// with them. No search engine has said it uses this file; it costs nothing
// and gives an assistant the facts in one request.
export const dynamic = "force-static";

const url = (path: string) => `${SITE_URL}${path}`;

export function GET() {
  const lines = [
    `# ${business.name}`,
    "",
    `> ${business.name} is a dog and cat grooming salon at ${business.addressLine1}, ${business.addressCity}, ${business.addressState} ${business.addressZip} (${business.street}, ${business.neighborhood}). It is a salon, not a mobile groomer. Open ${business.hoursLong}; closed Sunday and Monday. Appointments are booked by calling ${business.phoneDisplay} or texting ${business.textDisplay}. The main line is a landline and cannot receive texts. There is no online booking.`,
    "",
    "## Key facts",
    "",
    `- Phone (calls only, landline): ${business.phoneDisplay}`,
    `- Text messages: ${business.textDisplay}`,
    `- Email: ${business.email}`,
    `- Address: ${business.addressLine1}, ${business.addressCity}, ${business.addressState} ${business.addressZip}`,
    `- Hours: ${business.hoursLong}. Closed Sunday and Monday.`,
    `- Google rating: ${googleRating.rating} stars from ${googleRating.count} reviews (as of ${googleRating.asOfLabel}).`,
    `- Pets groomed: dogs of all sizes, doodles and poodles, puppies, and cats (baths, lion cuts, haircuts, nail caps).`,
    `- Customers come from Lakeland and nearby ${business.county} towns: ${serviceAreas.map((a) => a.city).join(", ")}.`,
    `- Google Maps: ${business.mapsUrl}`,
    "",
    "## Prices (starting prices; the exact price is confirmed in person)",
    "",
    ...dogPriceGroups.flatMap((g) => g.rows.map((r) => `- ${g.name}, ${r.label.toLowerCase()}: ${r.price}`)),
    ...catPrices.map((r) => `- Cat, ${r.label.toLowerCase()}: ${r.price}`),
    "",
    priceNote,
    "",
    "## Services",
    "",
    ...services.map((s) => `- [${s.h1}](${url(servicePath(s.slug))}): ${s.schemaDescription}`),
    `- [Full price list](${url(PATHS.pricing)}): every price by dog size, cat services and add-ons.`,
    "",
    "## Towns",
    "",
    ...serviceAreas.map((a) => `- [${a.h1}](${url(areaPath(a.slug))}): how owners from ${a.city} get to the salon and what they book.`),
    "",
    "## About and contact",
    "",
    `- [About ${business.name}](${url(PATHS.about)})`,
    `- [Reviews](${url(PATHS.reviews)})`,
    `- [Questions and answers](${url(PATHS.faq)})`,
    `- [Photos of recent grooms](${url(PATHS.gallery)})`,
    `- [Contact, map and hours](${url(PATHS.contact)})`,
    "",
    "## Guides",
    "",
    ...blogPosts.map((p) => `- [${p.title}](${url(blogPostPath(p.slug))}): ${p.shortAnswer}`),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
