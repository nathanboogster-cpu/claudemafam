import { business, hours, PATHS, priceGroups, servicePages, servicePath, SITE_URL, townPages } from "@/lib/site-data";
import { blogPostPath, blogPosts } from "@/lib/blog-data";

// A plain-text summary for AI assistants and answer engines (llms.txt),
// built from the same verified facts as the pages.
export const dynamic = "force-static";

export function GET() {
  const url = (p: string) => `${SITE_URL}${p}`;
  const lines = [
    `# ${business.name}`,
    "",
    `> Dog and cat grooming salon in Lakeland, Florida. Full grooms, baths, breed haircuts, doodle and poodle grooming, cat grooming and lion cuts, senior and difficult dogs, dematting, nail trims and non-anesthetic dental cleaning.`,
    "",
    `- Address: ${business.addressFull}`,
    `- Phone (call or text): ${business.phoneDisplay}`,
    `- Email: ${business.email}`,
    `- Hours: ${hours.long}`,
    `- Booking: call or text. Nails-only walk-ins welcome.`,
    `- Google rating: ${business.googleRating} from ${business.googleReviewCount} reviews`,
    `- Owner: ${business.owner} (woman-owned)`,
    "",
    "## Services",
    ...servicePages.map((s) => `- [${s.name}](${url(servicePath(s.slug))}): from ${s.fromPrice}`),
    "",
    "## Prices (estimates; exact price quoted in person)",
    ...priceGroups.flatMap((g) => [`### ${g.title}`, ...g.rows.map((r) => `- ${r.label}${r.example ? ` (${r.example})` : ""}: ${r.price}`)]),
    "",
    "## Service areas",
    `- [Lakeland](${url(PATHS.home)}): home of the salon`,
    ...townPages.map((t) => `- [${t.city}](${url(t.slug)}): about ${t.miles} miles, ${t.minutes} minutes`),
    "",
    "## Guides",
    ...blogPosts.map((p) => `- [${p.title}](${url(blogPostPath(p.slug))})`),
    "",
    "## More",
    `- [Prices](${url(PATHS.pricing)})`,
    `- [FAQ](${url(PATHS.faq)})`,
    `- [About](${url(PATHS.about)})`,
    `- [Contact](${url(PATHS.contact)})`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
