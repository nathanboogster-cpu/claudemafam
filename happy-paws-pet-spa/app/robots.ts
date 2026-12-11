import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-data";

// AI assistants only recommend a business whose pages they are allowed to
// read. These are the crawlers behind ChatGPT, Claude, Perplexity, Gemini and
// Apple Intelligence, each named explicitly so the site is open to them even
// if a host or CDN default would block "AI bots". A named group replaces the
// "*" group for that crawler, so every group repeats the same disallows.
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
];

const disallow = ["/analytics-report", "/api/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      { userAgent: AI_CRAWLERS, allow: "/", disallow },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
