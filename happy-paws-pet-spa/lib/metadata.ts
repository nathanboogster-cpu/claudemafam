import type { Metadata } from "next";
import { business, canonicalUrl } from "./site-data";
import { fitTitle } from "./fit-title";

const BRANDS = [business.name, business.shortName];

// Complete, page-unique metadata: a title fitted to about 60 characters (long
// brand, then short brand, then none), the description, a self-referencing
// canonical, and OpenGraph + Twitter tags with the page's own og:url.
//
// `images` is always set here. A page that defines `openGraph` replaces the
// root layout's whole openGraph object, so leaving the image out would drop
// og:image from every page that uses this helper.
export function pageMetadata({
  title,
  description,
  path,
  exactTitle = false,
  image,
  imageAlt,
  publishedTime,
  modifiedTime,
}: {
  title: string;
  description: string;
  path: string;
  /** Use the title exactly as written (it already carries the brand). */
  exactTitle?: boolean;
  /** A /public path, e.g. a blog post's photo. Defaults to the site OG image. */
  image?: string;
  imageAlt?: string;
  /** ISO date. Marks the page as og:type=article. */
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const url = canonicalUrl(path);
  const fullTitle = exactTitle ? title : fitTitle(title, BRANDS);
  const images = [
    image
      ? { url: canonicalUrl(image), alt: imageAlt ?? fullTitle }
      : { url: canonicalUrl(business.ogImage), width: 1200, height: 630, alt: "Happy Paws Pet Spa, dog and cat grooming in Lakeland, FL" },
  ];

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: publishedTime
      ? {
          type: "article",
          siteName: business.name,
          locale: "en_US",
          title: fullTitle,
          description,
          url,
          images,
          publishedTime,
          modifiedTime: modifiedTime ?? publishedTime,
        }
      : { type: "website", siteName: business.name, locale: "en_US", title: fullTitle, description, url, images },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: images.map((i) => i.url) },
  };
}
