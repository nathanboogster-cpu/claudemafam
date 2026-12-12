import type { MetadataRoute } from "next";
import { PATHS, SITE_URL, services, serviceAreas, servicePath, areaPath, blogPostPath } from "@/lib/site-data";
import { blogPosts } from "@/lib/blog-data";
import { photo, photoList } from "@/lib/photos";

// Last date the non-blog pages' content actually changed. Bump it when page
// copy, prices or site-wide content change. A build-time date would claim
// every page changed on every deploy, which teaches Google to ignore lastmod.
const SITE_UPDATED = "2026-12-11";

const day = (iso: string) => new Date(`${iso}T00:00:00Z`);
const latest = (...isos: (string | undefined)[]) => day(isos.filter(Boolean).sort().at(-1)!);
const img = (slug: string) => `${SITE_URL}${photo(slug).src}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const stamp = (p: { publishedAt: string; updatedAt?: string }) => p.updatedAt ?? p.publishedAt;
  const newestPost = blogPosts.map(stamp).sort().at(-1);
  // Service pages list their related posts, so a new related post changes them.
  const newestPostFor = (slug: string) =>
    blogPosts.filter((p) => p.relatedServiceSlugs.includes(slug)).map(stamp).sort().at(-1);

  const priorities: Record<string, number> = {
    [PATHS.home]: 1,
    [PATHS.services]: 0.9,
    [PATHS.pricing]: 0.9,
    [PATHS.contact]: 0.9,
    [PATHS.serviceAreas]: 0.8,
    [PATHS.reviews]: 0.7,
    [PATHS.about]: 0.7,
    [PATHS.faq]: 0.7,
    [PATHS.blog]: 0.7,
    [PATHS.gallery]: 0.6,
    [PATHS.privacy]: 0.2,
    [PATHS.terms]: 0.2,
  };

  const pageImages: Record<string, string[]> = {
    [PATHS.home]: ["white-doodle-teddy-bear-cut", "yorkie-cut-pink-bow", "white-persian-cat-groomed"].map(img),
    [PATHS.gallery]: photoList.map((p) => `${SITE_URL}${p.src}`),
    [PATHS.about]: ["groomer-golden-retriever", "groomer-scissoring-poodle-mix"].map(img),
  };

  const corePages = Object.values(PATHS).map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: path === PATHS.blog ? latest(SITE_UPDATED, newestPost) : day(SITE_UPDATED),
    changeFrequency: "monthly" as const,
    priority: priorities[path] ?? 0.6,
    ...(pageImages[path] && { images: pageImages[path] }),
  }));

  const servicePages = services.map((s) => ({
    url: `${SITE_URL}${servicePath(s.slug)}`,
    lastModified: latest(SITE_UPDATED, newestPostFor(s.slug)),
    changeFrequency: "monthly" as const,
    priority: 0.85,
    images: [s.heroPhoto, ...s.sidePhotos].map(img),
  }));

  const areaPages = serviceAreas.map((a) => ({
    url: `${SITE_URL}${areaPath(a.slug)}`,
    lastModified: day(SITE_UPDATED),
    changeFrequency: "monthly" as const,
    priority: 0.75,
    images: [img(a.photo)],
  }));

  const blogPages = blogPosts.map((p) => ({
    url: `${SITE_URL}${blogPostPath(p.slug)}`,
    lastModified: day(stamp(p)),
    changeFrequency: "monthly" as const,
    priority: 0.6,
    images: [img(p.photo)],
  }));

  return [...corePages, ...servicePages, ...areaPages, ...blogPages];
}
