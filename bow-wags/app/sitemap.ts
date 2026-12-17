import type { MetadataRoute } from "next";
import { PATHS, SITE_URL, serviceAreas, areaPath, blogPostPath, groomingServiceDetails, groomingServicePath } from "@/lib/site-data";
import { blogPosts } from "@/lib/blog-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const priorities: Record<string, number> = {
    [PATHS.home]: 1,
    [PATHS.dogDaycare]: 0.9,
    [PATHS.dogBoarding]: 0.9,
    [PATHS.dogGrooming]: 0.9,
    [PATHS.services]: 0.8,
    [PATHS.rates]: 0.85,
    [PATHS.reservations]: 0.85,
    [PATHS.contact]: 0.8,
    [PATHS.requirements]: 0.7,
    [PATHS.about]: 0.7,
    [PATHS.reviews]: 0.7,
    [PATHS.faq]: 0.7,
    [PATHS.gallery]: 0.6,
    [PATHS.serviceAreas]: 0.7,
    [PATHS.blog]: 0.6,
    [PATHS.privacy]: 0.3,
    [PATHS.terms]: 0.3,
  };

  const staticEntries = Object.values(PATHS).map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: priorities[path] ?? 0.6,
  }));

  const areaEntries = serviceAreas.map((a) => ({
    url: `${SITE_URL}${areaPath(a.slug)}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  const blogEntries = blogPosts.map((p) => ({
    url: `${SITE_URL}${blogPostPath(p.slug)}`,
    lastModified: new Date(p.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  const groomingServiceEntries = groomingServiceDetails.map((g) => ({
    url: `${SITE_URL}${groomingServicePath(g.slug)}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticEntries, ...areaEntries, ...blogEntries, ...groomingServiceEntries];
}
